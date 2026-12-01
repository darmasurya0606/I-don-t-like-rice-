import React, { useEffect, useState } from 'react';
import {
  X,
  Volume2,
  ThumbsUp,
  ThumbsDown,
  ChevronRight,
  ChevronLeft,
  Lightbulb,
  CheckCircle2,
} from 'lucide-react';
import { FoodItem, PreferenceState } from '../types/learning';
import { FoodIllustration } from './FoodIllustration';
import { speakEnglish, playFeedbackTone } from '../utils/speech';

interface FoodPopupModalProps {
  food: FoodItem | null;
  preference: PreferenceState;
  onSetPreference: (foodId: FoodItem['id'], pref: 'like' | 'dislike') => void;
  onClose: () => void;
  onOpenFullGrammar: (food: FoodItem) => void;
}

type SubjectOption = 'I' | 'You' | 'He' | 'She';

export const FoodPopupModal: React.FC<FoodPopupModalProps> = ({
  food,
  preference,
  onSetPreference,
  onClose,
  onOpenFullGrammar,
}) => {
  const [showDetail, setShowDetail] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<SubjectOption>('I');

  useEffect(() => {
    setShowDetail(false);
    setSelectedSubject('I');
    setSpeakingId(null);
  }, [food?.id]);

  useEffect(() => {
    if (!food) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [food, onClose]);

  if (!food) return null;

  const handleSpeak = (id: string, text: string, rate = 0.88) => {
    speakEnglish(text, {
      rate,
      onStart: () => setSpeakingId(id),
      onEnd: () => setSpeakingId(null),
    });
  };

  const handleChoosePreference = (choice: 'like' | 'dislike') => {
    onSetPreference(food.id, choice);
    playFeedbackTone(choice === 'like' ? 'correct' : 'pop');
    const sentence =
      choice === 'like' ? food.examples.iLike : food.examples.iDontLike;
    handleSpeak(`pref-${choice}`, sentence);
  };

  const isThirdPerson = selectedSubject === 'He' || selectedSubject === 'She';
  const subjectPositive = `${selectedSubject} ${isThirdPerson ? 'likes' : 'like'} ${food.english}.`;
  const subjectNegative = `${selectedSubject} ${isThirdPerson ? "doesn't like" : "don't like"} ${food.english}.`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/55 backdrop-blur-xs animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="food-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white border-2 border-amber-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Banner Header */}
        <div className={`${food.accentBg} border-b border-amber-200/70 px-6 py-5 flex items-center justify-between gap-4`}>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white border border-amber-200 flex items-center justify-center shrink-0 shadow-xs">
              <FoodIllustration id={food.id} className="w-14 h-14 sm:w-16 sm:h-16" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-bold text-orange-700">
                {food.category === 'food' ? 'Kosakata Makanan' : 'Kosakata Minuman'} · Cara baca: /{food.pronunciationHint}/
              </p>
              <h2
                id="food-modal-title"
                className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 capitalize"
              >
                {food.english}
              </h2>
              <p className="text-base sm:text-lg font-bold text-slate-700">
                Artinya: <span className="text-orange-700">{food.indonesian}</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela"
            className="w-11 h-11 rounded-2xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 flex items-center justify-center shrink-0 cursor-pointer transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6">
          {!showDetail ? (
            <>
              {/* 1. Audio Pronunciation Controls */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleSpeak('word-normal', food.english, 0.88)}
                  className={`flex-1 min-w-[200px] inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-2xl font-bold text-base sm:text-lg transition-all cursor-pointer ${
                    speakingId === 'word-normal'
                      ? 'bg-sky-700 text-white scale-[0.99]'
                      : 'bg-sky-600 hover:bg-sky-700 text-white shadow-sm'
                  }`}
                >
                  <Volume2 className="w-6 h-6" />
                  <span>
                    {speakingId === 'word-normal'
                      ? 'Sedang Mengucapkan...'
                      : `Dengarkan "${food.english}"`}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSpeak('word-slow', food.english, 0.58)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200 font-bold text-base transition-colors cursor-pointer"
                >
                  <Volume2 className="w-5 h-5" />
                  <span>Versi Pelan</span>
                </button>
              </div>

              {/* 2. Interactive Practice: I Like 👍 / I Don't Like 👎 */}
              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    Apakah kamu suka {food.indonesian}?
                  </h3>
                  {preference && (
                    <span className="inline-flex items-center gap-1 text-sm font-bold text-emerald-700">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Tersimpan</span>
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-600">
                  Klik salah satu tombol di bawah ini untuk memilih dan mendengarkan kalimatmu!
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => handleChoosePreference('like')}
                    className={`inline-flex items-center justify-center gap-3 px-5 py-4 rounded-2xl font-bold text-lg border-2 transition-all cursor-pointer ${
                      preference === 'like'
                        ? 'bg-emerald-600 text-white border-emerald-700 shadow-sm scale-[1.01]'
                        : 'bg-white hover:bg-emerald-50 text-emerald-800 border-emerald-300'
                    }`}
                  >
                    <span className="text-2xl" aria-hidden="true">😊</span>
                    <ThumbsUp className="w-5 h-5" />
                    <span>I Like 👍</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleChoosePreference('dislike')}
                    className={`inline-flex items-center justify-center gap-3 px-5 py-4 rounded-2xl font-bold text-lg border-2 transition-all cursor-pointer ${
                      preference === 'dislike'
                        ? 'bg-rose-600 text-white border-rose-700 shadow-sm scale-[1.01]'
                        : 'bg-white hover:bg-rose-50 text-rose-800 border-rose-300'
                    }`}
                  >
                    <span className="text-2xl" aria-hidden="true">😖</span>
                    <ThumbsDown className="w-5 h-5" />
                    <span>I Don&apos;t Like 👎</span>
                  </button>
                </div>
              </div>

              {/* 3. Example Sentences */}
              <div className="space-y-3">
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Contoh Kalimat Sederhana
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Like examples */}
                  <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-4 space-y-2.5">
                    <p className="text-sm font-bold text-emerald-800">
                      Menyatakan Suka (Like / Likes)
                    </p>
                    <button
                      type="button"
                      onClick={() => handleSpeak('ex-ilike', food.examples.iLike)}
                      className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white hover:bg-emerald-100/70 border border-emerald-200 text-left cursor-pointer transition-colors"
                    >
                      <span className="font-bold text-slate-900 text-base">
                        {food.examples.iLike}
                      </span>
                      <Volume2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSpeak('ex-helikes', food.examples.heLikes)}
                      className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white hover:bg-emerald-100/70 border border-emerald-200 text-left cursor-pointer transition-colors"
                    >
                      <span className="font-bold text-slate-900 text-base">
                        {food.examples.heLikes}
                      </span>
                      <Volume2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    </button>
                  </div>

                  {/* Don't like examples */}
                  <div className="rounded-2xl bg-rose-50/70 border border-rose-200 p-4 space-y-2.5">
                    <p className="text-sm font-bold text-rose-800">
                      Menyatakan Tidak Suka (Don&apos;t / Doesn&apos;t)
                    </p>
                    <button
                      type="button"
                      onClick={() => handleSpeak('ex-idontlike', food.examples.iDontLike)}
                      className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white hover:bg-rose-100/70 border border-rose-200 text-left cursor-pointer transition-colors"
                    >
                      <span className="font-bold text-slate-900 text-base">
                        {food.examples.iDontLike}
                      </span>
                      <Volume2 className="w-4 h-4 text-rose-700 shrink-0" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSpeak('ex-shedoesnt', food.examples.sheDoesntLike)}
                      className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white hover:bg-rose-100/70 border border-rose-200 text-left cursor-pointer transition-colors"
                    >
                      <span className="font-bold text-slate-900 text-base">
                        {food.examples.sheDoesntLike}
                      </span>
                      <Volume2 className="w-4 h-4 text-rose-700 shrink-0" />
                    </button>
                  </div>
                </div>

                {/* Kid-friendly tip */}
                <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-3">
                  <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
                    <strong className="font-bold">Catatan Pintar:</strong> {food.tipIndonesian}
                  </p>
                </div>
              </div>

              {/* Footer Action Row with "Lihat Detail" */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-base cursor-pointer transition-colors"
                >
                  Tutup
                </button>

                <button
                  type="button"
                  onClick={() => setShowDetail(true)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-base shadow-sm cursor-pointer transition-all"
                >
                  <span>Lihat Detail &amp; Latihan</span>
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </>
          ) : (
            /* Expanded Detail & Interactive Sentence Practice */
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setShowDetail(false)}
                  className="inline-flex items-center gap-1.5 text-sm sm:text-base font-bold text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                  <span>Kembali ke Ringkasan</span>
                </button>
                <span className="text-sm font-bold text-orange-700">
                  Latihan Kalimat Lengkap
                </span>
              </div>

              <div className="rounded-2xl bg-amber-50/70 border border-amber-200 p-5 space-y-4">
                <div>
                  <h3 className="font-display text-xl font-extrabold text-slate-900">
                    Pilih Siapa yang Berbicara
                  </h3>
                  <p className="text-sm sm:text-base text-slate-700 mt-1">
                    Perhatikan bagaimana kata <strong className="font-bold">like</strong> berubah saat kita memilih{' '}
                    <strong className="font-bold">He</strong> atau <strong className="font-bold">She</strong>!
                  </p>
                </div>

                {/* Subject selector */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {(
                    [
                      { id: 'I', desc: 'Saya' },
                      { id: 'You', desc: 'Kamu' },
                      { id: 'He', desc: 'Dia (Lk)' },
                      { id: 'She', desc: 'Dia (Pr)' },
                    ] as const
                  ).map((subj) => (
                    <button
                      key={subj.id}
                      type="button"
                      onClick={() => setSelectedSubject(subj.id)}
                      className={`px-3 py-3 rounded-xl border-2 font-bold text-base transition-all cursor-pointer ${
                        selectedSubject === subj.id
                          ? 'bg-orange-500 text-white border-orange-600 shadow-sm'
                          : 'bg-white text-slate-800 border-amber-200 hover:border-orange-300'
                      }`}
                    >
                      <span>{subj.id}</span>{' '}
                      <span
                        className={`text-xs font-medium ${
                          selectedSubject === subj.id ? 'text-orange-100' : 'text-slate-500'
                        }`}
                      >
                        ({subj.desc})
                      </span>
                    </button>
                  ))}
                </div>

                {/* Live generated sentences for the chosen subject */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="rounded-2xl bg-white border-2 border-emerald-300 p-4 space-y-2">
                    <p className="text-xs font-bold text-emerald-700">
                      KALIMAT SUKA (👍)
                    </p>
                    <p className="font-display text-xl font-extrabold text-slate-900">
                      {subjectPositive}
                    </p>
                    <p className="text-sm text-slate-600">
                      {selectedSubject === 'I'
                        ? 'Saya'
                        : selectedSubject === 'You'
                          ? 'Kamu'
                          : 'Dia'}{' '}
                      suka {food.indonesian}.
                    </p>
                    <button
                      type="button"
                      onClick={() => handleSpeak('detail-pos', subjectPositive)}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm cursor-pointer transition-colors"
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>Dengarkan Kalimat</span>
                    </button>
                  </div>

                  <div className="rounded-2xl bg-white border-2 border-rose-300 p-4 space-y-2">
                    <p className="text-xs font-bold text-rose-700">
                      KALIMAT TIDAK SUKA (👎)
                    </p>
                    <p className="font-display text-xl font-extrabold text-slate-900">
                      {subjectNegative}
                    </p>
                    <p className="text-sm text-slate-600">
                      {selectedSubject === 'I'
                        ? 'Saya'
                        : selectedSubject === 'You'
                          ? 'Kamu'
                          : 'Dia'}{' '}
                      tidak suka {food.indonesian}.
                    </p>
                    <button
                      type="button"
                      onClick={() => handleSpeak('detail-neg', subjectNegative)}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm cursor-pointer transition-colors"
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>Dengarkan Kalimat</span>
                    </button>
                  </div>
                </div>

                {/* Simple rule explanation */}
                <div className="rounded-xl bg-white border border-amber-200 p-3.5 text-sm sm:text-base text-slate-800">
                  {isThirdPerson ? (
                    <span>
                      Karena subjeknya <strong className="font-bold text-orange-700">{selectedSubject}</strong>, gunakan{' '}
                      <strong className="font-bold text-emerald-700">likes</strong> (pakai -s) untuk suka, dan{' '}
                      <strong className="font-bold text-rose-700">doesn&apos;t like</strong> untuk tidak suka.
                    </span>
                  ) : (
                    <span>
                      Karena subjeknya <strong className="font-bold text-orange-700">{selectedSubject}</strong>, gunakan{' '}
                      <strong className="font-bold text-emerald-700">like</strong> (tanpa -s) untuk suka, dan{' '}
                      <strong className="font-bold text-rose-700">don&apos;t like</strong> untuk tidak suka.
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => onOpenFullGrammar(food)}
                  className="px-5 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-base cursor-pointer transition-colors"
                >
                  Buka Papan Latihan Lengkap
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-base cursor-pointer transition-colors"
                >
                  Selesai
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
