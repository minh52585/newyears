/**
 * QuizGame – shell với cơ chế chơi một lần.
 *
 * Lần đầu:  hiển thị StarGame bình thường.
 * Sau khi hoàn thành + tải lại: hiển thị màn "Đã hoàn thành"
 *   với nút "Muốn khám phá những vì sao lần nữa?" để chơi lại.
 * Chế độ TEST (?testGame=1): luôn hiển thị game, không ghi localStorage.
 */

import { useState } from 'react';
import StarGame   from './StarGame';
import NightSky   from './NightSky';
import BoyCharacter from './BoyCharacter';
import useGameState from '../hooks/useGameState';

/* ── Màn "đã hoàn thành" ──────────────────────────────── */
function CompletedScreen({ onReplay, onNext, testMode }) {
  return (
    <div
      className="sg screen screen--enter"
      style={{ justifyContent: 'center' }}
    >
      <NightSky showMoon moonX={0.72} moonY={0.16} starDensity="normal" opacity={0.9} />

      <div
        style={{
          position: 'relative',
          zIndex: 3,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: 0,
          maxWidth: 380,
          width: '100%',
          animation: 'sgFadeUp .7s ease both',
        }}
      >
        {/* Sao trang trí */}
        <div style={{ fontSize: '2rem', marginBottom: 14, lineHeight: 1 }}
          aria-hidden="true">🌙✦🌟</div>

        <h2 style={{
          fontFamily: "'Dancing Script','Lora',serif",
          fontSize: 'clamp(1.4rem,6vw,1.8rem)',
          fontWeight: 700,
          color: '#f0e8c8',
          lineHeight: 1.35,
          marginBottom: 8,
          textShadow: '0 0 20px rgba(216,184,117,.4)',
        }}>
          Bầu trời đêm<br />vẫn đang chờ cậu
        </h2>

        <p style={{
          fontSize: 'clamp(.85rem,3.3vw,.95rem)',
          color: 'rgba(220,212,190,.7)',
          lineHeight: 1.6,
          maxWidth: 290,
          marginBottom: 20,
        }}>
          Cậu đã khám phá những bí mật dưới ánh trăng rồi.
          Bức thư vẫn đang chờ cậu ở phía trước.
        </p>

        <div style={{ marginBottom: 10, pointerEvents: 'none' }} aria-hidden="true">
          <BoyCharacter pose="idle" size={130} />
        </div>

        {/* Nút chính: đến thư */}
        <button
          className="sg-btn"
          style={{ marginBottom: 14 }}
          onClick={onNext}
          aria-label="Đến đọc thư"
        >
          Đến đọc thư ✉
        </button>

        {/* Lựa chọn thứ yếu: chơi lại */}
        <button
          className="sg-btn sg-btn--ghost"
          onClick={onReplay}
          aria-label="Chơi lại trò chơi từ đầu"
        >
          Muốn khám phá những vì sao lần nữa?
        </button>

        {testMode && (
          <p style={{
            marginTop: 10,
            fontSize: '.7rem',
            color: 'rgba(216,184,117,.45)',
            letterSpacing: '.05em',
          }}>
            CHẾ ĐỘ TEST – không lưu trạng thái
          </p>
        )}
      </div>
    </div>
  );
}

/* ── Component chính ──────────────────────────────────── */
export default function QuizGame({ onNext }) {
  const { completed, testMode, markCompleted, resetForReplay } = useGameState();
  // replayKey thay đổi mỗi lần replay → StarGame unmount hoàn toàn,
  // toàn bộ state bên trong (screen, collected, linked...) reset về 0
  const [replayKey, setReplayKey] = useState(0);

  const handleReplay = () => {
    resetForReplay();               // xóa localStorage + set completed=false
    setReplayKey(k => k + 1);      // force remount StarGame
  };

  const handleDone = () => {
    markCompleted();
    onNext();
  };

  if (completed) {
    return (
      <CompletedScreen
        onReplay={handleReplay}
        onNext={onNext}
        testMode={testMode}
      />
    );
  }

  // key thay đổi → StarGame unmount + remount từ màn intro
  return <StarGame key={replayKey} onNext={handleDone} />;
}
