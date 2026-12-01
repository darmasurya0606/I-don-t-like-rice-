import React, { useState } from 'react';
import { Volume2, ThumbsUp, ThumbsDown, ArrowRight, Check } from 'lucide-react';
import { FoodItem } from '../types/learning';
import { FoodIllustration } from './FoodIllustration';
import { speakEnglish, playFeedbackTone } from '../utils/speech';

interface GrammarPracticeViewProps {
  foods: FoodItem[];
  initialFood?: FoodItem | null;
  onGoToQuiz: () => void;
  onBackToCanteen: () => void;
}

type BuilderSubject = 'I' | 'You' | 'He' | 'She';

export const GrammarPracticeView: React.FC<GrammarPracticeViewProps> = ({
  foods,
  initialFood,
  onGoToQuiz,
  onBackToCanteen,
}) => {
  const [subject, setSubject] = useState<BuilderSubject>('I');
  const [likesIt, setLikesIt] = useState<boolean>(false);
  const [selectedFood, setSelectedFood] = useState<FoodItem>(
    initialFood ?? foods[0]
  );

  const isThirdPerson = subject === 'He' || subject === 'She';
  const verbPhrase = likesIt
    ? isThirdPerson
      ? 'likes'
      : 'like'
    : isThirdPerson
      ? "doesn't like"
      : "don't like";

  const builtSentence = `${subject} ${verbPhrase} ${selectedFood.english}.`;

  const subjectIndo =
    subject === 'I'
      ? 'Saya'
      : subject === 'You'
        ? 'Kamu'
        : subject === 'He'
          ? 'Dia (laki-laki)'
          : 'Dia (perempuan)';

  const builtIndo = `${subjectIndo} ${likesIt ? 'suka' : 'tidak suka'} ${selectedFood.indonesian}.`;

  const handleSpeakBuilt = () => {
    speakEnglish(builtSentence);
  };

  const handleSelectFood = (food: FoodItem) => {
    setSelectedFood(food);
    playFeedbackTone('pop');
    const nextSentence = `${subject} ${verbPhrase} ${food.english}.`;
    speakEnglish(nextSentence);
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <section className="rounded-3xl bg-gradient-to-br from-sky-100/90 via-white to-amber-100/80 border border-sky-200 p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-sm font-bold text-sky-800">
              Pola Kalimat &amp; Latihan Detail
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
              Belajar Memakai Like &amp; Don&apos;t Like
            </h1>
            <p className="text-base sm:text-lg text-slate-700">
              Yuk lihat perbedaan cara mengucapkan suka dan tidak suka untuk{' '}
              <strong className="font-bold">I / You</strong> dan{' '}
              <strong className="font-bold">He / She</strong>!
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={onBackToCanteen}
              className="px-5 py-3 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 border-2 border-slate-200 font-bold text-base cursor-pointer transition-colors"
            >
              Ke Meja Makan
            </button>
            <button
              type="button"
              onClick={onGoToQuiz}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-base shadow-sm cursor-pointer transition-all"
            >
              <span>Lanjut ke Kuis</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Simple Comparison Guide */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-white border-2 border-emerald-200 p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
              Untuk &ldquo;I&rdquo; (Saya) &amp; &ldquo;You&rdquo; (Kamu)
            </h2>
            <span className="text-sm font-bold text-emerald-700">Tanpa -s</span>
          </div>
          <div className="space-y-2.5 text-base">
            <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-3">
              <div>
                <p className="font-bold text-slate-900">
                  I <span className="text-emerald-700 underline decoration-2">like</span> noodles.
                </p>
                <p className="text-sm text-slate-600">Saya suka mi.</p>
              </div>
              <button
                type="button"
                onClick={() => speakEnglish('I like noodles.')}
                aria-label="Dengarkan I like noodles"
                className="w-10 h-10 rounded-xl bg-white hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-200 flex items-center justify-center cursor-pointer transition-colors"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>
            <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-between gap-3">
              <div>
                <p className="font-bold text-slate-900">
                  I <span className="text-rose-700 underline decoration-2">don&apos;t like</span> rice.
                </p>
                <p className="text-sm text-slate-600">Saya tidak suka nasi.</p>
              </div>
              <button
                type="button"
                onClick={() => speakEnglish("I don't like rice.")}
                aria-label="Dengarkan I don't like rice"
                className="w-10 h-10 rounded-xl bg-white hover:bg-rose-600 text-rose-700 hover:text-white border border-rose-200 flex items-center justify-center cursor-pointer transition-colors"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="rounded-3xl bg-white border-2 border-amber-200 p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
              Untuk &ldquo;He&rdquo; &amp; &ldquo;She&rdquo; (Dia)
            </h2>
            <span className="text-sm font-bold text-orange-700">Pakai likes / doesn&apos;t</span>
          </div>
          <div className="space-y-2.5 text-base">
            <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-3">
              <div>
                <p className="font-bold text-slate-900">
                  He <span className="text-emerald-700 underline decoration-2">likes</span> fried chicken.
                </p>
                <p className="text-sm text-slate-600">Dia (laki-laki) suka ayam goreng.</p>
              </div>
              <button
                type="button"
                onClick={() => speakEnglish('He likes fried chicken.')}
                aria-label="Dengarkan He likes fried chicken"
                className="w-10 h-10 rounded-xl bg-white hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-200 flex items-center justify-center cursor-pointer transition-colors"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>
            <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-between gap-3">
              <div>
                <p className="font-bold text-slate-900">
                  She <span className="text-rose-700 underline decoration-2">doesn&apos;t like</span> tea.
                </p>
                <p className="text-sm text-slate-600">Dia (perempuan) tidak suka teh.</p>
              </div>
              <button
                type="button"
                onClick={() => speakEnglish("She doesn't like tea.")}
                aria-label="Dengarkan She doesn't like tea"
                className="w-10 h-10 rounded-xl bg-white hover:bg-rose-600 text-rose-700 hover:text-white border border-rose-200 flex items-center justify-center cursor-pointer transition-colors"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Sentence Builder Playground */}
      <section className="rounded-3xl bg-white border-2 border-amber-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="space-y-1">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
            Mesin Pembuat Kalimat
          </h2>
          <p className="text-base text-slate-600">
            Susun kalimatmu sendiri dengan memilih orang, perasaan, dan makanannya!
          </p>
        </div>

        {/* Live Sentence Output Stage */}
        <div
          className={`rounded-3xl p-6 border-2 flex flex-col lg:flex-row lg:items-center justify-between gap-6 transition-colors ${
            likesIt
              ? 'bg-emerald-50/80 border-emerald-300'
              : 'bg-rose-50/80 border-rose-300'
          }`}
        >
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white border border-slate-200 flex items-center justify-center shrink-0 shadow-xs">
              <FoodIllustration id={selectedFood.id} className="w-16 h-16 sm:w-20 sm:h-20" />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-bold text-slate-600">
                Kalimat Bahasa Inggrismu:
              </p>
              <p className="font-display text-2xl sm:text-4xl font-extrabold text-slate-900">
                {builtSentence}
              </p>
              <p className="text-base sm:text-lg font-medium text-slate-700">
                Artinya: {builtIndo}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSpeakBuilt}
            className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-lg shadow-sm cursor-pointer transition-all shrink-0 whitespace-nowrap"
          >
            <Volume2 className="w-6 h-6" />
            <span>Ucapkan Kalimat</span>
          </button>
        </div>

        {/* Step 1 & Step 2 Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Step 1: Subject */}
          <div className="space-y-3">
            <p className="font-display text-lg font-bold text-slate-900">
              1. Pilih Orang (Subjek)
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {(
                [
                  { id: 'I', label: 'Saya', icon: '🙋' },
                  { id: 'You', label: 'Kamu', icon: '👉' },
                  { id: 'He', label: 'Dia (Lk)', icon: '👦' },
                  { id: 'She', label: 'Dia (Pr)', icon: '👧' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSubject(item.id)}
                  className={`p-3 rounded-2xl border-2 font-bold text-center cursor-pointer transition-all ${
                    subject === item.id
                      ? 'bg-orange-500 text-white border-orange-600 shadow-sm'
                      : 'bg-slate-50 hover:bg-amber-50 text-slate-800 border-slate-200'
                  }`}
                >
                  <span className="block text-2xl mb-1" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span className="block text-lg">{item.id}</span>
                  <span
                    className={`block text-xs ${
                      subject === item.id ? 'text-orange-100' : 'text-slate-500'
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Like / Don't Like */}
          <div className="space-y-3">
            <p className="font-display text-lg font-bold text-slate-900">
              2. Pilih Suka atau Tidak Suka
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setLikesIt(true)}
                className={`p-4 rounded-2xl border-2 font-bold flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-all ${
                  likesIt
                    ? 'bg-emerald-600 text-white border-emerald-700 shadow-sm'
                    : 'bg-slate-50 hover:bg-emerald-50 text-emerald-800 border-slate-200'
                }`}
              >
                <ThumbsUp className="w-7 h-7" />
                <span className="text-lg">
                  {isThirdPerson ? 'Likes 👍' : 'Like 👍'}
                </span>
                <span
                  className={`text-xs ${
                    likesIt ? 'text-emerald-100' : 'text-slate-500'
                  }`}
                >
                  Suka
                </span>
              </button>

              <button
                type="button"
                onClick={() => setLikesIt(false)}
                className={`p-4 rounded-2xl border-2 font-bold flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-all ${
                  !likesIt
                    ? 'bg-rose-600 text-white border-rose-700 shadow-sm'
                    : 'bg-slate-50 hover:bg-rose-50 text-rose-800 border-slate-200'
                }`}
              >
                <ThumbsDown className="w-7 h-7" />
                <span className="text-lg">
                  {isThirdPerson ? "Doesn't Like 👎" : "Don't Like 👎"}
                </span>
                <span
                  className={`text-xs ${
                    !likesIt ? 'text-rose-100' : 'text-slate-500'
                  }`}
                >
                  Tidak Suka
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Step 3: Pick Food / Drink */}
        <div className="space-y-3">
          <p className="font-display text-lg font-bold text-slate-900">
            3. Pilih Makanan atau Minuman
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {foods.map((item) => {
              const isSelected = selectedFood.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectFood(item)}
                  className={`relative p-3 rounded-2xl border-2 flex flex-col items-center text-center cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-amber-50 border-orange-500 shadow-sm scale-[1.02]'
                      : 'bg-white hover:bg-slate-50 border-slate-200'
                  }`}
                >
                  {isSelected && (
                    <span className="absolute top-2 right-2 w-5 h-5 rounded-full bg-orange-500 text-white flex items-center justify-center">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                  )}
                  <FoodIllustration id={item.id} className="w-12 h-12 mb-1.5" />
                  <span className="font-bold text-sm text-slate-900 capitalize leading-tight">
                    {item.english}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
