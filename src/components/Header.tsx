import React from 'react';
import { BookOpen } from 'lucide-react';
import { AppSection } from '../types/learning';

interface HeaderProps {
  activeSection: AppSection;
  onChangeSection: (section: AppSection) => void;
  onOpenVocabSummary: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  onChangeSection,
  onOpenVocabSummary,
}) => {
  const navItems: { id: AppSection; label: string }[] = [
    { id: 'canteen', label: 'Meja Makan' },
    { id: 'grammar', label: 'Pola Kalimat' },
    { id: 'quiz', label: 'Kuis Seru' },
  ];

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-amber-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onChangeSection('canteen')}
          className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-lg px-1"
        >
          Kantin Bahasa Inggris
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden md:flex items-center gap-6"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onChangeSection(item.id)}
                className={`relative py-2 text-base font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-md px-2 ${
                  isActive
                    ? 'text-orange-600'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-2 right-2 h-1 rounded-full bg-orange-500"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenVocabSummary}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 active:scale-[0.98] text-white text-sm sm:text-base font-bold shadow-sm transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-orange-500"
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>Ringkasan Kosakata</span>
          </button>
        </div>
      </div>

      {/* Compact mobile navigation row */}
      <nav
        aria-label="Navigasi Mobile"
        className="flex md:hidden items-center justify-around border-t border-amber-100 bg-amber-50/40 px-2 py-1.5"
      >
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeSection(item.id)}
              className={`px-3 py-2 text-sm font-bold rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isActive
                  ? 'bg-orange-500 text-white'
                  : 'text-slate-700 hover:bg-amber-100/70'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
