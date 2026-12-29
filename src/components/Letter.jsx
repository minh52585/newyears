import letterContent from '../data/letter';
import LetterEpilogue from './LetterEpilogue';
import '../styles/envelope.css';

/* ------------------------------------------------------------------ *
 * Trang trí góc giấy – SVG nội tuyến, không tải file ngoài            *
 * ------------------------------------------------------------------ */
function CornerFloral({ position }) {
  const isRight = position === 'top-right' || position === 'bottom-right';
  const isBottom = position === 'bottom-left' || position === 'bottom-right';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 60 60"
      aria-hidden="true"
      className="letter-corner-svg"
      style={{
        position: 'absolute',
        width: 52,
        height: 52,
        top: isBottom ? 'auto' : 0,
        bottom: isBottom ? 0 : 'auto',
        left: isRight ? 'auto' : 0,
        right: isRight ? 0 : 'auto',
        transform: `
          ${isRight ? 'scaleX(-1)' : ''}
          ${isBottom ? 'scaleY(-1)' : ''}
        `.trim() || undefined,
        opacity: 0.22,
        pointerEvents: 'none',
      }}
    >
      {/* Nhánh cong */}
      <path
        d="M4 56 Q10 36 28 24 Q18 38 20 56"
        fill="none"
        stroke="#8b6346"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M4 56 Q22 44 40 10"
        fill="none"
        stroke="#8b6346"
        strokeWidth="1"
        strokeLinecap="round"
      />
      {/* Hoa nhỏ */}
      <circle cx="40" cy="10" r="3.5" fill="#9e6e52" />
      <circle cx="40" cy="10" r="2" fill="#c49a7a" />
      <circle cx="34" cy="16" r="2.5" fill="#9e6e52" />
      <circle cx="34" cy="16" r="1.4" fill="#c49a7a" />
      {/* Lá nhỏ */}
      <ellipse cx="22" cy="32" rx="4" ry="2" fill="#8b6346" transform="rotate(-40 22 32)" />
      <ellipse cx="14" cy="44" rx="3.5" ry="1.8" fill="#8b6346" transform="rotate(-55 14 44)" />
      {/* Chấm trang trí */}
      <circle cx="28" cy="24" r="1.2" fill="#b8985a" />
      <circle cx="18" cy="38" r="0.9" fill="#b8985a" />
    </svg>
  );
}

/* ------------------------------------------------------------------ *
 * Đường kẻ trang trí giữa lời mở và nội dung                          *
 * ------------------------------------------------------------------ */
function DividerLine() {
  return (
    <div className="letter-divider" aria-hidden="true">
      <svg viewBox="0 0 200 12" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
        <line x1="0" y1="6" x2="80" y2="6" stroke="#c4a882" strokeWidth="0.8" opacity="0.6" />
        {/* Hoa giữa */}
        <circle cx="100" cy="6" r="3" fill="none" stroke="#c4a882" strokeWidth="0.9" opacity="0.7" />
        <circle cx="100" cy="6" r="1.2" fill="#c4a882" opacity="0.6" />
        <circle cx="88"  cy="6" r="1.5" fill="#c4a882" opacity="0.4" />
        <circle cx="112" cy="6" r="1.5" fill="#c4a882" opacity="0.4" />
        <line x1="120" y1="6" x2="200" y2="6" stroke="#c4a882" strokeWidth="0.8" opacity="0.6" />
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Đường kẻ trang trí trước chữ ký                                     *
 * ------------------------------------------------------------------ */
function SignatureDivider() {
  return (
    <div className="letter-sig-divider" aria-hidden="true">
      <svg viewBox="0 0 120 8" xmlns="http://www.w3.org/2000/svg">
        <line x1="0" y1="4" x2="50" y2="4" stroke="#c4a882" strokeWidth="0.7" opacity="0.5" />
        <circle cx="60" cy="4" r="2" fill="none" stroke="#c4a882" strokeWidth="0.8" opacity="0.55" />
        <line x1="70" y1="4" x2="120" y2="4" stroke="#c4a882" strokeWidth="0.7" opacity="0.5" />
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Component chính                                                      *
 * ------------------------------------------------------------------ */
export default function Letter({ onReread }) {
  const handleReread = () => {
    const el = document.getElementById('letter-paper-top');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (onReread) onReread();
  };

  return (
    <div className="letter-section">
      <div className="letter-paper-wrap">
        <div id="letter-paper-top" />

        <article className="letter-paper" aria-label="Bức thư">

          {/* Trang trí bốn góc */}
          <CornerFloral position="top-left" />
          <CornerFloral position="top-right" />
          <CornerFloral position="bottom-left" />
          <CornerFloral position="bottom-right" />

          {/* Viền champagne mảnh */}
          <div className="letter-border" aria-hidden="true" />

          {/* ---- Lời mở đầu ---- */}
          <header className="letter-header">
            <p className="letter-greeting">{letterContent.greeting}</p>
            <DividerLine />
          </header>

          {/* ---- Nội dung ---- */}
          <div className="letter-body">
            {letterContent.paragraphs.map((para, i) => (
              <p key={i} className="letter-paragraph">
                {para}
              </p>
            ))}
          </div>

          {/* ---- Chữ ký ---- */}
          <footer className="letter-signature-wrap">
            <SignatureDivider />
            <div className="letter-sign-block">
              <p className="letter-sign-line1">Một người luôn chờ cậu,</p>
              {/* <p className="letter-sign-line2">Tớ.</p> */}
            </div>
          </footer>

        </article>
      </div>

      {/* Lời kết bên ngoài giấy */}
      <div className="letter-footer">
        <p className="letter-footer__closing">
          {letterContent.closing}
        </p>
        <button
          className="letter-footer__btn"
          onClick={handleReread}
          aria-label="Đọc lại bức thư từ đầu"
        >
          ↑ Đọc lại bức thư
        </button>
      </div>

      {/* Phân đoạn kết thúc: Bản sao nhỏ của Minh + form lời nhắn */}
      <LetterEpilogue />
    </div>
  );
}
