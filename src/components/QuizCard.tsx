import React, { useEffect, useState } from 'react';
import { CheckCircle2, HelpCircle, RotateCcw, XCircle, Award } from 'lucide-react';
import { QuizQuestion } from '../data/types';

interface QuizCardProps {
  moduleId: string;
  questions: QuizQuestion[];
  savedScore?: number;
  onCompleteQuiz: (score: number, total: number) => void;
}

export const QuizCard: React.FC<QuizCardProps> = ({
  moduleId,
  questions,
  savedScore,
  onCompleteQuiz,
}) => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSelectedAnswers({});
    setSubmitted(false);
  }, [moduleId]);

  const answeredCount = Object.keys(selectedAnswers).length;
  const allAnswered = answeredCount === questions.length;

  const currentScore = questions.reduce((acc, q) => {
    return acc + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  const handleSelect = (qId: string, optionIdx: number) => {
    if (submitted) return;
    setSelectedAnswers((prev) => ({ ...prev, [qId]: optionIdx }));
  };

  const handleSubmit = () => {
    if (!allAnswered) return;
    setSubmitted(true);
    onCompleteQuiz(currentScore, questions.length);
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setSubmitted(false);
  };

  return (
    <section className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-6 shadow-[var(--shadow-card)]">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[var(--accent-teal)] font-semibold">
            <HelpCircle className="w-3.5 h-3.5" />
            KNOWLEDGE CHECK · แบบทดสอบท้ายบท
          </div>
          <h3 className="text-xl font-bold text-[var(--text-primary)]">
            ทดสอบความเข้าใจ ({questions.length} ข้อ)
          </h3>
        </div>

        {savedScore !== undefined && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[var(--accent-teal-soft)] text-[var(--accent-teal)]">
            <Award className="w-3.5 h-3.5" />
            คะแนนสูงสุดที่ทำได้: {savedScore}/{questions.length}
          </span>
        )}
      </div>

      <div className="space-y-6">
        {questions.map((q, qIdx) => {
          const picked = selectedAnswers[q.id];
          const isCorrect = picked === q.correctIndex;

          return (
            <div key={q.id} className="space-y-3">
              <div className="font-semibold text-sm sm:text-base text-[var(--text-primary)]">
                <span className="font-mono text-[var(--accent-primary)] mr-2">Q{qIdx + 1}.</span>
                {q.question}
              </div>

              <div className="grid grid-cols-1 gap-2">
                {q.options.map((opt, optIdx) => {
                  const isPicked = picked === optIdx;
                  const isRightOption = optIdx === q.correctIndex;

                  let styleClass =
                    'bg-[var(--bg-canvas)] border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--text-primary)]';

                  if (!submitted && isPicked) {
                    styleClass =
                      'bg-[var(--accent-primary-soft)] border-[var(--accent-primary)] text-[var(--text-primary)] font-medium';
                  } else if (submitted) {
                    if (isRightOption) {
                      styleClass =
                        'bg-[var(--accent-teal-soft)] border-[var(--accent-teal)] text-[var(--text-primary)] font-medium';
                    } else if (isPicked && !isRightOption) {
                      styleClass =
                        'bg-[var(--accent-primary-soft)] border-[var(--accent-primary)] text-[var(--text-primary)]';
                    } else {
                      styleClass =
                        'bg-[var(--bg-canvas)] border-[var(--border-subtle)] opacity-60 text-[var(--text-secondary)]';
                    }
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleSelect(q.id, optIdx)}
                      disabled={submitted}
                      className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition flex items-start justify-between gap-3 cursor-pointer disabled:cursor-default ${styleClass}`}
                    >
                      <span className="flex items-start gap-2.5">
                        <span className="font-mono text-xs mt-0.5 text-[var(--text-muted)]">
                          {String.fromCharCode(65 + optIdx)}.
                        </span>
                        <span>{opt}</span>
                      </span>
                      {submitted && isRightOption && (
                        <CheckCircle2 className="w-4 h-4 text-[var(--accent-teal)] shrink-0 mt-0.5" />
                      )}
                      {submitted && isPicked && !isRightOption && (
                        <XCircle className="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div
                  className={`p-3.5 rounded-xl text-xs sm:text-sm leading-relaxed border animate-enter ${
                    isCorrect
                      ? 'bg-[var(--accent-teal-soft)] border-[var(--accent-teal)]/30 text-[var(--text-primary)]'
                      : 'bg-[var(--accent-amber-soft)] border-[var(--accent-amber)]/30 text-[var(--text-primary)]'
                  }`}
                >
                  <span className="font-bold mr-1.5">
                    {isCorrect ? 'ถูกต้อง!' : 'เฉลยและคำอธิบาย:'}
                  </span>
                  {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
        {!submitted ? (
          <>
            <span className="text-xs text-[var(--text-muted)]">
              ตอบแล้ว {answeredCount} จาก {questions.length} ข้อ (เมื่อส่งคำตอบครบ ระบบจะบันทึกว่าเรียนจบบทนี้โดยอัตโนมัติ)
            </span>
            <button
              type="button"
              disabled={!allAnswered}
              onClick={handleSubmit}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-[var(--accent-primary)] text-white hover:bg-[var(--accent-primary-hover)] disabled:opacity-40 transition cursor-pointer disabled:cursor-not-allowed"
            >
              ตรวจคำตอบและบันทึกความคืบหน้า
            </button>
          </>
        ) : (
          <>
            <div className="text-sm font-bold text-[var(--text-primary)]">
              คุณทำได้{' '}
              <span className="text-[var(--accent-teal)] font-mono text-base">
                {currentScore}/{questions.length}
              </span>{' '}
              คะแนน — บันทึกสถานะเรียนจบบทนี้เรียบร้อยแล้ว!
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              ลองทำแบบทดสอบอีกครั้ง
            </button>
          </>
        )}
      </div>
    </section>
  );
};
