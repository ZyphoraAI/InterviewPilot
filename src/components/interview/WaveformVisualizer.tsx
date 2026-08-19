import React, { useMemo } from 'react';

interface Props {
  isActive: boolean;
  audioLevel?: number; // 0 to 100
  barCount?: number;
  mode?: 'mic' | 'speaker';
}

export const WaveformVisualizer: React.FC<Props> = ({
  isActive,
  audioLevel = 0,
  barCount = 14,
  mode = 'mic'
}) => {
  // Pre-calculated base curve heights
  const baseHeights = useMemo(() => {
    const arr = [];
    const mid = (barCount - 1) / 2;
    for (let i = 0; i < barCount; i++) {
      const dist = Math.abs(i - mid) / mid;
      const normalized = Math.max(0.2, 1 - dist * 0.7);
      arr.push(normalized);
    }
    return arr;
  }, [barCount]);

  const activeColor =
    mode === 'mic'
      ? 'bg-[#3525cd] dark:bg-[#c3c0ff]'
      : 'bg-[#3525cd] dark:bg-[#c3c0ff]';

  return (
    <div className="flex items-center justify-center gap-1 h-8 px-2" aria-hidden="true">
      {baseHeights.map((base, idx) => {
        let heightPx = 4;
        if (isActive) {
          const levelNorm = Math.max(0.15, audioLevel / 100);
          // Combine base curve with level and staggered pulse
          const variation = Math.sin((idx / barCount) * Math.PI) * 0.4 + 0.6;
          heightPx = Math.min(28, Math.max(4, Math.round(base * levelNorm * variation * 30)));
        }

        return (
          <div
            key={idx}
            className={`w-1 rounded-full transition-all duration-75 ease-out ${
              isActive ? activeColor : 'bg-[#e5e7eb] dark:bg-[#30363d]'
            }`}
            style={{
              height: `${heightPx}px`,
              opacity: isActive ? 0.9 : 0.4
            }}
          />
        );
      })}
    </div>
  );
};
