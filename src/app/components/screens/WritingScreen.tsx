import { Volume2 } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { completeWords } from "../../constants/completeWordData";
import { useVoice } from "../../hooks/useVoice";

export default function WritingScreen() {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentPosition, setCurrentPosition] = useState(0);
  const [selectedLetters, setSelectedLetters] = useState<string[]>([]);
  const [availableLetters, setAvailableLetters] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<"correct" | "incorrect" | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [mistakes, setMistakes] = useState(0);
  const { speak, stop } = useVoice();

  const currentWord = completeWords[currentWordIndex];
  const targetWord = currentWord.word;

  // Inicializar letras desordenadas
  useEffect(() => {
    const letters = targetWord.split("");
    const shuffled = letters.sort(() => Math.random() - 0.5);
    setAvailableLetters(shuffled);
    setSelectedLetters([]);
    setCurrentPosition(0);
    setFeedback(null);
    setMistakes(0);

    // Reproducir palabra al cargar
    const timer = setTimeout(() => speak(currentWord.word), 500);
    return () => {
      clearTimeout(timer);
      stop();
    };
  }, [currentWordIndex, currentWord.word, targetWord, speak, stop]);

  const handleLetterClick = (letter: string) => {
    const correctLetter = targetWord[currentPosition];

    if (letter === correctLetter) {
      // ✅ Correcto
      setFeedback("correct");
      speak(`${letter}. Correcto!`);
      
      const newSelected = [...selectedLetters, letter];
      setSelectedLetters(newSelected);
      setCurrentPosition(currentPosition + 1);

      // Si completó la palabra
      if (newSelected.length === targetWord.length) {
        setShowResult(true);
        speak(`¡Correcto! La palabra es ${targetWord}`);
        setTimeout(() => {
          if (currentWordIndex < completeWords.length - 1) {
            setCurrentWordIndex(currentWordIndex + 1);
            setShowResult(false);
          } else {
            window.location.href = "/results";
          }
        }, 3000);
      }

      setTimeout(() => setFeedback(null), 500);
    } else {
      // ❌ Incorrecto
      setFeedback("incorrect");
      speak("Eso no es correcto. Intenta otra letra");
      setMistakes(mistakes + 1);
      setTimeout(() => setFeedback(null), 800);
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

      {/* PALABRA EN CONSTRUCCIÓN - Casillas que se llenan */}
      <motion.div
        className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 mb-6 shadow-xl text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="mb-4">
          <span className="text-xl font-bold text-[#f59e0b]">
            Letra {currentPosition + 1} de {targetWord.length}
          </span>
        </div>

        {/* Mostrar palabra en construcción */}
        <div className="flex justify-center gap-2 mb-6">
          {targetWord.split("").map((letter, idx) => (
            <motion.div
              key={`display-${idx}`}
              animate={
                idx < selectedLetters.length
                  ? { scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }
                  : {}
              }
              transition={{ duration: 0.5 }}
              className={`w-16 h-20 rounded-2xl flex items-center justify-center border-4 font-bold text-3xl ${
                idx < selectedLetters.length
                  ? "border-solid border-[#10b981] bg-gradient-to-br from-[#10b981] to-[#34d399] text-white shadow-lg"
                  : "border-dashed border-[#fbbf24] bg-white"
              }`}
            >
              {idx < selectedLetters.length ? selectedLetters[idx] : "?"}
            </motion.div>
          ))}
        </div>

        {/* Contador de errores */}
        <div className="text-lg font-bold text-[#f59e0b]">
          Errores: {mistakes} ❌
        </div>
      </motion.div>

      {/* BOTONES DE LETRAS GRANDES - Sistema Click */}
      <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 shadow-lg mb-6">
        <div className="text-center mb-4 text-sm font-bold text-gray-700">
          ¿Cuál es la siguiente letra?
        </div>

        <div className="grid grid-cols-2 gap-3">
          {availableLetters.map((letter, index) => (
            <motion.button
              key={`${letter}-${index}`}
              onClick={() => handleLetterClick(letter)}
              onMouseEnter={() => speak(letter)}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              animate={
                feedback === "incorrect"
                  ? {
                      x: [0, -15, 15, -15, 0],
                      rotate: [0, -10, 10, -10, 0],
                    }
                  : feedback === "correct"
                    ? {
                        scale: [1, 1.2, 1],
                      }
                    : {}
              }
              transition={{ duration: 0.4 }}
              className="h-24 bg-gradient-to-br from-[#f59e0b] to-[#fbbf24] rounded-2xl shadow-lg flex items-center justify-center cursor-pointer hover:shadow-xl transition-all"
            >
              <span className="text-5xl font-bold text-white">{letter}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Instrucción */}
      <div className="text-center text-sm font-bold text-gray-700 bg-white/60 rounded-2xl p-3">
        Haz clic en la letra correcta en orden 👆
      </div>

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

          {mistakes > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="mt-6 text-3xl"
            >
              {mistakes === 1
                ? "¡Con solo 1 error! 🌟"
                : mistakes <= 3
                  ? "¡Muy bien! 👏"
                  : "¡Sigue intentando! 💪"}
            </motion.div>
          )}
        </motion.div>
      )}
    </div>
  );
}
