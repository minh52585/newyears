/**
 * CountdownLock – Màn hình khóa đếm ngược đến 01/01/2027 00:00:00 UTC+7.
 */

import { useState, useEffect, useRef, useCallback } from 'react';
import NightSky from './NightSky';
import '../styles/countdown.css';

const UNLOCK_TS = new Date('2027-01-01T00:00:00+07:00').getTime();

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

const pad = n => String(n).padStart(2, '0');

function Unit({ value, label }) {
  return (
    <div className="cd-unit">
      <div className="cd-unit__num">{pad(value)}</div>
      <div className="cd-unit__label">{label}</div>
    </div>
  );
}

/* ── Lời nhắn ngôi sao ── */
const STAR_MSGS = [
  'Minh vẫn đang chuẩn bị một điều đặc biệt cho cậu...',
  'Cậu có tò mò không?',
  'Chỉ một chút nữa thôi nhé!',
  'Có những điều rất đáng để chờ đợi.',
];

/* ── Trăng lưỡi liềm SVG ── */
function CrescentMoon() {
  return (
    <svg viewBox="0 0 90 50" xmlns="http://www.w3.org/2000/svg"
      className="cd-crescent" aria-hidden="true">
      <defs>
        <radialGradient id="cd-moon-g" cx="40%" cy="30%" r="70%">
          <stop offset="0%"   stopColor="#fff8d0"/>
          <stop offset="55%"  stopColor="#f0d060"/>
          <stop offset="100%" stopColor="#c89010"/>
        </radialGradient>
      </defs>
      {/* Thân lưỡi liềm */}
      <path
        d="M 20 48 Q 5 30 20 10 Q 50 2 70 10 Q 85 18 82 32 Q 78 46 60 48 Z"
        fill="url(#cd-moon-g)"
        filter="url(#cd-mglow)"
      />
      {/* Bóng cắt tạo hình lưỡi liềm */}
      <path
        d="M 20 48 Q 5 30 20 10 Q 38 4 50 12 Q 38 22 36 34 Q 34 44 44 48 Z"
        fill="#101828"
        opacity="0.85"
      />
      {/* Ánh sáng mặt trăng */}
      <ellipse cx="62" cy="22" rx="10" ry="5" fill="rgba(255,255,255,0.12)" transform="rotate(-20 62 22)"/>
      <defs>
        <filter id="cd-mglow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
    </svg>
  );
}

