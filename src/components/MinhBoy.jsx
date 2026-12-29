/**
 * MinhBoy – Mascot companion with personality, dialogue and drag support.
 * Wraps BoyCharacter. Does NOT modify BoyCharacter.jsx.
 *
 * Props:
 *   page:      'welcome' | 'quiz' | 'letter'
 *   quizEvent: null | 'correct' | 'wrong' | 'finished'
 */

import { useState, useEffect, useRef, useCallback } from 'react';
import BoyCharacter from './BoyCharacter';
import '../styles/minhboy.css';

/* ─── Dialogue data ─────────────────────────────────────── */
const PAGE_DIALOGUES = {
  welcome: { text: 'Nấm ơi, cậu lại gặp mình rồi nè! Hihi 👋', duration: 8000 },
  quiz:    { text: 'Lần này mình xem Nấm hiểu Minh đến đâu nhé!', duration: 7000 },
  letter:  { text: 'Đọc chậm thôi nhé, Minh đã dành nhiều thời gian viết những dòng này đó.', duration: 9000 },
};

const TAP_LINES = [
  { text: 'Hihi, cậu gọi mình à? 😄', duration: 4000 },
  { text: 'Mình vẫn ở đây mà!', duration: 3500 },
  { text: 'Nấm đang tìm mình đúng không?', duration: 4000 },
  { text: 'Hôm nay cậu có vui không? 🌙', duration: 4000 },
  { text: 'Đừng nhìn mình lâu quá, mình ngại đó! 🙈', duration: 4000 },
  { text: 'Mình thấy Nấm đang nhìn mình kìa!', duration: 3500 },
  { text: 'Cậu còn nhớ mình không? Mình đã đến từ lần trước mà!', duration: 5000 },
];

const SECRET_LINE = {
  text: 'Thật ra... Minh đã dành rất nhiều thời gian chuẩn bị điều này cho Nấm đó. Hãy trân trọng nhé! ❤️',
  duration: 10000,
};

/* ─── Typewriter speed ──────────────────────────────────── */
function charDelay(ch) {
  if (ch === '.' || ch === '!' || ch === '?') return 260;
  if (ch === ',') return 110;
  if (ch === ' ') return 30;
  return 26;
}

/* ─── Unique id counter ─────────────────────────────────── */
let _uid = 0;
function uid() { return ++_uid; }

