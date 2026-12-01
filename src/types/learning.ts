export type FoodCategory = 'food' | 'drink';

export type FoodId =
  | 'rice'
  | 'noodles'
  | 'fried-chicken'
  | 'meatball'
  | 'bread'
  | 'soup'
  | 'cake'
  | 'banana'
  | 'ice-cream'
  | 'milk'
  | 'tea'
  | 'orange-juice';

export type PreferenceState = 'like' | 'dislike' | null;

export interface FoodItem {
  id: FoodId;
  english: string;
  indonesian: string;
  pronunciationHint: string;
  emoji: string;
  category: FoodCategory;
  accentBg: string;
  accentBorder: string;
  examples: {
    iLike: string;
    iDontLike: string;
    heLikes: string;
    sheDoesntLike: string;
  };
  tipIndonesian: string;
}

export interface QuizQuestion {
  id: number;
  categoryLabel: string;
  emojiScene: string;
  foodId?: FoodId;
  questionText: string;
  helperText: string;
  options: string[];
  correctIndex: number;
  explanationIndonesian: string;
}

export type AppSection = 'canteen' | 'grammar' | 'quiz';
