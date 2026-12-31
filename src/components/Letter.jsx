import letterContent from '../data/letter';
import LetterEpilogue from './LetterEpilogue';
import BoyCharacter from './BoyCharacter';
import '../styles/letter-redesign.css';

export default function Letter({ onReread }) {
  const handleReread = () => {
    const el = document.getElementById('letter-paper-top');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (onReread) onReread();
  };

  return (
    <div className="ltr-wrap">
      <div id="letter-paper-top" />

      {/* Ánh sáng nền */}
      <div className="ltr-glow" aria-hidden="true" />

      <article className="ltr-paper" aria-label="Bức thư từ Minh">
        {/* Tiêu đề nhỏ */}
        <div className="ltr-eyebrow">A LETTER FROM MINH</div>

        {/* Đường kẻ trang trí */}
        <div className="ltr-rule" aria-hidden="true" />

        {/* Lời chào — font Caveat/Dancing Script */}
        <p className="ltr-greeting">{letterContent.greeting}</p>

        {/* Dải trang trí mỏng */}
        <div className="ltr-divider" aria-hidden="true" />

        {/* Các đoạn văn */}
        <div className="ltr-body">
          {letterContent.paragraphs.map((para, i) => (
            <p key={i} className="ltr-para">{para}</p>
          ))}
        </div>

        {/* Chữ ký */}
        <footer className="ltr-sig">
          <div className="ltr-sig__rule" aria-hidden="true" />
          <p className="ltr-sig__line1">{letterContent.signature}</p>
          <p className="ltr-sig__name">Minh</p>
        </footer>

        {/* Mascot nhỏ ở cuối */}
        <div className="ltr-mascot" aria-hidden="true">
          <BoyCharacter pose="idle" size={110} />
        </div>
      </article>

      {/* Closing ngoài giấy */}
      <p className="ltr-closing">{letterContent.closing}</p>

      {/* Nút đọc lại */}
      <button className="ltr-reread" onClick={handleReread} aria-label="Đọc lại bức thư từ đầu">
        ↑ Đọc lại bức thư
      </button>

      {/* Epilogue */}
      <LetterEpilogue />
    </div>
  );
}
