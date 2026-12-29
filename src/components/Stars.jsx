import { useMemo } from 'react';

/**
 * SVG-based static stars for background.
 * Lightweight, no canvas needed.
 */
export default function Stars({ count = 60 }) {
  const stars = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      cx: Math.random() * 100,
      cy: Math.random() * 100,
      r: Math.random() * 1.3 + 0.3,
      opacity: Math.random() * 0.6 + 0.1,
      dur: (Math.random() * 3 + 2).toFixed(1),
      delay: (Math.random() * 4).toFixed(1),
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {stars.map((s) => (
        <circle key={s.id} cx={s.cx} cy={s.cy} r={s.r} fill="#fff9e6">
          <animate
            attributeName="opacity"
            values={`${s.opacity};${Math.min(1, s.opacity + 0.5)};${s.opacity}`}
            dur={`${s.dur}s`}
            begin={`${s.delay}s`}
            repeatCount="indefinite"
          />
        </circle>
      ))}
    </svg>
  );
}
