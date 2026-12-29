/**
 * CountdownLock – Màn hình khóa đếm ngược đến 01/01/2027 00:00:00 UTC+7.
 *
 * Mốc: 2027-01-01T00:00:00+07:00 = 2026-12-31T17:00:00Z (UTC)
 * Logic: tính `remaining = UNLOCK_TS - Date.now()` mỗi giây.
 * Khi remaining <= 0 → gọi onUnlock().
 */

import { useState, useEffect, useRef } from 'react';
import NightSky from './NightSky';
import '../styles/countdown.css';

// Mốc mở khóa chính xác: 01/01/2027 00:00:00 ICT (UTC+7)
const UNLOCK_TS = new Date('2027-01-01T00:00:00+07:00').getTime();

/** Tính số ngày/giờ/phút/giây còn lại từ milliseconds */
function msToUnits(ms) {
  if (ms <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  const totalSec = Math.floor(ms / 1000);
  return {
    days:    Math.floor(totalSec / 86400),
    hours:   Math.floor((totalSec % 86400) / 3600),
    minutes: Math.floor((totalSec % 3600) / 60),
    seconds: totalSec % 60,
  };
}

/** Pad số thành 2 chữ số */
const pad = n => String(n).padStart(2, '0');

/** Một ô số đếm ngược */
function Unit({ value, label }) {
  return (
    <div className="cd-unit">
      <div className="cd-unit__num">{pad(value)}</div>
      <div className="cd-unit__label">{label}</div>
    </div>
  );
}

export default function CountdownLock({ onUnlock }) {
  const [remaining, setRemaining] = useState(() => UNLOCK_TS - Date.now());
  const [phase, setPhase]         = useState('counting'); // 'counting' | 'unlocking' | 'done'
  const intervalRef = useRef(null);
  const unlockTimerRef = useRef(null);

  useEffect(() => {
    // Nếu đã qua mốc khi mount → mở ngay
    if (UNLOCK_TS - Date.now() <= 0) {
      onUnlock();
      return;
    }

    intervalRef.current = setInterval(() => {
      const rem = UNLOCK_TS - Date.now();
      setRemaining(rem);

      if (rem <= 0) {
        clearInterval(intervalRef.current);
        setPhase('unlocking');
        // Hiển thị "Khoảnh khắc ấy đã đến..." → fade-out → unlock
        unlockTimerRef.current = setTimeout(() => {
          setPhase('done');
          setTimeout(onUnlock, 800);
        }, 2200);
      }
    }, 1000);

    return () => {
      clearInterval(intervalRef.current);
      clearTimeout(unlockTimerRef.current);
    };
  }, [onUnlock]);

  const { days, hours, minutes, seconds } = msToUnits(remaining);

  return (
    <div className={`cd-screen${phase === 'unlocking' ? ' cd-screen--unlocking' : ''}${phase === 'done' ? ' cd-screen--done' : ''}`}>
      {/* Bầu trời đêm */}
      <NightSky showMoon moonX={0.72} moonY={0.16} starDensity="high" opacity={1} />

      {/* Ánh sáng mở khóa – chỉ hiện khi unlocking */}
      <div className="cd-unlock-glow" aria-hidden="true" />

      <div className="cd-content">
        {phase === 'unlocking' ? (
          /* Thông điệp khi đến giờ */
          <p className="cd-arrived" role="status">
            Khoảnh khắc ấy đã đến rồi...
          </p>
        ) : (
          <>
            {/* Tiêu đề */}
            <h1 className="cd-title">
              Một điều đặc biệt<br />đang chờ cậu...
            </h1>

            <p className="cd-desc">
              Có những điều chỉ nên được mở ra vào đúng khoảnh khắc.
            </p>

            {/* Đồng hồ */}
            <div className="cd-clock" aria-label="Thời gian còn lại" aria-live="polite">
              <Unit value={days}    label="Ngày"  />
              <div className="cd-sep" aria-hidden="true">:</div>
              <Unit value={hours}   label="Giờ"   />
              <div className="cd-sep" aria-hidden="true">:</div>
              <Unit value={minutes} label="Phút"  />
              <div className="cd-sep" aria-hidden="true">:</div>
              <Unit value={seconds} label="Giây"  />
            </div>

            {/* Mốc ngày */}
            <p className="cd-date">01.01.2027 · 00:00</p>

            <p className="cd-hint">Hãy quay lại khi khoảnh khắc ấy đến nhé!</p>
          </>
        )}
      </div>
    </div>
  );
}
