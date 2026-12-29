/**
 * SVG gift box — the main visual on welcome screen.
 */
export default function GiftBox({ opening = false }) {
  return (
    <div
      style={{
        animation: opening ? 'giftOpenAnim 0.7s cubic-bezier(0.4,0,0.2,1) forwards' : undefined,
      }}
    >
      <svg
        viewBox="0 0 200 200"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        style={{ width: '100%', height: '100%', display: 'block' }}
        aria-hidden="true"
      >
        {/* Box body */}
        <rect x="30" y="100" width="140" height="90" rx="6" fill="#762F42" />
        <rect x="30" y="100" width="140" height="90" rx="6" fill="url(#boxGrad)" />

        {/* Box lid */}
        <rect x="22" y="78" width="156" height="30" rx="6" fill="#8c3850" />
        <rect x="22" y="78" width="156" height="30" rx="6" fill="url(#lidGrad)" />

        {/* Ribbon vertical */}
        <rect x="90" y="78" width="20" height="112" fill="#D8B875" opacity="0.9" />

        {/* Ribbon horizontal on lid */}
        <rect x="22" y="86" width="156" height="14" fill="#D8B875" opacity="0.85" />

        {/* Bow left loop */}
        <ellipse
          cx="80" cy="62" rx="28" ry="18"
          fill="#D8B875"
          transform="rotate(-20 80 62)"
          opacity="0.95"
        />
        <ellipse
          cx="80" cy="62" rx="22" ry="12"
          fill="#c9a660"
          transform="rotate(-20 80 62)"
          opacity="0.6"
        />

        {/* Bow right loop */}
        <ellipse
          cx="120" cy="62" rx="28" ry="18"
          fill="#D8B875"
          transform="rotate(20 120 62)"
          opacity="0.95"
        />
        <ellipse
          cx="120" cy="62" rx="22" ry="12"
          fill="#c9a660"
          transform="rotate(20 120 62)"
          opacity="0.6"
        />

        {/* Bow center knot */}
        <ellipse cx="100" cy="68" rx="12" ry="10" fill="#e8cc96" />
        <ellipse cx="100" cy="68" rx="7" ry="6" fill="#D8B875" />

        {/* Bow ribbon tails */}
        <path d="M88 76 Q78 88 68 100" stroke="#D8B875" strokeWidth="6" strokeLinecap="round" />
        <path d="M112 76 Q122 88 132 100" stroke="#D8B875" strokeWidth="6" strokeLinecap="round" />

        {/* Shimmer on box */}
        <rect x="38" y="108" width="8" height="70" rx="4" fill="rgba(255,255,255,0.08)" />

        {/* Stars/sparkles around box */}
        <g fill="#D8B875" opacity="0.7">
          <circle cx="18" cy="90" r="2.5">
            <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite" />
          </circle>
          <circle cx="182" cy="95" r="2">
            <animate attributeName="opacity" values="0.5;1;0.5" dur="1.7s" begin="0.5s" repeatCount="indefinite" />
          </circle>
          <circle cx="20" cy="150" r="1.5">
            <animate attributeName="opacity" values="0.2;0.9;0.2" dur="2.5s" begin="1s" repeatCount="indefinite" />
          </circle>
          <circle cx="176" cy="145" r="2">
            <animate attributeName="opacity" values="0.4;1;0.4" dur="1.9s" begin="0.3s" repeatCount="indefinite" />
          </circle>
        </g>

        {/* Light shine on lid */}
        <ellipse cx="100" cy="84" rx="50" ry="6" fill="rgba(255,255,255,0.07)" />

        <defs>
          <linearGradient id="boxGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.08)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0.2)" />
          </linearGradient>
          <linearGradient id="lidGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.15)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0.1)" />
          </linearGradient>
        </defs>
      </svg>

      <style>{`
        @keyframes giftOpenAnim {
          0%   { transform: scale(1) rotate(0deg); opacity: 1; }
          25%  { transform: scale(1.1) rotate(-3deg); }
          50%  { transform: scale(1.08) rotate(2deg); }
          75%  { transform: scale(1.05) translateY(-10px); opacity: 0.8; }
          100% { transform: scale(0.9) translateY(20px); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
