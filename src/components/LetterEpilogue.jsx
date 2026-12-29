/**
 * LetterEpilogue – Phân đoạn kết thúc cuối bức thư.
 *
 * Bản sao nhỏ của Minh xuất hiện, mời Nấm để lại lời nhắn.
 * Gửi qua Formspree (không backend, không API trả phí).
 *
 * Formspree endpoint: https://formspree.io/f/minhpnph52585@gmail.com
 * Formspree cho phép dùng email thẳng làm endpoint cho plan miễn phí.
 */

import { useState, useRef, useEffect } from 'react';
import BoyCharacter from './BoyCharacter';
import '../styles/epilogue.css';

/* ── Formspree endpoint ─────────────────────────────────
   Dùng địa chỉ email trực tiếp; Formspree sẽ forward về hộp thư.
   Không hiển thị email này trên UI.                        */
const FORMSPREE_URL = 'https://formspree.io/f/xgaynbqp';

export default function LetterEpilogue() {
  const [uiPhase, setUiPhase] = useState('idle');
  const [text,    setText]    = useState('');
  const [sending, setSending] = useState(false);
  const [visible, setVisible] = useState(false);   // fade-in khi cuộn đến
  const submitLock = useRef(false);
  const sectionRef = useRef(null);

  // IntersectionObserver: hiện khi 20% phần này vào viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const handleFocus = () => {
    if (uiPhase === 'idle') setUiPhase('typing');
  };

  const handleChange = (e) => {
    setText(e.target.value);
    if (uiPhase !== 'typing') setUiPhase('typing');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitLock.current || sending) return;
    if (!text.trim()) return;

    submitLock.current = true;
    setSending(true);
    setUiPhase('sending');

    try {
      // Gửi bằng FormData — Formspree chấp nhận mọi form ID, không cần thư viện
      const data = new FormData();
      data.append('message', text.trim());
      data.append('_subject', 'Lời nhắn từ Nấm 💌');

      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      });

      if (res.ok) {
        setText('');
        setUiPhase('success');
      } else {
        // Giữ nội dung để người dùng thử lại
        setUiPhase('error');
      }
    } catch {
      setUiPhase('error');
    } finally {
      setSending(false);
      setTimeout(() => { submitLock.current = false; }, 2000);
    }
  };

  /* ── Pose và bubble theo phase ── */
  const pose =
    uiPhase === 'idle'    ? 'shy'   :
    uiPhase === 'typing'  ? 'idle'  :
    uiPhase === 'sending' ? 'idle'  :
    uiPhase === 'success' ? 'happy' :
    uiPhase === 'error'   ? 'shy'   : 'idle';

  const bubbleText =
    uiPhase === 'success'
      ? 'Cảm ơn Nấm nhé! Tớ sẽ mang lời nhắn này đến cho Minh. 💌'
      : uiPhase === 'error'
      ? 'Hình như có chút trục trặc... Cậu thử lại được không? 🙈'
      : 'Cậu cũng có thể để lại một vài lời cho Minh nếu cậu muốn nhé. Minh sẽ rất vui khi đọc được lời nhắn từ cậu.';

  return (
    <section
      ref={sectionRef}
      className={`epilogue${visible ? ' epilogue--visible' : ''}`}
      aria-label="Gửi lời nhắn cho Minh"
    >
      {/* Đường trang trí phân cách */}
      <div className="epilogue__divider" aria-hidden="true">
        <svg viewBox="0 0 240 10" xmlns="http://www.w3.org/2000/svg">
          <line x1="0"   y1="5" x2="100" y2="5" stroke="rgba(216,184,117,.3)" strokeWidth=".8" />
          <circle cx="120" cy="5" r="3"   fill="none" stroke="rgba(216,184,117,.4)" strokeWidth=".9" />
          <circle cx="120" cy="5" r="1.2" fill="rgba(216,184,117,.4)" />
          <circle cx="108" cy="5" r="1.5" fill="rgba(216,184,117,.25)" />
          <circle cx="132" cy="5" r="1.5" fill="rgba(216,184,117,.25)" />
          <line x1="140" y1="5" x2="240" y2="5" stroke="rgba(216,184,117,.3)" strokeWidth=".8" />
        </svg>
      </div>

      {/* Mascot */}
      <div className="epilogue__boy" aria-hidden="true">
        <BoyCharacter pose={pose} size={150} />
      </div>

      {/* Bong bóng hội thoại */}
      <div className="epilogue__bubble" role="note" aria-live="polite">
        <span className="epilogue__bubble-name">Bản sao nhỏ của Minh</span>
        <p>{bubbleText}</p>
      </div>

      {/* Form gửi lời nhắn */}
      {uiPhase !== 'success' && (
        <form
          className="epilogue__form"
          onSubmit={handleSubmit}
          aria-label="Form gửi lời nhắn"
          noValidate
        >
          <label className="epilogue__form-label" htmlFor="epilogue-msg">
            Một chút lời nhắn dành cho Minh
          </label>

          <textarea
            id="epilogue-msg"
            className="epilogue__textarea"
            value={text}
            onChange={handleChange}
            onFocus={handleFocus}
            placeholder="Nấm muốn nói điều gì với Minh..."
            rows={4}
            maxLength={500}
            disabled={sending}
            aria-required="true"
            aria-label="Nội dung lời nhắn"
          />

          <div className="epilogue__form-footer">
            <span className="epilogue__char-count" aria-live="polite">
              {text.length}/500
            </span>
            <button
              type="submit"
              className="epilogue__send-btn"
              disabled={sending || !text.trim()}
              aria-label={sending ? 'Đang gửi...' : 'Gửi lời nhắn'}
            >
              {sending ? (
                <span className="epilogue__spinner" aria-hidden="true" />
              ) : null}
              {sending ? 'Đang gửi…' : 'Gửi lời nhắn cho Minh ✉'}
            </button>
          </div>

          {uiPhase === 'error' && (
            <p className="epilogue__error" role="alert">
              Gửi chưa thành công. Hãy kiểm tra kết nối và thử lại nhé.
            </p>
          )}
        </form>
      )}

      {/* Thông báo thành công */}
      {uiPhase === 'success' && (
        <div className="epilogue__success" aria-live="polite">
          <p className="epilogue__success-note">
            Một lời nhắn nhỏ, nhưng có thể khiến một ngày trở nên đặc biệt hơn.
          </p>
        </div>
      )}

    </section>
  );
}