/* ── Mascot chibi ngồi trên trăng ── */
function WaitingBoy({ blink, lookUp }) {
  /* Màu da, tóc, áo giống BoyCharacter */
  const skin  = '#ffd9bd';
  const hair  = '#5c3d1e';
  const coat  = '#1e3560';
  const scarf = '#762f42';

  /* Mắt: bình thường hoặc nhắm (blink) */
  const eye = (cx, cy) => blink
    ? <line x1={cx-5} y1={cy} x2={cx+5} y2={cy} stroke={hair} strokeWidth="2.2" strokeLinecap="round"/>
    : (
      <>
        <ellipse cx={cx} cy={cy} rx="5" ry="6" fill="#fff"/>
        <ellipse cx={cx} cy={cy+0.5} rx="2.8" ry="3.5" fill="#3d2010"/>
        <circle  cx={cx+1.8} cy={cy-1.5} r="1.2" fill="#fff" opacity=".9"/>
      </>
    );

  /* Lông mày: bình thường hoặc hơi nhướng (lookUp) */
  const brow = (cx, cy) => (
    <path d={`M${cx-5} ${lookUp ? cy-3 : cy} Q${cx} ${lookUp ? cy-6 : cy-3} ${cx+5} ${lookUp ? cy-3 : cy}`}
      fill="none" stroke={hair} strokeWidth="1.8" strokeLinecap="round"/>
  );

  return (
    <svg viewBox="0 0 80 95" xmlns="http://www.w3.org/2000/svg"
      className="cd-boy" aria-hidden="true">
      {/* ── Thân áo khoác ── */}
      <path d={`M28 52 Q22 62 24 82 L56 82 Q58 62 52 52 Z`} fill={coat}/>
      {/* Áo trong kem */}
      <path d={`M36 52 L40 64 L44 52`} fill="#f5efe4" stroke="#e0d5c2" strokeWidth=".6"/>
      {/* Khăn */}
      <ellipse cx="40" cy="54" rx="10" ry="5" fill={scarf}/>
      {/* Quần */}
      <rect x="27" y="80" width="10" height="13" rx="4" fill="#1f2d42"/>
      <rect x="43" y="80" width="10" height="13" rx="4" fill="#1f2d42"/>
      {/* Giày – chân đung đưa → offset Y theo animation class */}
      <ellipse cx="32" cy="94" rx="8" ry="5" fill="#1a140e" className="cd-boy__foot cd-boy__foot--l"/>
      <ellipse cx="48" cy="94" rx="8" ry="5" fill="#1a140e" className="cd-boy__foot cd-boy__foot--r"/>

      {/* ── Tay phải tựa vào trăng ── */}
      <path d={`M52 56 Q60 62 58 72`} fill="none" stroke={coat} strokeWidth="10" strokeLinecap="round"/>
      {/* Tay trái thả */}
      <path d={`M28 56 Q20 64 22 74`} fill="none" stroke={coat} strokeWidth="10" strokeLinecap="round"/>

      {/* ── Đầu ── */}
      {/* Tóc sau */}
      <ellipse cx="40" cy="30" rx="22" ry="24" fill={hair}/>
      {/* Mặt */}
      <ellipse cx="40" cy="32" rx="20" ry="22" fill={skin}/>
      {/* Tóc trên */}
      <path d={`M18 22 Q20 8 40 7 Q60 8 62 22 Q52 14 40 16 Q28 14 18 22`} fill={hair}/>
      {/* Mái */}
      <path d={`M20 24 Q28 10 44 12 Q56 14 58 24 Q46 18 40 20 Q30 18 20 24`} fill="#7a5230"/>
      {/* Tai */}
      <ellipse cx="19" cy="34" rx="5.5" ry="7" fill={skin}/>
      <ellipse cx="61" cy="34" rx="5.5" ry="7" fill={skin}/>
      {/* Mắt */}
      {eye(32, 34)}
      {eye(48, 34)}
      {/* Lông mày */}
      {brow(32, 26)}
      {brow(48, 26)}
      {/* Mũi */}
      <ellipse cx="40" cy="40" rx="3.5" ry="2.5" fill={skin} opacity=".5"/>
      {/* Miệng mỉm cười */}
      <path d="M34 46 Q40 52 46 46" fill="none" stroke="#5a2232" strokeWidth="1.8" strokeLinecap="round"/>
      {/* Má hồng */}
      <ellipse cx="26" cy="42" rx="6" ry="4" fill="#f0a0a0" opacity=".35"/>
      <ellipse cx="54" cy="42" rx="6" ry="4" fill="#f0a0a0" opacity=".35"/>
    </svg>
  );
}

/* ── Ngôi sao tương tác ── */
function TapStar({ onTap }) {
  const [popped, setPopped] = useState(false);

  const handle = () => {
    setPopped(true);
    setTimeout(() => setPopped(false), 180);
    onTap();
  };

  return (
    <button
      className={`cd-tap-star${popped ? ' cd-tap-star--pop' : ''}`}
      onClick={handle}
      aria-label="Chạm để nhận lời nhắn"
    >
      <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"
        style={{width:36,height:36,display:'block'}} aria-hidden="true">
        <defs>
          <radialGradient id="cd-sg" cx="38%" cy="28%" r="72%">
            <stop offset="0%"   stopColor="#fff8d0"/>
            <stop offset="55%"  stopColor="#f0d060"/>
            <stop offset="100%" stopColor="#c89010"/>
          </radialGradient>
        </defs>
        <circle cx="24" cy="24" r="17" fill="url(#cd-sg)" opacity=".2"/>
        <polygon
          points={Array.from({length:10},(_,i)=>{
            const a=(i*36-90)*Math.PI/180;
            return `${24+(i%2?6.5:15)*Math.cos(a)},${24+(i%2?6.5:15)*Math.sin(a)}`;
          }).join(' ')}
          fill="url(#cd-sg)"
        />
        <circle cx="24" cy="24" r="3" fill="rgba(255,255,255,.85)"/>
      </svg>
    </button>
  );
}

/* ── Bubble lời nhắn ── */
function MsgBubble({ text }) {
  return (
    <div className="cd-msg-bubble" role="status" aria-live="polite">
      <span className="cd-msg-bubble__name">Bản sao nhỏ của Minh</span>
      <p>{text}</p>
    </div>
  );
}

