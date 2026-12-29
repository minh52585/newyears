import EnvelopeSVG from './EnvelopeSVG';
import Fireworks from './Fireworks';
import '../styles/quiz.css';

export default function QuizResult({ score, total, onOpenLetter }) {
  const pct = Math.round((score / total) * 100);

  return (
    <>
      <Fireworks active={true} />

      <div className="quiz__inner">
        <div className="quiz-result">
          {/* Stars row */}
          <div className="quiz__score-stars" aria-hidden="true">
            {Array.from({ length: total }, (_, i) => (
              <span
                key={i}
                className="quiz__score-star"
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                {i < score ? '⭐' : '☆'}
              </span>
            ))}
          </div>

          <h2 className="quiz-result__title">Kết quả của cậu</h2>

          <div className="quiz-result__score">
            {score}/{total}
          </div>

          <p className="quiz-result__total">
            {pct === 100
              ? 'Xuất sắc! Cậu hiểu tớ rất rõ đấy.'
              : pct >= 60
              ? `Cậu trả lời đúng ${score} trong ${total} câu.`
              : `Cậu trả lời đúng ${score} trong ${total} câu.`}
          </p>

          <p className="quiz-result__message">
            Không sao đâu, chúng mình vẫn còn nhiều điều để khám phá mà.
          </p>

          {/* Unlocked envelope */}
          <div className="quiz-result__envelope-wrap">
            <div className="quiz-result__envelope-glow" aria-hidden="true" />
            <div className="quiz-result__envelope">
              <EnvelopeSVG size={140} flapOpen={false} />
            </div>
          </div>

          <p className="quiz-result__unlock-text">
            Cậu đã mở khóa món quà cuối cùng rồi!
          </p>

          <button className="quiz-result__btn" onClick={onOpenLetter}>
            Mở bức thư
          </button>
        </div>
      </div>
    </>
  );
}
