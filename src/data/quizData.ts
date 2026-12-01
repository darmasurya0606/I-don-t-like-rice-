import { QuizQuestion } from '../types/learning';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    categoryLabel: 'Kosakata Makanan',
    emojiScene: '🍗',
    foodId: 'fried-chicken',
    questionText: 'What is the English word for "ayam goreng"?',
    helperText: 'Perhatikan gambar makanan di atas. Apa nama makanan ini dalam Bahasa Inggris?',
    options: ['Fried chicken', 'Meatball', 'Noodles', 'Bread'],
    correctIndex: 0,
    explanationIndonesian:
      '"Fried chicken" artinya ayam goreng. Kalau "meatball" itu bakso, "noodles" itu mi, dan "bread" itu roti.',
  },
  {
    id: 2,
    categoryLabel: 'Ungkapan Tidak Suka (I)',
    emojiScene: '🍚 🙅‍♂️',
    foodId: 'rice',
    questionText: 'Look at the picture! "I ... rice."',
    helperText: 'Anak pada gambar menunjukkan tanda tidak suka pada nasi. Kalimat mana yang tepat?',
    options: [
      'like',
      "don't like",
      'likes',
      "doesn't like",
    ],
    correctIndex: 1,
    explanationIndonesian:
      'Untuk kata ganti "I" (saya) yang berarti tidak suka, kita memakai "don\'t like" → "I don\'t like rice."',
  },
  {
    id: 3,
    categoryLabel: 'Pola Kalimat (She)',
    emojiScene: '👧 👍 🍦',
    foodId: 'ice-cream',
    questionText: 'Siti is smiling at the ice cream. "She ... ice cream."',
    helperText: 'Ingat aturan untuk "He" dan "She" saat menyatakan suka!',
    options: [
      'like',
      "don't like",
      'likes',
      "doesn't like",
    ],
    correctIndex: 2,
    explanationIndonesian:
      'Untuk subjek "She" (dia perempuan) atau "He" (dia laki-laki), kata "like" ditambah -s menjadi "likes" → "She likes ice cream."',
  },
  {
    id: 4,
    categoryLabel: 'Pola Kalimat (He)',
    emojiScene: '👦 👎 🍵',
    foodId: 'tea',
    questionText: 'Budi does not want to drink tea. "He ... tea."',
    helperText: 'Budi adalah anak laki-laki (He) dan dia tidak suka teh. Pilih kata yang benar!',
    options: [
      'likes',
      "don't like",
      'like',
      "doesn't like",
    ],
    correctIndex: 3,
    explanationIndonesian:
      'Untuk subjek "He" atau "She" yang menyatakan tidak suka, kita gunakan "doesn\'t like" → "He doesn\'t like tea."',
  },
  {
    id: 5,
    categoryLabel: 'Kosakata Minuman',
    emojiScene: '🧃 👍',
    foodId: 'orange-juice',
    questionText: 'Ayu likes drinking "jus jeruk". In English: "I like ... ."',
    helperText: 'Pilih terjemahan Bahasa Inggris yang tepat untuk jus jeruk!',
    options: [
      'milk',
      'soup',
      'orange juice',
      'banana',
    ],
    correctIndex: 2,
    explanationIndonesian:
      '"Orange juice" artinya jus jeruk! "Milk" adalah susu, "soup" adalah sup, dan "banana" adalah pisang.',
  },
];
