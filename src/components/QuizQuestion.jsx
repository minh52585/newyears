import '../styles/quiz.css';

/**
 * Renders a single quiz question card + answer buttons.
 */
export default function QuizQuestion({
  question,
  questionIndex,
  totalQuestions,
  selectedIndex,
  onSelect,
  onNext,
}) {
  const answered = selectedIndex !== null;
  const isLast = questionIndex === totalQuestions - 1;

  return (
    <div key={question.id} className="quiz__inner">
      {/* Progress */}
      <div className="quiz__progress-wrap">
        <div className="quiz__progress-label">
          <span>Câu {questionIndex + 1} / {totalQuestions}</span>
          <span style={{ color: 'var(--color-gold-dim)' }}>
            {Array.from({ length: totalQuestions }, (_, i) => (
              <span
                key={i}
                style={{
                  display: 'inline-block',
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  marginLeft: 4,
                  background:
                    i < questionIndex
                      ? 'var(--color-gold)'
                      : i === questionIndex
                      ? 'var(--color-gold-light)'
                      : 'rgba(255,255,255,0.15)',
                  transition: 'background 0.3s',
                }}
              />
            ))}
          </span>
        </div>
        <div className="quiz__progress-bar">
          <div
            className="quiz__progress-fill"
            style={{
              width: `${((questionIndex + (answered ? 1 : 0)) / totalQuestions) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Question card */}
      <div className="quiz__card">
        <div className="quiz__question-num">Câu hỏi {questionIndex + 1}</div>
        <p className="quiz__question-text">{question.question}</p>
      </div>

      {/* Answers */}
      <div className="quiz__answers" role="list">
        {question.answers.map((ans, idx) => {
          let btnClass = 'quiz__answer-btn';
          if (answered) {
            if (idx === question.correctIndex) {
              btnClass += ' quiz__answer-btn--correct';
            } else if (idx === selectedIndex && selectedIndex !== question.correctIndex) {
              btnClass += ' quiz__answer-btn--wrong';
            } else {
              btnClass += ' quiz__answer-btn--dimmed';
            }
          }
          return (
            <button
              key={idx}
              className={btnClass}
              onClick={() => !answered && onSelect(idx)}
              disabled={answered}
              role="listitem"
              aria-pressed={selectedIndex === idx}
            >
              <span style={{ flex: 1 }}>{ans}</span>
            </button>
          );
        })}
      </div>

      {/* Feedback */}
      {answered && (
        <div
          className={`quiz__feedback ${
            selectedIndex === question.correctIndex
              ? 'quiz__feedback--correct'
              : 'quiz__feedback--wrong'
          }`}
        >
          {selectedIndex === question.correctIndex
            ? question.feedbackCorrect
            : question.feedbackWrong}
        </div>
      )}

      {/* Next button */}
      {answered && (
        <button className="quiz__next-btn" onClick={onNext}>
          {isLast ? 'Xem kết quả' : 'Câu tiếp theo →'}
        </button>
      )}
    </div>
  );
}
