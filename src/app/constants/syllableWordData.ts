// Palabras de 2 sílabas para aprender división silábica
export interface SyllableWord {
  id: number;
  word: string;
  emoji: string;
  syllables: Array<{
    syllable: string;
    pronunciation: string;
  }>;
}

export const syllableWords: SyllableWord[] = [
  {
    id: 1,
    word: "Gato",
    emoji: "🐱",
    syllables: [
      { syllable: "GA", pronunciation: "gue-a" },
      { syllable: "TO", pronunciation: "te-o" },
    ],
  },
  {
    id: 2,
    word: "Casa",
    emoji: "🏠",
    syllables: [
      { syllable: "CA", pronunciation: "ca" },
      { syllable: "SA", pronunciation: "sa" },
    ],
  },
  {
    id: 3,
    word: "Mesa",
    emoji: "🪑",
    syllables: [
      { syllable: "ME", pronunciation: "me" },
      { syllable: "SA", pronunciation: "sa" },
    ],
  },
  {
    id: 4,
    word: "Pato",
    emoji: "🦆",
    syllables: [
      { syllable: "PA", pronunciation: "pa" },
      { syllable: "TO", pronunciation: "te-o" },
    ],
  },
  {
    id: 5,
    word: "Rana",
    emoji: "🐸",
    syllables: [
      { syllable: "RA", pronunciation: "arre" },
      { syllable: "NA", pronunciation: "na" },
    ],
  },
  {
    id: 6,
    word: "Lata",
    emoji: "🥫",
    syllables: [
      { syllable: "LA", pronunciation: "la" },
      { syllable: "TA", pronunciation: "ta" },
    ],
  },
  {
    id: 7,
    word: "Árbol",
    emoji: "🌳",
    syllables: [
      { syllable: "ÁR", pronunciation: "ar" },
      { syllable: "BOL", pronunciation: "bol" },
    ],
  },
  {
    id: 8,
    word: "Agua",
    emoji: "💧",
    syllables: [
      { syllable: "A", pronunciation: "a" },
      { syllable: "GUA", pronunciation: "gue-a" },
    ],
  },
];
