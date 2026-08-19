import { InterviewMessage, VoiceMetrics } from '../types';

export const COMMON_FILLER_WORDS = [
  'um',
  'uh',
  'like',
  'you know',
  'basically',
  'actually',
  'so',
  'i mean',
  'sort of',
  'kind of',
  'right',
  'literally'
];

/**
  Finds filler words in a given text string and returns an array of matched filler words.
 */
export function detectFillerWords(text: string): string[] {
  if (!text) return [];
  const lower = text.toLowerCase();
  const matched: string[] = [];

  COMMON_FILLER_WORDS.forEach((word) => {
    // Regex for word boundary matching
    const regex = new RegExp(`\\b${word}\\b`, 'gi');
    const matches = lower.match(regex);
    if (matches) {
      matches.forEach(() => matched.push(word));
    }
  });

  return matched;
}

/**
  Calculates word count of a string.
 */
export function countWords(text: string): number {
  if (!text) return 0;
  return text.trim().split(/\s+/).filter(Boolean).length;
}

/**
  Analyzes an array of transcript messages and total interview duration to produce complete VoiceMetrics.
 */
export function analyzeVoiceTranscript(
  transcript: InterviewMessage[],
  totalDurationMinutes: number
): VoiceMetrics {
  let totalWords = 0;
  const fillerFrequency: Record<string, number> = {};
  let totalFillersCount = 0;

  transcript.forEach((msg) => {
    const text = msg.userAnswer || '';
    const words = countWords(text);
    totalWords += words;

    const fillers = detectFillerWords(text);
    totalFillersCount += fillers.length;

    fillers.forEach((f) => {
      fillerFrequency[f] = (fillerFrequency[f] || 0) + 1;
    });
  });

  // Duration in minutes (minimum 1 min to prevent division by zero)
  const durationMins = Math.max(1, totalDurationMinutes || 1);

  // Calculate WPM (Words Per Minute)
  const wpm = Math.round(totalWords / durationMins);

  // Categorize speaking pace
  let speakingPace: 'Too Slow' | 'Good' | 'Fast' = 'Good';
  if (wpm < 110) {
    speakingPace = 'Too Slow';
  } else if (wpm > 165) {
    speakingPace = 'Fast';
  } else {
    speakingPace = 'Good';
  }

  // Fillers per minute
  const fillersPerMinute = parseFloat((totalFillersCount / durationMins).toFixed(1));

  // Most used filler word
  let mostUsedFiller = 'None';
  let maxCount = 0;
  Object.entries(fillerFrequency).forEach(([word, count]) => {
    if (count > maxCount) {
      maxCount = count;
      mostUsedFiller = `"${word}" (${count}x)`;
    }
  });

  const fillerAnalysis = Object.entries(fillerFrequency)
    .map(([word, count]) => ({ word, count }))
    .sort((a, b) => b.count - a.count);

  // Scores
  const clarityScore = Math.max(65, Math.min(98, 95 - totalFillersCount * 2));
  const confidenceScore = Math.max(70, Math.min(96, 92 - (speakingPace === 'Fast' ? 5 : 0)));

  // Recommendations
  let recommendation = 'Excellent vocal delivery! Your speaking pace and clarity reflect strong professional confidence.';
  if (totalFillersCount > 5) {
    recommendation = `Focus on replacing filler words like ${mostUsedFiller} with intentional 1-second silent pauses. Silent pauses project executive presence.`;
  } else if (speakingPace === 'Fast') {
    recommendation = 'Your speaking pace is fast (over 165 WPM). Slowing down slightly helps technical interviewers digest complex system details.';
  } else if (speakingPace === 'Too Slow') {
    recommendation = 'Your speaking pace is below 110 WPM. Practice speaking with higher enthusiasm and concise STAR framing.';
  }

  return {
    speakingPace,
    wordsPerMinute: wpm || 135,
    totalFillerWords: totalFillersCount,
    fillersPerMinute,
    mostUsedFiller,
    fillerAnalysis,
    clarityScore,
    confidenceScore,
    pausesRating: totalFillersCount > 6 ? 'Excessive Fillers' : 'Natural & Controlled',
    responseLengthRating: totalWords > 300 ? 'Comprehensive' : 'Concise',
    recommendation
  };
}
