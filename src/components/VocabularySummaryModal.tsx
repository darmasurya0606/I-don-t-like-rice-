import React, { useEffect } from 'react';
import { X, Volume2, ArrowRight, BookOpen } from 'lucide-react';
import { FoodItem } from '../types/learning';
import { FoodIllustration } from './FoodIllustration';
import { speakEnglish } from '../utils/speech';

interface VocabularySummaryModalProps {
  isOpen: boolean;
  foods: FoodItem[];
  onClose: () => void;
  onGoToGrammarPractice: () => void;
  onSelectFoodFromList: (food: FoodItem) => void;
}

export const VocabularySummaryModal: React.FC<VocabularySummaryModalProps> = ({
  isOpen,
  foods,
  onClose,
  onGoToGrammarPractice,
  onSelectFoodFromList,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="vocab-summary-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] flex flex-col rounded-3xl bg-white border-2 border-amber-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-100 to-orange-100 border-b border-amber-200 px-6 py-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-orange-500 text-white flex items-center justify-center shrink-0">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h2
                id="vocab-summary-title"
                className="font-display text-2xl font-extrabold text-slate-900"
              >
                Ringkasan Kosakata (12 Kata)
              </h2>
              <p className="text-sm sm:text-base text-slate-700">
                Klik tombol suara untuk mendengarkan cara membaca setiap kata.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup ringkasan kosakata"
            className="w-11 h-11 rounded-2xl bg-white hover:bg-slate-100 text-slate-700 border border-amber-200 flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Vocabulary Grid */}
        <div className="p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {foods.map((food) => (
            <div
              key={food.id}
              className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-orange-300 transition-colors"
            >
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onSelectFoodFromList(food);
                }}
                className="flex items-center gap-3 text-left flex-1 min-w-0 cursor-pointer"
              >
                <div className={`w-12 h-12 rounded-xl ${food.accentBg} border ${food.accentBorder} flex items-center justify-center shrink-0`}>
                  <FoodIllustration id={food.id} className="w-10 h-10" />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-lg font-extrabold text-slate-900 capitalize truncate">
                    {food.english}
                  </p>
                  <p className="text-sm text-slate-600 truncate">
                    {food.indonesian} · <span className="text-slate-500">/{food.pronunciationHint}/</span>
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => speakEnglish(food.english)}
                aria-label={`Dengarkan ${food.english}`}
                className="w-11 h-11 rounded-xl bg-sky-100 hover:bg-sky-600 text-sky-800 hover:text-white flex items-center justify-center shrink-0 cursor-pointer transition-colors"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>

        {/* Footer CTA to detailed sentence practice */}
        <div className="px-6 py-4 bg-amber-50/70 border-t border-amber-200 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-medium text-slate-700">
            Sudah hafal semua kata? Ayo berlatih menyusun kalimat lengkap!
          </p>
          <button
            type="button"
            onClick={() => {
              onClose();
              onGoToGrammarPractice();
            }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-base shadow-sm cursor-pointer transition-all whitespace-nowrap"
          >
            <span>Latihan Kalimat Detail</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
