import { useState, useEffect } from 'react';
import BoyCharacter from './BoyCharacter';
import '../styles/handover.css';

/**
 * LetterHandover – Cảnh trao thư cuối trang.
 * Hiển thị bên dưới nội dung bức thư sau khi người đọc cuộn xuống.
 *
 * Animation gồm 4 giai đoạn:
 *   phase 0 – ẩn (trước khi mounted)
 *   phase 1 – cậu bé xuất hiện, ôm thư trước ngực (idle)
 *   phase 2 – cậu bé đưa thư ra phía trước (offer), dòng chữ hiện
 *   phase 3 – giữ tư thế, chú thích cuối xuất hiện
 */
export default function LetterHandover() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    // Giai đoạn 1: xuất hiện ngay sau mount
    const t1 = setTimeout(() => setPhase(1), 100);
    // Giai đoạn 2: đưa thư ra
    const t2 = setTimeout(() => setPhase(2), 1400);
    // Giai đoạn 3: giữ tư thế
    const t3 = setTimeout(() => setPhase(3), 2800);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  return (
    <div className={`handover handover--phase-${phase}`} aria-label="Cảnh trao thư">
      {/* Vệt sáng trăng phía sau nhân vật */}
      <div className="handover__moonlight" aria-hidden="true" />

      {/* Nhân vật */}
      <div className="handover__boy">
        <BoyCharacter
          pose={phase >= 2 ? 'offer-letter' : 'idle'}
          size={200}
        />
      </div>

      {/* Dòng chữ giai đoạn 2+ */}
      <div className={`handover__caption ${phase >= 2 ? 'handover__caption--visible' : ''}`}>
        <p className="handover__caption-text">
          Tớ gửi cậu tất cả những gì tớ muốn nói.
        </p>
      </div>

      {/* Dòng chú thích cuối – giai đoạn 3 */}
      <div className={`handover__note ${phase >= 3 ? 'handover__note--visible' : ''}`}>
        <span className="handover__note-star" aria-hidden="true">✦</span>
        <p className="handover__note-text">Một năm mới thật ấm áp nhé, cậu.</p>
        <span className="handover__note-star" aria-hidden="true">✦</span>
      </div>
    </div>
  );
}