export default function CountdownLock({ onUnlock }) {
  const [remaining, setRemaining] = useState(() => UNLOCK_TS - Date.now());
  const [phase, setPhase]         = useState('counting');
  const [blink,   setBlink]       = useState(false);
  const [lookUp,  setLookUp]      = useState(false);
  const [msg,     setMsg]         = useState('');
  const [msgKey,  setMsgKey]      = useState(0);
  const lastMsgRef  = useRef(-1);
  const intervalRef = useRef(null);
  const unlockTimerRef = useRef(null);
  const blinkTimerRef  = useRef(null);
  const lookTimerRef   = useRef(null);
  const msgTimerRef    = useRef(null);

  /* Đếm ngược */
  useEffect(() => {
    if (UNLOCK_TS - Date.now() <= 0) { onUnlock(); return; }
    intervalRef.current = setInterval(() => {
      const rem = UNLOCK_TS - Date.now();
      setRemaining(rem);
      if (rem <= 0) {
        clearInterval(intervalRef.current);
        setPhase('unlocking');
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

  /* Chớp mắt ngẫu nhiên mỗi 3-6s */
  useEffect(() => {
    const schedule = () => {
      blinkTimerRef.current = setTimeout(() => {
        setBlink(true);
        setTimeout(() => { setBlink(false); schedule(); }, 180);
      }, 3000 + Math.random() * 3000);
    };
    schedule();
    return () => clearTimeout(blinkTimerRef.current);
  }, []);

  /* Nhìn lên bầu trời ngẫu nhiên mỗi 7-14s */
  useEffect(() => {
    const schedule = () => {
      lookTimerRef.current = setTimeout(() => {
        setLookUp(true);
        setTimeout(() => { setLookUp(false); schedule(); }, 1800);
      }, 7000 + Math.random() * 7000);
    };
    schedule();
    return () => clearTimeout(lookTimerRef.current);
  }, []);

  /* Chạm ngôi sao */
  const handleStarTap = useCallback(() => {
    let idx;
    do { idx = Math.floor(Math.random() * STAR_MSGS.length); }
    while (idx === lastMsgRef.current && STAR_MSGS.length > 1);
    lastMsgRef.current = idx;
    setMsg(STAR_MSGS[idx]);
    setMsgKey(k => k + 1);
    clearTimeout(msgTimerRef.current);
    msgTimerRef.current = setTimeout(() => setMsg(''), 3800);
  }, []);

  useEffect(() => () => clearTimeout(msgTimerRef.current), []);

  const { days, hours, minutes, seconds } = msToUnits(remaining);

  return (
    <div className={`cd-screen${phase === 'unlocking' ? ' cd-screen--unlocking' : ''}${phase === 'done' ? ' cd-screen--done' : ''}`}>
      <NightSky showMoon moonX={0.72} moonY={0.16} starDensity="high" opacity={1} />
      <div className="cd-unlock-glow" aria-hidden="true" />

      {/* ── Mascot ngồi trăng – góc dưới trái ── */}
      {phase === 'counting' && (
        <div className="cd-moon-scene" aria-hidden="true">
          {/* Bong bóng lời nhắn */}
          {msg && (
            <MsgBubble key={msgKey} text={msg} />
          )}
          {/* Ngôi sao tương tác */}
          <TapStar onTap={handleStarTap} />
          {/* Trăng lưỡi liềm */}
          <CrescentMoon />
          {/* Cậu bé ngồi trên trăng */}
          <WaitingBoy blink={blink} lookUp={lookUp} />
        </div>
      )}

      <div className="cd-content">
        {phase === 'unlocking' ? (
          <p className="cd-arrived" role="status">
            Khoảnh khắc ấy đã đến rồi...
          </p>
        ) : (
          <>
            <h1 className="cd-title">
              Một điều đặc biệt<br />đang chờ cậu...
            </h1>
            <p className="cd-desc">
              Có những điều chỉ nên được mở ra vào đúng khoảnh khắc.
            </p>
            <div className="cd-clock" aria-label="Thời gian còn lại" aria-live="polite">
              <Unit value={days}    label="Ngày"  />
              <div className="cd-sep" aria-hidden="true">:</div>
              <Unit value={hours}   label="Giờ"   />
              <div className="cd-sep" aria-hidden="true">:</div>
              <Unit value={minutes} label="Phút"  />
              <div className="cd-sep" aria-hidden="true">:</div>
              <Unit value={seconds} label="Giây"  />
            </div>
            <p className="cd-date">01.01.2027 · 00:00</p>
            <p className="cd-hint">Hãy quay lại khi khoảnh khắc ấy đến nhé!</p>
          </>
        )}
      </div>
    </div>
  );
}
