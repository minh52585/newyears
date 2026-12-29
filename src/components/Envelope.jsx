import { useState } from 'react';
import EnvelopeSVG from './EnvelopeSVG';
import Letter from './Letter';
import NightSky from './NightSky';
import Fireworks from './Fireworks';
import BoyCharacter from './BoyCharacter';
import '../styles/envelope.css';

export default function Envelope() {
  const [phase, setPhase] = useState('sealed'); // 'sealed' | 'opening' | 'open'
  const [showFireworks, setShowFireworks] = useState(false);

  const handleOpen = () => {
    if (phase !== 'sealed') return;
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
      {/* Bầu trời đêm */}
      <NightSky
        showMoon={true}
        moonX={0.82}
        moonY={0.16}
        starDensity="normal"
        opacity={phase === 'open' ? 0.55 : 0.85}
      />

      {showFireworks && <Fireworks active={true} />}

      {/* ---- Phase: Sealed / Opening ---- */}
      {phase !== 'open' && (
        <div className="envelope-section">

          {/* 1. Tiêu đề */}
          <div className="envelope-section__header">
            <div className="envelope-section__label">Dành riêng cho cậu</div>
            <h2 className="envelope-section__title">
              Bức thư dành riêng cho cậu
            </h2>
          </div>

          {/* 2. Cậu bé đang cầm thư */}
          <div className="envelope-presenter" aria-hidden="true">
            <BoyCharacter pose="offer-letter" size={170} />
          </div>

          {/* 3. Lời nhắn của cậu bé */}
          <p className="envelope-presenter__caption">
            Minh nhờ tớ gửi cậu bức thư này.
          </p>

          {/* 4. Phong bì chính */}
          <div
            className={`envelope-wrap${phase === 'opening' ? ' envelope-wrap--opening' : ''}`}
            onClick={handleOpen}
            role="button"
            tabIndex={0}
            aria-label="Chạm để mở phong bì"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') handleOpen();
            }}
          >
            <div className="envelope-glow" aria-hidden="true" />
            <div className="envelope-svg-wrap">
              <EnvelopeSVG size={260} flapOpen={phase === 'opening'} />
            </div>
          </div>

          {/* 5. Hướng dẫn */}
          {phase === 'sealed' && (
            <p className="envelope-hint">Chạm vào phong bì để mở</p>
          )}
          {phase === 'opening' && (
            <p className="envelope-hint" style={{ color: 'var(--color-gold-light)' }}>
              Đang mở…
            </p>
          )}

        </div>
      )}

      {/* ---- Phase: Open (letter visible) ---- */}
      {phase === 'open' && <Letter />}
    </div>
  );
}
