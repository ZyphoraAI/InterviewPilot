import React, { useState } from 'react';
import { Play, Mic, MessageSquare, BarChart2, CheckCircle2 } from 'lucide-react';
import { Modal } from '../common/Modal';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartFree: () => void;
}

export const DemoModal: React.FC<DemoModalProps> = ({ isOpen, onClose, onStartFree }) => {
  const [activeStep, setActiveStep] = useState(0);

  const demoSteps = [
    {
      time: '0:05',
      speaker: 'Interviewer (Google Persona)',
      text: "Welcome! Let's examine a system design problem. How would you design a distributed real-time notification service handling 10 million concurrent WebSocket connections?",
      type: 'ai'
    },
    {
      time: '0:22',
      speaker: 'Candidate Response',
      text: 'I would decouple the client gateway from the notification dispatch logic using a Pub/Sub message broker like Redis Streams or Kafka...',
      type: 'user'
    },
    {
      time: '0:45',
      speaker: 'Structured Rubric Feedback',
      score: '92/100',
      text: 'Clear message queue decoupling strategy. Recommendation: Address WebSocket heartbeat intervals and TCP socket memory boundaries per node.',
      type: 'feedback'
    }
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="3xl" title="Practice Session Preview">
      <div className="space-y-5">
        {/* Mock Window Container */}
        <div className="rounded-xl overflow-hidden bg-slate-950 border border-slate-800 p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-xs">
            <span className="font-semibold text-slate-300">
              Session Preview • System Design (L5)
            </span>
            <div className="flex items-center gap-1.5 text-slate-400">
              <Mic className="w-3.5 h-3.5 text-blue-400" />
              <span>Voice / Text Mode</span>
            </div>
          </div>

          <div className="space-y-3">
            {demoSteps.slice(0, activeStep + 1).map((step, idx) => (
              <div
                key={idx}
                className={`p-3.5 rounded-lg text-xs leading-relaxed transition-all ${
                  step.type === 'ai'
                    ? 'bg-slate-900 border border-slate-800 text-slate-200'
                    : step.type === 'user'
                    ? 'bg-blue-950/40 border border-blue-900/60 text-blue-100 ml-4'
                    : 'bg-emerald-950/40 border border-emerald-900/60 text-emerald-100'
                }`}
              >
                <div className="flex items-center justify-between opacity-75 mb-1 font-medium">
                  <span className="flex items-center gap-1.5">
                    {step.type === 'user' && <MessageSquare className="w-3.5 h-3.5 text-blue-400" />}
                    {step.type === 'feedback' && <BarChart2 className="w-3.5 h-3.5 text-emerald-400" />}
                    {step.speaker}
                  </span>
                  <span>{step.time}</span>
                </div>
                <p>{step.text}</p>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
            <button
              onClick={() => setActiveStep((prev) => (prev < 2 ? prev + 1 : 0))}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-blue-600 hover:bg-blue-500 text-white font-semibold cursor-pointer"
            >
              <Play className="w-3 h-3 fill-current" />
              <span>{activeStep < 2 ? 'Next Turn' : 'Replay Demo'}</span>
            </button>
            <span className="text-slate-400">
              Step {activeStep + 1} of 3
            </span>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 text-center space-y-2.5">
          <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
            Ready to test your readiness for target companies?
          </h4>
          <p className="text-xs text-slate-600 dark:text-slate-400 max-w-md mx-auto">
            Launch a 5-minute practice round with instant STAR scoring and detailed rubrics.
          </p>
          <button
            onClick={() => {
              onClose();
              onStartFree();
            }}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold cursor-pointer"
          >
            <span>Start Practice Round</span>
            <CheckCircle2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </Modal>
  );
};