/* ─── Component ─────────────────────────────────────────── */
export default function MinhBoy({ page = 'welcome', quizEvent = null }) {
  const [dialogue, setDialogue]       = useState(null);
  const [typedText, setTypedText]     = useState('');
  const [isEntering, setIsEntering]   = useState(true);
  const [dragPos, setDragPos]         = useState(null);
  const [floatingItems, setFloatingItems] = useState([]);
  const [tapCount, setTapCount]       = useState(0);
  const [secretUnlocked, setSecretUnlocked] = useState(false);

  // Refs to avoid stale closures
  const dialogueTimerRef  = useRef(null);
  const typewriterRef     = useRef(null);
  const lastTapLineRef    = useRef(-1);
  const isDraggingRef     = useRef(false);
  const dragStartRef      = useRef(null);
  const wrapRef           = useRef(null);

  /* ── Clear timers helper ── */
  const clearTimers = useCallback(() => {
    if (dialogueTimerRef.current)  clearTimeout(dialogueTimerRef.current);
    if (typewriterRef.current)     clearTimeout(typewriterRef.current);
  }, []);

  /* ── Show a dialogue with typewriter ── */
  const showDialogue = useCallback((entry) => {
    clearTimers();
    setDialogue(entry);
    setTypedText('');

    // Typewriter
    let idx = 0;
    function tick() {
      idx++;
      setTypedText(entry.text.slice(0, idx));
      if (idx < entry.text.length) {
        const delay = charDelay(entry.text[idx - 1]);
        typewriterRef.current = setTimeout(tick, delay);
      }
    }
    typewriterRef.current = setTimeout(tick, 60);

    // Auto-dismiss after duration
    dialogueTimerRef.current = setTimeout(() => {
      setDialogue(null);
      setTypedText('');
    }, entry.duration);
  }, [clearTimers]);

  /* ── Spawn floating emoji items ── */
  const spawnFloats = useCallback((emojis) => {
    const newItems = emojis.map((emoji) => ({
      id: uid(),
      emoji,
      x: 20 + Math.random() * 60,
    }));
    setFloatingItems((prev) => [...prev, ...newItems]);
    setTimeout(() => {
      const ids = new Set(newItems.map((it) => it.id));
      setFloatingItems((prev) => prev.filter((it) => !ids.has(it.id)));
    }, 1400);
  }, []);

  /* ── Page change → entering animation + page dialogue ── */
  useEffect(() => {
    setIsEntering(true);
    const t = setTimeout(() => setIsEntering(false), 700);

    const entry = PAGE_DIALOGUES[page];
    if (entry) showDialogue(entry);

    return () => {
      clearTimeout(t);
      clearTimers();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  /* ── Quiz event → reaction dialogue ── */
  useEffect(() => {
    if (!quizEvent) return;
    if (quizEvent === 'correct') {
      showDialogue({ text: 'Ồ! Nấm đúng rồi! Giỏi quá! ✨', duration: 4000 });
      spawnFloats(['✨', '⭐']);
    } else if (quizEvent === 'wrong') {
      showDialogue({ text: 'Không sao, mình vẫn thích Nấm mà! 🤍', duration: 4000 });
    } else if (quizEvent === 'finished') {
      showDialogue({ text: 'Nấm làm tốt lắm! Giờ thì mở thư thôi nào! ❤️', duration: 6000 });
      spawnFloats(['❤️', '✨', '⭐']);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quizEvent]);

  /* ── Close dialogue manually ── */
  const closeDialogue = useCallback(() => {
    clearTimers();
    setDialogue(null);
    setTypedText('');
  }, [clearTimers]);

  /* ── Tap handler ── */
  const handleTap = useCallback(() => {
    const nextCount = tapCount + 1;
    setTapCount(nextCount);

    // Secret at tap 5
    if (nextCount === 5 && !secretUnlocked) {
      setSecretUnlocked(true);
      showDialogue(SECRET_LINE);
      return;
    }

    // Random tap line, no immediate repeat
    let idx;
    do {
      idx = Math.floor(Math.random() * TAP_LINES.length);
    } while (idx === lastTapLineRef.current && TAP_LINES.length > 1);
    lastTapLineRef.current = idx;
    showDialogue(TAP_LINES[idx]);
  }, [tapCount, secretUnlocked, showDialogue]);

  /* ── Drag (pointer events) ── */
  const onPointerDown = useCallback((e) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    dragStartRef.current = {
      px: e.clientX,
      py: e.clientY,
      bx: rect.left,
      by: rect.top,
    };
    isDraggingRef.current = false;
    e.currentTarget.setPointerCapture(e.pointerId);
  }, []);

  const onPointerMove = useCallback((e) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.px;
    const dy = e.clientY - dragStartRef.current.py;
    if (!isDraggingRef.current && Math.sqrt(dx * dx + dy * dy) > 6) {
      isDraggingRef.current = true;
    }
    if (!isDraggingRef.current) return;

    const size = 120; // approximate element size
    const margin = 10;
    const rawX = dragStartRef.current.bx + dx;
    const rawY = dragStartRef.current.by + dy;
    const clampedX = Math.max(margin, Math.min(window.innerWidth  - size - margin, rawX));
    const clampedY = Math.max(margin, Math.min(window.innerHeight - size - margin, rawY));
    setDragPos({ x: clampedX, y: clampedY });
  }, []);

  const onPointerUp = useCallback(() => {
    if (!isDraggingRef.current) {
      handleTap();
    }
    isDraggingRef.current = false;
    dragStartRef.current = null;
  }, [handleTap]);

  /* ── Pose logic ── */
  const pose =
    page === 'welcome' ? (dialogue ? 'wave' : 'idle') :
    page === 'quiz'    ? (quizEvent === 'correct' ? 'happy' :
                          quizEvent === 'wrong'   ? 'shy'   : 'idle') :
    page === 'letter'  ? 'idle' :
    'idle';

  /* ── Class list ── */
  const wrapClass = [
    'minhboy-wrap',
    `minhboy-wrap--${page}`,
    isEntering ? 'is-entering' : '',
    dragPos    ? 'is-dragging' : '',
  ].filter(Boolean).join(' ');

  const wrapStyle = dragPos
    ? { left: dragPos.x, top: dragPos.y, bottom: 'auto', transition: 'none' }
    : undefined;

  return (
    <div
      ref={wrapRef}
      className={wrapClass}
      style={wrapStyle}
    >
      {/* Floating emoji items */}
      {floatingItems.map((item) => (
        <span
          key={item.id}
          className="minhboy-float"
          style={{ left: `${item.x}%` }}
          aria-hidden="true"
        >
          {item.emoji}
        </span>
      ))}

      {/* SVG button */}
      <button
        className="minhboy-btn"
        type="button"
        aria-label="Nhấn để trò chuyện với Bản sao nhỏ của Minh"
        onClick={() => { if (!isDraggingRef.current) handleTap(); }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        style={{ touchAction: 'none' }}
      >
        <BoyCharacter pose={pose} size={120} />
      </button>

      {/* Dialogue bubble */}
      {dialogue && (
        <div className="minhboy-bubble" role="status" aria-live="polite">
          <button
            className="minhboy-bubble-close"
            onClick={closeDialogue}
            aria-label="Đóng"
            type="button"
          >
            ×
          </button>
          <span className="minhboy-bubble-name">Bản sao nhỏ của Minh</span>
          <p>
            {typedText}
            {typedText.length < dialogue.text.length && (
              <span className="minhboy-cursor" aria-hidden="true" />
            )}
          </p>
        </div>
      )}
    </div>
  );
}
