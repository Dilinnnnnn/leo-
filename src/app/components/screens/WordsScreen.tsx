import { Volume2 } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { syllables } from "../../constants/syllableData";
import { useVoice } from "../../hooks/useVoice";

export default function WordsScreen() {
  const [currentSyllableIndex, setCurrentSyllableIndex] = useState(0);
  const [placedLetters, setPlacedLetters] = useState<string[]>([]);
  const [availableLetters, setAvailableLetters] = useState<string[]>([]);
  const [draggedLetter, setDraggedLetter] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const { speak, stop } = useVoice();

  const currentSyllable = syllables[currentSyllableIndex];
  const targetSyllable = currentSyllable.syllable;

  // Inicializar sílabas disponibles
  useEffect(() => {
    const letters = [...targetSyllable.split("")];
    const shuffled = letters
      .sort(() => Math.random() - 0.5)
      .concat(generateWrongLetters(letters));
    setAvailableLetters(shuffled);
    setPlacedLetters(Array(targetSyllable.length).fill(""));
    
    // Reproducir sílaba al cargar
    const timer = setTimeout(() => speak(currentSyllable.pronunciation), 500);
    return () => {
      clearTimeout(timer);
      stop();
    };
  }, [currentSyllableIndex, currentSyllable.pronunciation, speak, stop]);

  const generateWrongLetters = (correctLetters: string[]): string[] => {
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
    const wrong = alphabet
      .filter((l) => !correctLetters.includes(l))
      .sort(() => Math.random() - 0.5)
      .slice(0, Math.max(8 - correctLetters.length, 3));
    return wrong;
  };

  const handleDragStart = (letter: string) => {
    setDraggedLetter(letter);
  };

  const handleDrop = (index: number) => {
    if (draggedLetter && !placedLetters[index]) {
      const newPlaced = [...placedLetters];
      newPlaced[index] = draggedLetter;
      setPlacedLetters(newPlaced);

      // Remover letra de disponibles si se coloca
      const newAvailable = availableLetters.filter(
        (l) => !(l === draggedLetter && !newPlaced.includes(l))
      );
      setAvailableLetters(newAvailable);
      setDraggedLetter(null);
    }
  };

  const handleRemoveLetter = (index: number) => {
    const letter = placedLetters[index];
    const newPlaced = [...placedLetters];
    newPlaced[index] = "";
    setPlacedLetters(newPlaced);
    
    if (letter && !availableLetters.includes(letter)) {
      setAvailableLetters([...availableLetters, letter].sort());
    }
  };

  const isCorrect = placedLetters.join("") === targetSyllable;

  const handleCheck = () => {
    if (isCorrect) {
      setShowResult(true);
      speak("¡Correcto! ¡Excelente!");
      setTimeout(() => {
        if (currentSyllableIndex < syllables.length - 1) {
          setCurrentSyllableIndex(currentSyllableIndex + 1);
          setShowResult(false);
        } else {
          window.location.href = "/results";
        }
      }, 2000);
    } else {
      speak("Intenta de nuevo");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fef3c7] via-[#fde68a] to-[#fcd34d] p-6">
      {/* Header VISUAL */}
      <div className="flex items-center justify-between mb-6">
        <Link to="/dashboard">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-14 h-14 bg-white rounded-full shadow-lg flex items-center justify-center"
          >
            <span className="text-2xl">⬅️</span>
          </motion.button>
        </Link>

        {/* Mascota guía */}
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-6xl"
        >
          🦉
        </motion.div>

        {/* Progreso visual */}
        <div className="flex gap-2">
          {syllables.map((_, i) => (
            <div
              key={i}
              className={`w-3 h-3 rounded-full ${
                i <= currentSyllableIndex ? "bg-[#f59e0b]" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Imagen GRANDE de lo que deben formar */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200 }}
        className="bg-white rounded-3xl shadow-2xl p-6 mb-6 text-center relative"
      >
        {/* Botón de audio */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          onClick={() => speak(currentSyllable.pronunciation)}
          className="absolute top-4 right-4 bg-gradient-to-r from-[#f59e0b] to-[#fbbf24] text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all"
        >
          <Volume2 className="w-6 h-6" />
        </motion.button>

        {/* Imagen GIGANTE */}
        <motion.div
          animate={{ scale: [1, 1.05, 1], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="text-[10rem]"
        >
          {currentSyllable.emoji}
        </motion.div>
      </motion.div>

      {/* Indicador visual: "Forma la palabra" */}
      <div className="flex items-center justify-center gap-3 mb-6">
        <span className="text-5xl">👆</span>
        <span className="text-5xl">🔤</span>
        <span className="text-5xl">👇</span>
      </div>

      {/* Espacios para armar la sílaba */}
      <div className="flex justify-center gap-2 mb-8 flex-wrap">
        {targetSyllable.split("").map((_, index) => (
          <motion.div
            key={index}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => handleDrop(index)}
            whileHover={{ scale: 1.05 }}
            onClick={() => placedLetters[index] && handleRemoveLetter(index)}
            className="w-16 h-20 bg-white rounded-2xl shadow-xl flex items-center justify-center border-4 border-dashed border-[#fbbf24] cursor-pointer hover:bg-yellow-50 transition-all"
          >
            {placedLetters[index] ? (
              <motion.span
                initial={{ scale: 0, rotate: 180 }}
                animate={{ scale: 1, rotate: 0 }}
                className="text-4xl font-bold text-[#f59e0b]"
              >
                {placedLetters[index]}
              </motion.span>
            ) : (
              <span className="text-5xl">❓</span>
            )}
          </motion.div>
        ))}
      </div>

      {/* Letras disponibles */}
      <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 shadow-lg mb-6">
        <div className="grid grid-cols-5 gap-2">
          {availableLetters.map((letter, index) => (
            <motion.div
              key={`${letter}-${index}`}
              draggable
              onDragStart={() => handleDragStart(letter)}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.2, rotate: 10 }}
              whileTap={{ scale: 0.9 }}
              className="aspect-square bg-gradient-to-br from-[#f59e0b] to-[#fbbf24] rounded-2xl shadow-lg flex items-center justify-center cursor-move hover:shadow-xl transition-all"
            >
              <span className="text-2xl font-bold text-white">{letter}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Botón verificar */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleCheck}
        disabled={placedLetters.some((l) => !l)}
        className={`w-full py-6 rounded-3xl shadow-2xl transition-all flex items-center justify-center gap-3 font-bold text-2xl ${
          placedLetters.every((l) => l)
            ? "bg-gradient-to-r from-[#10b981] to-[#34d399] text-white hover:shadow-3xl"
            : "bg-gray-300 text-gray-500 cursor-not-allowed"
        }`}
      >
        <span className="text-5xl">✓</span>
      </motion.button>

      {/* Resultado VISUAL */}
      {showResult && isCorrect && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed inset-0 bg-gradient-to-br from-[#10b981] to-[#34d399] flex flex-col items-center justify-center z-50 p-6"
        >
          <motion.div
            animate={{ rotate: 360, scale: [1, 1.2, 1] }}
            transition={{ duration: 1 }}
            className="text-[15rem] mb-8"
          >
            🎉
          </motion.div>

          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3 }}
            className="text-[8rem]"
          >
            {currentSyllable.emoji}
          </motion.div>

          {currentSyllableIndex < syllables.length - 1 ? (
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                setShowResult(false);
                setCurrentSyllableIndex(currentSyllableIndex + 1);
              }}
              className="mt-12 w-32 h-32 bg-white rounded-full shadow-2xl flex items-center justify-center"
            >
              <span className="text-6xl">➡️</span>
            </motion.button>
          ) : (
            <Link to="/results">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="mt-12 w-32 h-32 bg-white rounded-full shadow-2xl flex items-center justify-center"
              >
                <span className="text-6xl">✓</span>
              </motion.button>
            </Link>
          )}
        </motion.div>
      )}
    </div>
  );
}
