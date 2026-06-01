// Palabras completas para rompecabezas de letras
export interface CompleteWord {
  id: number;
  word: string;
  emoji: string;
  description: string;
}

export const completeWords: CompleteWord[] = [
  {
    id: 1,
    word: "GATO",
    emoji: "🐱",
    description: "Felino doméstico",
  },
  {
    id: 2,
    word: "CASA",
    emoji: "🏠",
    description: "Lugar donde vivimos",
  },
  {
    id: 3,
    word: "PATO",
    emoji: "🦆",
    description: "Ave de agua",
  },
  {
    id: 4,
    word: "MESA",
    emoji: "🪑",
    description: "Mueble para comer",
  },
  {
    id: 5,
    word: "RANA",
    emoji: "🐸",
    description: "Anfibio saltador",
  },
  {
    id: 6,
    word: "LATA",
    emoji: "🥫",
    description: "Envase de metal",
  },
  {
    id: 7,
    word: "NUBE",
    emoji: "☁️",
    description: "Agua en el cielo",
  },
  {
    id: 8,
    word: "LIBRO",
    emoji: "📚",
    description: "Objeto para leer",
  },
];
