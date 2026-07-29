import React, { useState } from 'react';
import { QuizQuestion, Mascot } from '../types';
import confetti from 'canvas-confetti';
import { Trophy, CheckCircle2, XCircle, RotateCcw, X, Sparkles, Zap } from 'lucide-react';

interface QuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  quizzes: QuizQuestion[];
  mascot: Mascot;
}

export const QuizModal: React.FC<QuizModalProps> = ({
  isOpen,
  onClose,
  quizzes,
  mascot,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  if (!isOpen || !quizzes || quizzes.length === 0) return null;

  const currentQuiz = quizzes[currentIndex];

  const handleSelectOption = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);

    if (index === currentQuiz.correctAnswerIndex) {
      setScore((prev) => prev + 1);
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
      });
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex < quizzes.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
      confetti({
        particleCount: 120,
        spread: 100,
        origin: { y: 0.5 },
      });
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setIsFinished(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 relative animate-in fade-in zoom-in duration-200">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!isFinished ? (
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-500 fill-amber-500" />
                <span className="font-extrabold text-slate-900 text-sm sm:text-base">
                  초4 맞춤 지식 퀴즈 ({currentIndex + 1} / {quizzes.length})
                </span>
              </div>

              <div className="flex items-center gap-2">
                <img
                  src={mascot.avatarUrl}
                  alt={mascot.name}
                  className="w-7 h-7 rounded-full object-cover ring-2 ring-amber-400"
                  referrerPolicy="no-referrer"
                />
                <span className="text-xs font-bold text-slate-600">{mascot.name}</span>
              </div>
            </div>

            {/* Question Card */}
            <div>
              <h3 className="text-lg sm:text-xl font-black text-slate-900 leading-snug mb-4">
                Q{currentIndex + 1}. {currentQuiz.question}
              </h3>

              {/* Options */}
              <div className="space-y-2.5">
                {currentQuiz.options.map((opt, idx) => {
                  let btnStyle =
                    'bg-slate-50 border-slate-200 text-slate-800 hover:bg-amber-50 hover:border-amber-300';

                  if (isAnswered) {
                    if (idx === currentQuiz.correctAnswerIndex) {
                      btnStyle = 'bg-emerald-100 border-emerald-500 text-emerald-950 font-black';
                    } else if (idx === selectedOption) {
                      btnStyle = 'bg-rose-100 border-rose-500 text-rose-950 font-bold';
                    } else {
                      btnStyle = 'bg-slate-50 border-slate-200 text-slate-400 opacity-60';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(idx)}
                      disabled={isAnswered}
                      className={`w-full text-left p-4 rounded-2xl border-2 font-extrabold text-sm transition-all flex items-center justify-between ${btnStyle}`}
                    >
                      <span>{opt}</span>
                      {isAnswered && idx === currentQuiz.correctAnswerIndex && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                      )}
                      {isAnswered && idx === selectedOption && idx !== currentQuiz.correctAnswerIndex && (
                        <XCircle className="w-5 h-5 text-rose-600 flex-shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Explanation box after answer */}
            {isAnswered && (
              <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 space-y-1 animate-in fade-in">
                <div className="font-bold text-amber-900 text-xs flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-600" />
                  <span>{mascot.name}의 친절해설:</span>
                </div>
                <p className="text-xs sm:text-sm text-amber-950 font-medium">
                  {currentQuiz.explanation}
                </p>

                <div className="pt-2 text-right">
                  <button
                    onClick={handleNextQuestion}
                    className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs shadow-md transition-all"
                  >
                    {currentIndex < quizzes.length - 1 ? '다음 문제 풀기 →' : '결과 확인하기 🎉'}
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Result Summary Screen */
          <div className="text-center py-6 space-y-5">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-amber-100 flex items-center justify-center text-amber-600 shadow-inner">
              <Trophy className="w-10 h-10 animate-bounce" />
            </div>

            <div>
              <span className="bg-amber-100 text-amber-800 font-extrabold text-xs px-3 py-1 rounded-full">
                탐험 퀴즈 완료!
              </span>
              <h3 className="text-2xl font-black text-slate-900 mt-2">
                총 {quizzes.length}문제 중 {score}개 정답!
              </h3>
              <p className="text-sm text-slate-600 mt-1 font-medium">
                {score === quizzes.length
                  ? '우와! 100점 만점! 너 진짜 완벽한 4학년 지식 왕이야!'
                  : '잘했어! 한 번 더 읽어보고 다시 도전해보자!'}
              </p>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex items-center gap-3 text-left">
              <img
                src={mascot.avatarUrl}
                alt={mascot.name}
                className="w-12 h-12 rounded-full object-cover ring-2 ring-amber-400"
                referrerPolicy="no-referrer"
              />
              <div className="text-xs text-slate-700 font-medium">
                <span className="font-bold text-slate-900">{mascot.name}:</span> "{mascot.catchphrase}"
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={handleRestart}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>다시 풀기</span>
              </button>

              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-xs shadow-md transition-all"
              >
                닫기
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
