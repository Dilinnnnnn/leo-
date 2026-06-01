import { Volume2 } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { completeWords } from "../../constants/completeWordData";
import { useVoice } from "../../hooks/useVoice";

export default function WritingScreen() {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [placedLetters, setPlacedLetters] = useState<string[]>([]);
  const [availableLetters, setAvailableLetters] = useState<string[]>([]);
  const [draggedLetter, setDraggedLetter] = useState<string | null>(null);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [feedback, setFeedback] = useState<"correct" | "incorrect" | null>(null);
  const { speak, stop } = useVoice();

  const currentWord = completeWords[currentWordIndex];
  const targetWord = currentWord.word;

  // Inicializar letras desordenadas
  useEffect(() => {
    const letters = targetWord.split("");
    const shuffled = letters.sort(() => Math.random() - 0.5);
    setAvailableLetters(shuffled);
    setPlacedLetters(Array(targetWord.length).fill(""));
    setFeedback(null);

    // Reproducir palabra al cargar
    const timer = setTimeout(() => speak(currentWord.word), 500);
    return () => {
      clearTimeout(timer);
      stop();
    };
  }, [currentWordIndex, currentWord.word, targetWord, speak, stop]);

  const handleDragStart = (letter: string, index: number) => {
    setDraggedLetter(letter);
    setDraggedIndex(index);
  };

  const handleDrop = (position: number) => {
    if (!draggedLetter || draggedIndex === null) return;

    // Verificar si la letra es correcta para esta posición
    if (draggedLetter === targetWord[position]) {
      // ✅ Correcto - coloca la letra
      const newPlaced = [...placedLetters];
      newPlaced[position] = draggedLetter;
      setPlacedLetters(newPlaced);

      // Remover de disponibles
      const newAvailable = availableLetters.filter(
        (_, idx) => idx !== draggedIndex
      );
      setAvailableLetters(newAvailable);
      setFeedback("correct");

      speak(`${draggedLetter}. Correcto!`);

      setTimeout(() => setFeedback(null), 500);
    } else {
      // ❌ Incorrecto - rechaza
      setFeedback("incorrect");
      speak("Eso no va ahí. Intenta en otra posición");
      setTimeout(() => setFeedback(null), 800);
    }

    setDraggedLetter(null);
    setDraggedIndex(null);
  };

  const handleRemoveLetter = (position: number) => {
    const letter = placedLetters[position];
    if (letter) {
      const newPlaced = [...placedLetters];
      newPlaced[position] = "";
      setPlacedLetters(newPlaced);

      // Volver a disponibles
      setAvailableLetters([...availableLetters, letter]);
    }
  };

  const isComplete = placedLetters.join("") === targetWord;

  const handleCheck = () => {
    if (isComplete) {
      setShowResult(true);
      speak(`Correcto! La palabra es ${targetWord}`);
      setTimeout(() => {
        if (currentWordIndex < completeWords.length - 1) {
          setCurrentWordIndex(currentWordIndex + 1);
          setShowResult(false);
        } else {
          window.location.href = "/results";
        }
      }, 3000);
    } else {
      speak("Completa la palabra primero");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fed7aa] via-[#fed7aa] to-[#fbbf24] p-6">
      {/* Header VISUAL */}
      <div className="flex items-center justify-between mb-4">
        <Link to="/dashboard">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center"
          >
            <span className="text-2xl">⬅️</span>
          </motion.button>
        </Link>

        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-5xl"
        >
          🦉
        </motion.div>

        <div className="flex gap-2">
          {completeWords.map((_, i) => (
            <div
              key={i}
              className={`w-2.5 h-2.5 rounded-full ${
                i <= currentWordIndex ? "bg-[#f59e0b]" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Imagen GRANDE con audio button */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200 }}
        className="bg-white rounded-3xl shadow-2xl p-6 mb-6 text-center relative"
      >
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          onClick={() => speak(currentWord.word)}
          onMouseEnter={() => speak(currentWord.word)}
          className="absolute top-4 right-4 bg-gradient-to-r from-[#f59e0b] to-[#fbbf24] text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all"
        >
          <Volume2 className="w-6 h-6" />
        </motion.button>

        <motion.div
          animate={{ scale: [1, 1.05, 1], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="text-[9rem]"
        >
          {currentWord.emoji}
        </motion.div>
      </motion.div>

      {/* Indicador visual */}
      <div className="flex items-center justify-center gap-2 mb-4">
        <span className="text-4xl">👆</span>
        <span className="text-4xl">🔤</span>
        <span className="text-4xl">👇</span>
      </div>

      {/* ROMPECABEZAS - Recuadros para colocar letras en orden */}
      <motion.div
        className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 mb-6 shadow-xl"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="text-center mb-4">
          <span className="text-2xl font-bold text-[#f59e0b]">
            Coloca las letras en orden
          </span>
        </div>

        {/* Recuadros para soltar letras EN ORDEN */}
        <div className="flex justify-center gap-3 mb-6 flex-wrap">
          {targetWord.split("").map((correctLetter, position) => (
            <motion.div
              key={`slot-${position}`}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => handleDrop(position)}
              onClick={() => placedLetters[position] && handleRemoveLetter(position)}
              whileHover={{ scale: 1.08 }}
              animate={
                feedback === "incorrect"
                  ? {
                      x: [0, -10, 10, -10, 0],
                      rotate: [0, -5, 5, -5, 0],
                    }
                  : {}
              }
              transition={{ duration: 0.4 }}
              className={`w-16 h-20 rounded-2xl flex flex-col items-center justify-center border-4 cursor-pointer transition-all font-bold text-3xl ${
                placedLetters[position]
                  ? "border-solid border-[#10b981] bg-gradient-to-br from-[#10b981] to-[#34d399] text-white shadow-lg"
                  : "border-dashed border-[#fbbf24] bg-white hover:bg-yellow-50"
              }`}
            >
              {placedLetters[position] ? (
                <motion.span
                  initial={{ scale: 0, rotate: 180 }}
                  animate={{ scale: 1, rotate: 0 }}
                >
                  {placedLetters[position]}
                </motion.span>
              ) : (
                <span className="text-3xl">❓</span>
              )}
              {!placedLetters[position] && (
                <span className="text-xs mt-1 text-gray-400">
                  {position + 1}
                </span>
              )}
            </motion.div>
          ))}
        </div>

        {/* Instrucción */}
        <div className="text-center text-sm text-gray-600 mb-3">
          Arrastra la letra correcta en orden: 1️⃣ → 2️⃣ → 3️⃣ → 4️⃣
        </div>
      </motion.div>

      {/* Letras desordenadas para arrastrar */}
      <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-5 shadow-lg mb-6">
        <div className="text-center mb-3 text-sm font-bold text-gray-700">
          🔤 Letras disponibles
        </div>
        <div className="grid grid-cols-5 gap-2">
          {availableLetters.map((letter, index) => (
            <motion.div
              key={`${letter}-${index}`}
              draggable
              onDragStart={() => handleDragStart(letter, index)}
              onMouseEnter={() => speak(letter)}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.2, rotate: 10 }}
              whileTap={{ scale: 0.9 }}
              className="aspect-square bg-gradient-to-br from-[#f59e0b] to-[#fbbf24] rounded-xl shadow-lg flex items-center justify-center cursor-move hover:shadow-xl transition-all"
            >
              <span className="text-xl font-bold text-white">{letter}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Botón verificar */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleCheck}
        disabled={!isComplete}
        className={`w-full py-4 rounded-3xl shadow-2xl transition-all flex items-center justify-center gap-3 font-bold text-xl ${
          isComplete
            ? "bg-gradient-to-r from-[#10b981] to-[#34d399] text-white hover:shadow-3xl"
            : "bg-gray-300 text-gray-500 cursor-not-allowed"
        }`}
      >
        <span className="text-4xl">✓</span> Verificar
      </motion.button>

      {/* Resultado VISUAL */}
      {showResult && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed inset-0 bg-gradient-to-br from-[#10b981] to-[#34d399] flex flex-col items-center justify-center z-50 p-6"
        >
          <motion.div
            animate={{ rotate: 360, scale: [1, 1.2, 1] }}
            transition={{ duration: 1 }}
            className="text-[14rem] mb-4"
          >
            🎉
          </motion.div>

          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3 }}
            className="text-[8rem] mb-4"
          >
            {currentWord.emoji}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-5xl font-bold text-white text-center"
          >
            {targetWord}
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
