import React, { useMemo, useState } from 'react';
import { Volume2, ThumbsUp, ThumbsDown, Sparkles, ArrowRight } from 'lucide-react';
import { FoodItem, PreferenceState } from '../types/learning';
import { FoodIllustration } from './FoodIllustration';
import { speakEnglish, playFeedbackTone } from '../utils/speech';

interface CanteenExplorerProps {
  foods: FoodItem[];
  preferences: Record<string, PreferenceState>;
  onSelectFood: (food: FoodItem) => void;
  onGoToQuiz: () => void;
  onGoToGrammar: () => void;
}

type CategoryFilter = 'all' | 'food' | 'drink';

export const CanteenExplorer: React.FC<CanteenExplorerProps> = ({
  foods,
  preferences,
  onSelectFood,
  onGoToQuiz,
  onGoToGrammar,
}) => {
  const [filter, setFilter] = useState<CategoryFilter>('all');

  const filteredFoods = useMemo(() => {
    if (filter === 'all') return foods;
    return foods.filter((item) => item.category === filter);
  }, [foods, filter]);

  const likedItems = useMemo(
    () => foods.filter((item) => preferences[item.id] === 'like'),
    [foods, preferences]
  );

  const dislikedItems = useMemo(
    () => foods.filter((item) => preferences[item.id] === 'dislike'),
    [foods, preferences]
  );

  const handleQuickSpeak = (e: React.MouseEvent, text: string) => {
    e.stopPropagation();
    speakEnglish(text);
  };

  const handleCardClick = (food: FoodItem) => {
    playFeedbackTone('pop');
    onSelectFood(food);
  };

  const handleSpeakSummarySentence = () => {
    if (likedItems.length === 0 && dislikedItems.length === 0) return;
    const parts: string[] = [];
    if (likedItems.length > 0) {
      parts.push(`I like ${likedItems[0].english}`);
    }
    if (dislikedItems.length > 0) {
      parts.push(`I don't like ${dislikedItems[0].english}`);
    }
    speakEnglish(parts.join(', and ') + '.');
  };

  return (
    <div className="space-y-8">
      {/* Cheerful Lesson Hero Banner */}
      <section className="rounded-3xl bg-gradient-to-br from-amber-100/90 via-orange-50 to-sky-100/80 border border-amber-200/90 p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-bold text-orange-700 tracking-wide">
              Bahasa Inggris Kelas 3 SD · Unit: Food and Drink
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight text-balance">
              I Don&apos;t Like Rice
            </h1>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              Selamat datang di <strong className="font-bold text-slate-900">Meja Makan Virtual</strong>!
              Klik gambar makanan atau minuman di bawah ini untuk mendengarkan pengucapannya dan berlatih bilang{' '}
              <span className="font-bold text-emerald-700">I like...</span> atau{' '}
              <span className="font-bold text-rose-700">I don&apos;t like...</span>
            </p>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onGoToGrammar}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-white hover:bg-amber-50 text-slate-900 border-2 border-amber-300 font-bold text-base shadow-sm transition-all cursor-pointer whitespace-nowrap"
            >
              <span>Belajar Pola Kalimat</span>
            </button>
            <button
              type="button"
              onClick={onGoToQuiz}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-base shadow-sm transition-all cursor-pointer whitespace-nowrap"
            >
              <span>Mulai Kuis 5 Soal</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* My Preferences Summary Strip (when student has marked at least 1 food) */}
      {(likedItems.length > 0 || dislikedItems.length > 0) && (
        <section
          aria-label="Pilihan Suka dan Tidak Suka"
          className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Catatan Selera Makanmu</span>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-base">
              <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                <ThumbsUp className="w-4 h-4" />
                I like ({likedItems.length}):{' '}
                <span className="text-slate-700 font-medium">
                  {likedItems.length > 0
                    ? likedItems.map((i) => i.english).join(', ')
                    : 'belum ada'}
                </span>
              </span>
              <span className="text-slate-300" aria-hidden="true">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-rose-700">
                <ThumbsDown className="w-4 h-4" />
                I don&apos;t like ({dislikedItems.length}):{' '}
                <span className="text-slate-700 font-medium">
                  {dislikedItems.length > 0
                    ? dislikedItems.map((i) => i.english).join(', ')
                    : 'belum ada'}
                </span>
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSpeakSummarySentence}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200 font-bold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Volume2 className="w-4 h-4" />
            <span>Ucapkan Kalimatku</span>
          </button>
        </section>
      )}

      {/* Interactive Virtual Dining Table / Canteen Stage */}
      <section className="rounded-3xl canteen-table-surface border-2 border-amber-200 shadow-sm overflow-hidden">
        {/* Tablecloth decorative top border */}
        <div className="h-4 gingham-trim border-b border-amber-200/70" aria-hidden="true" />

        <div className="p-5 sm:p-8 space-y-6">
          {/* Table Header & Interactive Filter Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                Meja Makan Kantin
              </h2>
              <p className="text-base text-slate-600 mt-1">
                Pilih makanan atau minuman untuk melihat arti, suara, dan latihan kalimat.
              </p>
            </div>

            {/* Segmented Filter Control */}
            <div
              role="group"
              aria-label="Filter Makanan dan Minuman"
              className="inline-flex items-center gap-1 p-1.5 bg-white rounded-2xl border border-amber-200 self-start sm:self-auto"
            >
              <button
                type="button"
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-xl text-sm sm:text-base font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  filter === 'all'
                    ? 'bg-orange-500 text-white shadow-sm'
                    : 'text-slate-700 hover:bg-amber-50'
                }`}
              >
                Semua ({foods.length})
              </button>
              <button
                type="button"
                onClick={() => setFilter('food')}
                className={`px-4 py-2 rounded-xl text-sm sm:text-base font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  filter === 'food'
                    ? 'bg-orange-500 text-white shadow-sm'
                    : 'text-slate-700 hover:bg-amber-50'
                }`}
              >
                Makanan (9)
              </button>
              <button
                type="button"
                onClick={() => setFilter('drink')}
                className={`px-4 py-2 rounded-xl text-sm sm:text-base font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  filter === 'drink'
                    ? 'bg-orange-500 text-white shadow-sm'
                    : 'text-slate-700 hover:bg-amber-50'
                }`}
              >
                Minuman (3)
              </button>
            </div>
          </div>

          {/* Grid of Interactive Food & Drink Plates */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {filteredFoods.map((food) => {
              const pref = preferences[food.id] ?? null;

              return (
                <div
                  key={food.id}
                  onClick={() => handleCardClick(food)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleCardClick(food);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`${food.english}, artinya ${food.indonesian}. Klik untuk membuka info dan latihan.`}
                  className={`group relative rounded-3xl bg-white p-4 sm:p-5 border-2 transition-all duration-200 cursor-pointer flex flex-col items-center text-center shadow-sm hover:shadow-md hover:-translate-y-1 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-400 ${
                    pref === 'like'
                      ? 'border-emerald-400 ring-2 ring-emerald-100'
                      : pref === 'dislike'
                        ? 'border-rose-400 ring-2 ring-rose-100'
                        : 'border-amber-200/90 hover:border-orange-400'
                  }`}
                >
                  {/* Top quick audio button */}
                  <div className="w-full flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-slate-500">
                      {food.category === 'food' ? 'Makanan' : 'Minuman'}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => handleQuickSpeak(e, food.english)}
                      aria-label={`Dengarkan kata ${food.english}`}
                      title={`Dengarkan "${food.english}"`}
                      className="w-10 h-10 rounded-full bg-sky-50 hover:bg-sky-500 text-sky-700 hover:text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                    >
                      <Volume2 className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Plate / Coaster visual container */}
                  <div
                    className={`w-28 h-28 sm:w-32 sm:h-32 rounded-full ${food.accentBg} border-2 ${food.accentBorder} flex items-center justify-center mb-3 transition-transform duration-200 group-hover:scale-108`}
                  >
                    <FoodIllustration
                      id={food.id}
                      className="w-22 h-22 sm:w-24 sm:h-24 drop-shadow-sm"
                    />
                  </div>

                  {/* English Title & Indonesian Meaning */}
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 capitalize leading-snug">
                    {food.english}
                  </h3>
                  <p className="text-sm sm:text-base font-medium text-slate-600 mt-0.5">
                    {food.indonesian}
                  </p>

                  {/* Explicit Preference State Indicator (dual-coded icon + text) */}
                  {pref && (
                    <div
                      className={`mt-3 inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold px-3 py-1 rounded-xl ${
                        pref === 'like'
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : 'bg-rose-50 text-rose-800 border border-rose-200'
                      }`}
                    >
                      {pref === 'like' ? (
                        <>
                          <ThumbsUp className="w-3.5 h-3.5" />
                          <span>I Like</span>
                        </>
                      ) : (
                        <>
                          <ThumbsDown className="w-3.5 h-3.5" />
                          <span>I Don&apos;t Like</span>
                        </>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
