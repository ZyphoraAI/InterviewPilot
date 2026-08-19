import vm from "vm";

export interface SandboxTestCase {
  id: string;
  input: string;
  expectedOutput: string;
  isHidden?: boolean;
  description?: string;
}

export interface SingleTestResult {
  id: string;
  passed: boolean;
  input: string;
  expectedOutput: string;
  actualOutput: string;
  executionTimeMs: number;
  error?: string;
  stdout?: string;
  isHidden?: boolean;
}

export interface SandboxExecutionResult {
  allPassed: boolean;
  passedTests: number;
  totalTests: number;
  overallExecutionTimeMs: number;
  testResults: SingleTestResult[];
  compileError?: string;
  runtimeError?: string;
  stdout?: string;
}

/**
 * Parses parameters and compares outputs cleanly
 */
function normalizeOutput(val: any): string {
  if (val === undefined) return "undefined";
  if (val === null) return "null";
  if (typeof val === "object") {
    try {
      return JSON.stringify(val);
    } catch {
      return String(val);
    }
  }
  return String(val);
}

function compareOutputs(actual: any, expectedStr: string): boolean {
  const normActual = normalizeOutput(actual).trim();
  const normExpected = expectedStr.trim();
  if (normActual === normExpected) return true;

  // Try JSON equivalence
  try {
    const parsedExpected = JSON.parse(normExpected);
    const parsedActual = typeof actual === "string" ? JSON.parse(actual) : actual;
    return JSON.stringify(parsedActual) === JSON.stringify(parsedExpected);
  } catch {
    // String match fallback
    return normActual.replace(/\s+/g, "") === normExpected.replace(/\s+/g, "");
  }
}

/**
 * Extracts function name from code if not provided
 */
function inferFunctionName(code: string): string | null {
  const match = code.match(/function\s+([a-zA-Z0-9_$]+)\s*\(/) ||
    code.match(/(?:const|let|var)\s+([a-zA-Z0-9_$]+)\s*=\s*(?:function|\([^)]*\)\s*=>)/);
  return match ? match[1] : null;
}

/**
 * Execute JS/TS/Python code against test cases in isolated context
 */
export async function executeCodeInSandbox(
  language: string,
  code: string,
  testCases: SandboxTestCase[],
  functionName?: string
): Promise<SandboxExecutionResult> {
  const startTime = Date.now();
  const testResults: SingleTestResult[] = [];
  let passedCount = 0;
  let generalStdout = "";

  // Strip simple TypeScript type annotations if needed
  let executableCode = code;
  if (language.toLowerCase() === "typescript") {
    executableCode = code
      .replace(/:\s*[A-Za-z0-9_<>\[\]|&\s]+/g, (match) => {
        // preserve object literal keys
        if (match.includes("=>") || match.includes("{") || match.includes("}")) return match;
        return "";
      })
      .replace(/as\s+[A-Za-z0-9_<>\[\]]+/g, "");
  }

  const targetFnName = functionName || inferFunctionName(code);

  for (const tc of testCases) {
    const tcStart = Date.now();
    let logs: string[] = [];

    const sandboxConsole = {
      log: (...args: any[]) => logs.push(args.map(a => typeof a === "object" ? JSON.stringify(a) : String(a)).join(" ")),
      error: (...args: any[]) => logs.push("[ERROR] " + args.map(a => String(a)).join(" ")),
      warn: (...args: any[]) => logs.push("[WARN] " + args.map(a => String(a)).join(" ")),
      info: (...args: any[]) => logs.push(args.map(a => String(a)).join(" "))
    };

    const context = vm.createContext({
      console: sandboxConsole,
      Math,
      Date,
      parseInt,
      parseFloat,
      isNaN,
      isFinite,
      Array,
      Object,
      String,
      Number,
      Boolean,
      RegExp,
      Map,
      Set,
      JSON,
      Infinity,
      NaN
    });

    try {
      // 1. Load user code
      const userScript = new vm.Script(executableCode, { filename: "solution.js" });
      userScript.runInContext(context, { timeout: 2000 });

      // 2. Format invocation from testcase input
      let invokeCode = "";
      const rawInput = tc.input.trim();

      if (targetFnName) {
        if (rawInput.includes("=")) {
          // Parse assignments e.g. "nums = [1, 2, 3], target = 4"
          const assignments = rawInput.split(/,\s*(?=[a-zA-Z_$][a-zA-Z0-9_$]*\s*=)/);
          const varNames: string[] = [];
          const varDefs: string[] = [];

          for (const assign of assignments) {
            const parts = assign.split("=");
            if (parts.length >= 2) {
              const varName = parts[0].trim();
              const varVal = parts.slice(1).join("=").trim();
              varDefs.push(`let ${varName} = ${varVal};`);
              varNames.push(varName);
            }
          }

          invokeCode = `${varDefs.join(" ")} ${targetFnName}(${varNames.join(", ")});`;
        } else {
          invokeCode = `${targetFnName}(${rawInput});`;
        }
      } else {
        invokeCode = `${rawInput};`;
      }

      const runScript = new vm.Script(invokeCode, { filename: "runner.js" });
      const actualVal = runScript.runInContext(context, { timeout: 2000 });
      const tcDuration = Date.now() - tcStart;
      const isPassed = compareOutputs(actualVal, tc.expectedOutput);

      if (isPassed) passedCount++;

      testResults.push({
        id: tc.id,
        passed: isPassed,
        input: tc.input,
        expectedOutput: tc.expectedOutput,
        actualOutput: normalizeOutput(actualVal),
        executionTimeMs: tcDuration,
        stdout: logs.join("\n"),
        isHidden: tc.isHidden
      });

      if (logs.length > 0) {
        generalStdout += logs.join("\n") + "\n";
      }
    } catch (err: any) {
      const tcDuration = Date.now() - tcStart;
      testResults.push({
        id: tc.id,
        passed: false,
        input: tc.input,
        expectedOutput: tc.expectedOutput,
        actualOutput: "Runtime Error",
        executionTimeMs: tcDuration,
        error: err.message || String(err),
        stdout: logs.join("\n"),
        isHidden: tc.isHidden
      });
    }
  }

  const overallTime = Date.now() - startTime;
  const allPassed = passedCount === testCases.length && testCases.length > 0;

  return {
    allPassed,
    passedTests: passedCount,
    totalTests: testCases.length,
    overallExecutionTimeMs: overallTime,
    testResults,
    stdout: generalStdout.trim() || undefined
  };
}
