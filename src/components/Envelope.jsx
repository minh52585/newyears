import { useState, useEffect, useRef } from 'react';
import EnvelopeSVG from './EnvelopeSVG';
import Letter from './Letter';
import NightSky from './NightSky';
import Fireworks from './Fireworks';
import BoyCharacter from './BoyCharacter';
import '../styles/envelope.css';
import '../styles/envelope-dialogue.css';

/* ── Các dòng hội thoại ── */
const DIALOGUE_LINES = [
  'Trước khi mở lá thư, tớ muốn nhắn cậu một vài điều nhé.',
  'Hãy tìm cho mình một chút thời gian yên tĩnh, đọc lá thư thật chậm thôi, đừng vội vàng nhé.',
  'Có những điều Minh đã viết bằng tất cả sự chân thành, cũng có những cảm xúc mà đôi khi Minh không biết phải nói thế nào.',
  'Cậu không cần phải cảm thấy áp lực hay phải trả lời điều gì ngay sau khi đọc xong đâu.',
  'Hy vọng khi đọc lá thư này, cậu sẽ cảm nhận được một chút tình cảm mà Minh muốn gửi đến cậu.',
  'Giờ thì... mở thư nhé!',
];

/* ── Typewriter hook ── */
function useTypewriter(text, speed = 28) {
  const [displayed, setDisplayed] = useState('');
  const timerRef = useRef(null);

  useEffect(() => {
    setDisplayed('');
    let i = 0;
    const tick = () => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i < text.length) {
        const ch = text[i - 1];
        const delay = ch === '.' || ch === '!' || ch === '?' ? 220
          : ch === ',' ? 90
          : ch === ' ' ? 24
          : speed;
        timerRef.current = setTimeout(tick, delay);
      }
    };
    timerRef.current = setTimeout(tick, 60);
    return () => clearTimeout(timerRef.current);
  }, [text, speed]);

  const done = displayed.length === text.length;
  return { displayed, done };
}

/* ── Màn hội thoại ── */
function DialogueScreen({ onConfirm, onSkip }) {
  const [lineIdx, setLineIdx] = useState(0);
  const isLast = lineIdx === DIALOGUE_LINES.length - 1;
  const { displayed, done } = useTypewriter(DIALOGUE_LINES[lineIdx]);

  const handleNext = () => {
    if (!done) return; // chờ typewriter xong
    if (isLast) {
      onConfirm();
    } else {
      setLineIdx(i => i + 1);
    }
  };

  return (
    <div className="ed-screen">
      {/* Mascot phóng to */}
      <div className="ed-boy" aria-hidden="true">
        <BoyCharacter pose={isLast ? 'happy' : 'idle'} size={180} />
      </div>

      {/* Khung hội thoại */}
      <div className="ed-bubble">
        <span className="ed-bubble__name">Bản sao nhỏ của Minh</span>
        <p className="ed-bubble__text" aria-live="polite">
          {displayed}
          {!done && <span className="ed-cursor" aria-hidden="true" />}
        </p>

        {/* Tiến trình dòng */}
        <div className="ed-dots" aria-hidden="true">
          {DIALOGUE_LINES.map((_, i) => (
            <span key={i} className={`ed-dot${i === lineIdx ? ' ed-dot--active' : i < lineIdx ? ' ed-dot--done' : ''}`} />
          ))}
        </div>

        <div className="ed-actions">
          {/* Nút bỏ qua */}
          <button className="ed-btn ed-btn--skip" onClick={onSkip}>
            Bỏ qua
          </button>

          {/* Nút tiếp theo / mở thư */}
          <button
            className={`ed-btn ed-btn--next${done ? ' ed-btn--ready' : ''}`}
            onClick={handleNext}
            disabled={!done}
          >
            {isLast ? 'Mở lá thư ✉' : 'Tiếp →'}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Component chính ── */
export default function Envelope() {
  // 'sealed' | 'dialogue' | 'opening' | 'open'
  const [phase, setPhase] = useState('sealed');
  const [showFireworks, setShowFireworks] = useState(false);

  const startDialogue = () => {
    if (phase !== 'sealed') return;
    setPhase('dialogue');
  };

  const openLetter = () => {
    setPhase('opening');
    setTimeout(() => {
      setPhase('open');
      setShowFireworks(true);
      setTimeout(() => setShowFireworks(false), 7000);
    }, 850);
  };

  return (
    <div
      className="letter-screen screen screen--enter"
      style={{ overflowY: phase === 'open' ? 'auto' : 'hidden' }}
    >
      <NightSky
        showMoon={true}
        moonX={0.82}
        moonY={0.16}
        starDensity="normal"
        opacity={phase === 'open' ? 0.55 : 0.85}
      />

      {showFireworks && <Fireworks active={true} />}

      {/* ── Phase: Sealed ── */}
      {phase === 'sealed' && (
        <div className="envelope-section">
          <div className="envelope-section__header">
            <div className="envelope-section__label">Dành riêng cho cậu</div>
            <h2 className="envelope-section__title">Bức thư dành riêng cho cậu</h2>
          </div>

          <div className="envelope-presenter" aria-hidden="true">
            <BoyCharacter pose="offer-letter" size={170} />
          </div>

          <p className="envelope-presenter__caption">
            Minh nhờ tớ gửi cậu bức thư này.
          </p>

          <div
            className="envelope-wrap"
            onClick={startDialogue}
            role="button"
            tabIndex={0}
            aria-label="Chạm để mở phong bì"
            onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') startDialogue(); }}
          >
            <div className="envelope-glow" aria-hidden="true" />
            <div className="envelope-svg-wrap">
              <EnvelopeSVG size={260} flapOpen={false} />
            </div>
          </div>

          <p className="envelope-hint">Chạm vào phong bì để mở</p>
        </div>
      )}

      {/* ── Phase: Dialogue ── */}
      {phase === 'dialogue' && (
        <DialogueScreen onConfirm={openLetter} onSkip={openLetter} />
      )}

      {/* ── Phase: Opening ── */}
      {phase === 'opening' && (
        <div className="envelope-section">
          <div className="envelope-section__header">
            <div className="envelope-section__label">Dành riêng cho cậu</div>
            <h2 className="envelope-section__title">Bức thư dành riêng cho cậu</h2>
          </div>
          <div className="envelope-presenter" aria-hidden="true">
            <BoyCharacter pose="happy" size={170} />
          </div>
          <p className="envelope-presenter__caption">Minh nhờ tớ gửi cậu bức thư này.</p>
          <div className="envelope-wrap envelope-wrap--opening">
            <div className="envelope-glow" aria-hidden="true" />
            <div className="envelope-svg-wrap">
              <EnvelopeSVG size={260} flapOpen={true} />
            </div>
          </div>
          <p className="envelope-hint" style={{ color: 'var(--color-gold-light)' }}>Đang mở…</p>
        </div>
      )}

      {/* ── Phase: Open ── */}
      {phase === 'open' && <Letter />}
    </div>
  );
}
