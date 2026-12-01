import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Trophy,
  Star,
  Volume2,
} from 'lucide-react';
import { QuizQuestion } from '../types/learning';
import { FoodIllustration } from './FoodIllustration';
import { playFeedbackTone, speakEnglish } from '../utils/speech';

interface QuizViewProps {
  questions: QuizQuestion[];
  onBackToCanteen: () => void;
}

export const QuizView: React.FC<QuizViewProps> = ({
  questions,
  onBackToCanteen,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [scoreCount, setScoreCount] = useState(0);
  const [feedbackModal, setFeedbackModal] = useState<{
    open: boolean;
    isCorrect: boolean;
  }>({ open: false, isCorrect: false });
  const [quizFinished, setQuizFinished] = useState(false);

  const currentQuestion = questions[currentIndex];
  const optionLabels = ['A', 'B', 'C', 'D'];

  const handleCheckAnswer = () => {
    if (selectedOption === null) return;
    const isCorrect = selectedOption === currentQuestion.correctIndex;
    if (isCorrect) {
      setScoreCount((prev) => prev + 1);
      playFeedbackTone('correct');
    } else {
      playFeedbackTone('wrong');
    }
    setFeedbackModal({ open: true, isCorrect });
  };

  const handleNextStep = () => {
    setFeedbackModal({ open: false, isCorrect: false });
    setSelectedOption(null);

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScoreCount(0);
    setFeedbackModal({ open: false, isCorrect: false });
    setQuizFinished(false);
  };

  const finalScore = Math.round((scoreCount / questions.length) * 100);

  const getMotivationMessage = (score: number) => {
    if (score === 100) {
      return {
        title: 'Luar Biasa! Nilai Sempurna!',
        message:
          'Hebat sekali! Kamu sudah menguasai semua kosakata makanan, minuman, serta penggunaan like dan don\'t like dengan sangat baik. Terus semangat belajar Bahasa Inggris ya!',
      };
    }
    if (score >= 80) {
      return {
        title: 'Keren Sekali! Kamu Pintar!',
        message:
          'Hasilmu sangat bagus! Kamu hampir menjawab semua soal dengan benar. Tetap rajin berlatih mengucapkan kalimat Bahasa Inggris di rumah ya!',
      };
    }
    if (score >= 60) {
      return {
        title: 'Bagus! Terus Berlatih Ya!',
        message:
          'Kamu sudah berani mencoba dengan baik! Yuk kunjungi lagi Meja Makan dan Pola Kalimat untuk berlatih agar nilaimu bisa menjadi 100!',
      };
    }
    return {
      title: 'Tetap Semangat Belajar!',
      message:
        'Tidak apa-apa, belajar itu butuh latihan! Ayo buka lagi Meja Makan Virtual, dengarkan suara kata-katanya, lalu coba kuis ini lagi. Kamu pasti bisa!',
    };
  };

  if (quizFinished) {
    const motivation = getMotivationMessage(finalScore);
    const starCount =
      finalScore === 100 ? 5 : finalScore >= 80 ? 4 : finalScore >= 60 ? 3 : 2;

    return (
      <section className="max-w-2xl mx-auto rounded-3xl bg-white border-2 border-amber-200 p-6 sm:p-10 shadow-sm text-center space-y-6">
        <div className="w-24 h-24 rounded-full bg-amber-100 border-4 border-amber-300 text-amber-600 flex items-center justify-center mx-auto">
          <Trophy className="w-12 h-12" />
        </div>

        <div className="space-y-2">
          <p className="text-sm font-bold text-orange-700">
            Hasil Kuis Bahasa Inggris
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
            {motivation.title}
          </h1>
        </div>

        {/* Score Box */}
        <div className="rounded-3xl bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200 p-6 space-y-3">
          <p className="text-base font-bold text-slate-600">Skor Akhir Kamu</p>
          <p className="font-display text-6xl font-extrabold text-orange-600 tabular-nums">
            {finalScore}
          </p>
          <p className="text-base font-bold text-slate-800 tabular-nums">
            {scoreCount} dari {questions.length} soal dijawab benar
          </p>
          <div className="flex items-center justify-center gap-1.5 pt-1" aria-label={`${starCount} dari 5 bintang`}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-7 h-7 ${
                  i < starCount
                    ? 'text-amber-400 fill-amber-400'
                    : 'text-slate-300'
                }`}
              />
            ))}
          </div>
        </div>

        <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
          {motivation.message}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleRestart}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-lg shadow-sm cursor-pointer transition-all"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Ulangi Kuis</span>
          </button>
          <button
            type="button"
            onClick={onBackToCanteen}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-lg cursor-pointer transition-colors"
          >
            <span>Kembali ke Meja Makan</span>
          </button>
        </div>
      </section>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Progress Bar & Title */}
      <div className="rounded-3xl bg-white border border-amber-200 p-5 sm:p-6 shadow-sm space-y-3">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-orange-700">
              {currentQuestion.categoryLabel}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              Kuis Seru: I Don&apos;t Like Rice
            </h1>
          </div>
          <div className="text-right shrink-0">
            <p className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 tabular-nums">
              Soal {currentIndex + 1} / {questions.length}
            </p>
            <p className="text-sm font-semibold text-emerald-700 tabular-nums">
              Benar: {scoreCount}
            </p>
          </div>
        </div>

        {/* Progress track */}
        <div className="w-full h-3.5 rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full rounded-full bg-orange-500 transition-all duration-300"
            style={{
              width: `${((currentIndex + 1) / questions.length) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Question Card */}
      <section className="rounded-3xl bg-white border-2 border-amber-200 p-6 sm:p-8 shadow-sm space-y-6">
        {/* Visual Emoji + Illustration Stage */}
        <div className="rounded-2xl bg-amber-50/70 border border-amber-200 p-5 flex flex-col sm:flex-row items-center gap-5">
          <div className="flex items-center gap-3 shrink-0">
            {currentQuestion.foodId && (
              <div className="w-20 h-20 rounded-2xl bg-white border border-amber-200 flex items-center justify-center shadow-xs">
                <FoodIllustration id={currentQuestion.foodId} className="w-16 h-16" />
              </div>
            )}
            <div
              className="text-4xl sm:text-5xl bg-white px-4 py-3 rounded-2xl border border-amber-200 shadow-xs"
              aria-hidden="true"
            >
              {currentQuestion.emojiScene}
            </div>
          </div>

          <div className="space-y-1.5 text-center sm:text-left flex-1">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
                {currentQuestion.questionText}
              </h2>
              <button
                type="button"
                onClick={() =>
                  speakEnglish(
                    currentQuestion.questionText.replace('...', 'blank')
                  )
                }
                aria-label="Dengarkan soal"
                className="w-9 h-9 rounded-xl bg-sky-100 hover:bg-sky-600 text-sky-800 hover:text-white inline-flex items-center justify-center cursor-pointer transition-colors"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
            <p className="text-base text-slate-700">
              {currentQuestion.helperText}
            </p>
          </div>
        </div>

        {/* 4 Answer Choices */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {currentQuestion.options.map((option, idx) => {
            const isSelected = selectedOption === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setSelectedOption(idx);
                  playFeedbackTone('pop');
                }}
                className={`p-4 sm:p-5 rounded-2xl border-2 text-left flex items-center gap-4 transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-sky-50 border-sky-600 ring-2 ring-sky-200 shadow-sm'
                    : 'bg-slate-50 hover:bg-amber-50 border-slate-200 hover:border-amber-300'
                }`}
              >
                <span
                  className={`w-11 h-11 rounded-xl font-display text-xl font-extrabold flex items-center justify-center shrink-0 transition-colors ${
                    isSelected
                      ? 'bg-sky-600 text-white'
                      : 'bg-white text-slate-700 border border-slate-300'
                  }`}
                >
                  {optionLabels[idx]}
                </span>
                <span className="font-display text-xl font-bold text-slate-900">
                  {option}
                </span>
              </button>
            );
          })}
        </div>

        {/* Check Answer CTA */}
        <div className="pt-2 flex items-center justify-between gap-4">
          <p className="text-sm font-medium text-slate-500">
            {selectedOption === null
              ? 'Pilih salah satu jawaban (A, B, C, atau D) terlebih dahulu.'
              : `Kamu memilih pilihan ${optionLabels[selectedOption]}.`}
          </p>
          <button
            type="button"
            disabled={selectedOption === null}
            onClick={handleCheckAnswer}
            className={`px-7 py-4 rounded-2xl font-bold text-lg transition-all whitespace-nowrap shrink-0 ${
              selectedOption === null
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                : 'bg-orange-500 hover:bg-orange-600 text-white shadow-sm cursor-pointer active:scale-[0.98]'
            }`}
          >
            Cek Jawaban
          </button>
        </div>
      </section>

      {/* Feedback Modal Popup ("Selamat Ya" / "Anda SALAH") */}
      {feedbackModal.open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/55 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quiz-feedback-title"
        >
          <div className="w-full max-w-md rounded-3xl bg-white border-2 border-slate-200 p-7 text-center shadow-2xl space-y-5">
            {feedbackModal.isCorrect ? (
              <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-12 h-12" />
              </div>
            ) : (
              <div className="w-20 h-20 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
                <XCircle className="w-12 h-12" />
              </div>
            )}

            <div className="space-y-2">
              <h3
                id="quiz-feedback-title"
                className={`font-display text-3xl sm:text-4xl font-extrabold ${
                  feedbackModal.isCorrect ? 'text-emerald-700' : 'text-rose-700'
                }`}
              >
                {feedbackModal.isCorrect ? 'Selamat Ya' : 'Anda SALAH'}
              </h3>
              <p className="text-base font-bold text-slate-800">
                {feedbackModal.isCorrect
                  ? 'Jawabanmu tepat sekali!'
                  : `Jawaban yang benar adalah: "${currentQuestion.options[currentQuestion.correctIndex]}"`}
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 text-sm sm:text-base text-slate-700 leading-relaxed">
              {currentQuestion.explanationIndonesian}
            </div>

            <button
              type="button"
              onClick={handleNextStep}
              className={`w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl font-bold text-lg text-white shadow-sm cursor-pointer transition-all ${
                feedbackModal.isCorrect
                  ? 'bg-emerald-600 hover:bg-emerald-700'
                  : 'bg-orange-500 hover:bg-orange-600'
              }`}
            >
              <span>
                {currentIndex + 1 < questions.length
                  ? 'Soal Berikutnya'
                  : 'Lihat Skor Akhir'}
              </span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
