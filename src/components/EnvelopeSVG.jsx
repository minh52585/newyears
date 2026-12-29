/**
 * SVG Envelope — used on quiz result + letter screen.
 * Shows flap-open state via prop.
 */
export default function EnvelopeSVG({ size = 260, flapOpen = false }) {
  const h = size * (3 / 4); // maintain aspect ratio

  return (
    <svg
      viewBox="0 0 260 195"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      style={{ width: size, height: h, display: 'block' }}
      aria-hidden="true"
    >
      {/* Envelope body */}
      <rect x="4" y="55" width="252" height="136" rx="8" fill="#762F42" />
      <rect x="4" y="55" width="252" height="136" rx="8" fill="url(#envBodyGrad)" />

      {/* Inner paper reveal (visible when flapOpen) */}
      {flapOpen && (
        <rect
          x="30" y="40" width="200" height="90" rx="4"
          fill="#F5EFE4"
          opacity="0.95"
          style={{ animation: 'paperSlide 0.6s 0.3s ease both' }}
        />
      )}

      {/* Bottom fold shadow lines */}
      <line x1="4" y1="191" x2="130" y2="120" stroke="#5a2232" strokeWidth="1.5" opacity="0.4" />
      <line x1="256" y1="191" x2="130" y2="120" stroke="#5a2232" strokeWidth="1.5" opacity="0.4" />

      {/* V-fold bottom inside shadow */}
      <path d="M4 191 L130 118 L256 191 Z" fill="#5a2232" opacity="0.25" />

      {/* Left wing */}
      <path d="M4 55 L130 118 L4 191 Z" fill="#6a2838" />
      {/* Right wing */}
      <path d="M256 55 L130 118 L256 191 Z" fill="#6a2838" />

      {/* Flap */}
      <path
        d="M4 55 L130 128 L256 55 Z"
        fill={flapOpen ? '#8c3850' : '#8c3850'}
        style={
          flapOpen
            ? { transformOrigin: '130px 55px', animation: 'flapOpen 0.5s ease forwards' }
            : {}
        }
      />

      {/* Flap highlight */}
      <path d="M4 55 L130 118 L256 55" stroke="rgba(255,255,255,0.1)" strokeWidth="1" fill="none" />

      {/* Wax seal */}
      {!flapOpen && (
        <g transform="translate(104, 95)">
          <circle cx="26" cy="26" r="22" fill="#D8B875" />
          <circle cx="26" cy="26" r="22" fill="url(#sealGrad)" />
          <circle cx="26" cy="26" r="17" fill="#c9a660" opacity="0.6" />
          {/* Star in seal */}
          <path
            d="M26 10 L29 20 L40 20 L31 27 L34 37 L26 30 L18 37 L21 27 L12 20 L23 20 Z"
            fill="#b8945a"
            opacity="0.9"
          />
          <circle cx="26" cy="26" r="22" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
        </g>
      )}

      {/* Ribbon */}
      <rect x="122" y="55" width="16" height="136" fill="rgba(216,184,117,0.35)" />

      {/* Shimmer */}
      <rect x="20" y="60" width="6" height="124" rx="3" fill="rgba(255,255,255,0.06)" />

      <defs>
        <linearGradient id="envBodyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.1)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.25)" />
        </linearGradient>
        <radialGradient id="sealGrad" cx="40%" cy="35%" r="60%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.3)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.1)" />
        </radialGradient>
      </defs>

      <style>{`
        @keyframes flapOpen {
          0%   { transform: rotateX(0deg); }
          100% { transform: rotateX(-170deg); }
        }
        @keyframes paperSlide {
          from { transform: translateY(40px); opacity: 0; }
          to   { transform: translateY(-30px); opacity: 0.95; }
        }
      `}</style>
    </svg>
  );
}
