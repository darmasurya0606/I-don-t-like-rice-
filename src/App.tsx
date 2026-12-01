import { useState } from 'react';
import { FOOD_ITEMS } from './data/foodData';
import { QUIZ_QUESTIONS } from './data/quizData';
import { AppSection, FoodItem, PreferenceState } from './types/learning';
import { Header } from './components/Header';
import { CanteenExplorer } from './components/CanteenExplorer';
import { FoodPopupModal } from './components/FoodPopupModal';
import { VocabularySummaryModal } from './components/VocabularySummaryModal';
import { GrammarPracticeView } from './components/GrammarPracticeView';
import { QuizView } from './components/QuizView';

export default function App() {
  const [activeSection, setActiveSection] = useState<AppSection>('canteen');
  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null);
  const [grammarFocusFood, setGrammarFocusFood] = useState<FoodItem | null>(null);
  const [isVocabModalOpen, setIsVocabModalOpen] = useState(false);
  const [preferences, setPreferences] = useState<Record<string, PreferenceState>>({});

  const handleSetPreference = (
    foodId: FoodItem['id'],
    pref: 'like' | 'dislike'
  ) => {
    setPreferences((prev) => ({
      ...prev,
      [foodId]: pref,
    }));
  };

  const handleOpenFullGrammar = (food?: FoodItem) => {
    if (food) {
      setGrammarFocusFood(food);
    }
    setSelectedFood(null);
    setActiveSection('grammar');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSectionChange = (section: AppSection) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF7] text-slate-900">
      <Header
        activeSection={activeSection}
        onChangeSection={handleSectionChange}
        onOpenVocabSummary={() => setIsVocabModalOpen(true)}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {activeSection === 'canteen' && (
          <CanteenExplorer
            foods={FOOD_ITEMS}
            preferences={preferences}
            onSelectFood={(food) => setSelectedFood(food)}
            onGoToQuiz={() => handleSectionChange('quiz')}
            onGoToGrammar={() => handleSectionChange('grammar')}
          />
        )}

        {activeSection === 'grammar' && (
          <GrammarPracticeView
            foods={FOOD_ITEMS}
            initialFood={grammarFocusFood}
            onGoToQuiz={() => handleSectionChange('quiz')}
            onBackToCanteen={() => handleSectionChange('canteen')}
          />
        )}

        {activeSection === 'quiz' && (
          <QuizView
            questions={QUIZ_QUESTIONS}
            onBackToCanteen={() => handleSectionChange('canteen')}
          />
        )}
      </main>

      <footer className="border-t border-amber-200/70 bg-white/80 py-5 px-4 text-center text-sm text-slate-600">
        Media Pembelajaran Interaktif Bahasa Inggris Kelas 3 SD · Materi &ldquo;I Don&apos;t Like Rice&rdquo;
      </footer>

      {/* Interactive Food / Drink Info Window Popup */}
      <FoodPopupModal
        food={selectedFood}
        preference={selectedFood ? (preferences[selectedFood.id] ?? null) : null}
        onSetPreference={handleSetPreference}
        onClose={() => setSelectedFood(null)}
        onOpenFullGrammar={(food) => handleOpenFullGrammar(food)}
      />

      {/* Vocabulary Summary Info Window Popup */}
      <VocabularySummaryModal
        isOpen={isVocabModalOpen}
        foods={FOOD_ITEMS}
        onClose={() => setIsVocabModalOpen(false)}
        onGoToGrammarPractice={() => handleOpenFullGrammar()}
        onSelectFoodFromList={(food) => {
          setActiveSection('canteen');
          setSelectedFood(food);
        }}
      />
    </div>
  );
}
