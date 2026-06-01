import { Volume2 } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { syllableWords } from "../../constants/syllableWordData";
import { useVoice } from "../../hooks/useVoice";

export default function WordsScreen() {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [placedLetters1, setPlacedLetters1] = useState<string[]>([]);
  const [placedLetters2, setPlacedLetters2] = useState<string[]>([]);
  const [availableLetters, setAvailableLetters] = useState<string[]>([]);
  const [draggedLetter, setDraggedLetter] = useState<string | null>(null);
  const [stage, setStage] = useState<"syllable1" | "syllable2" | "complete">("syllable1");
  const [showResult, setShowResult] = useState(false);
  const { speak, stop } = useVoice();

  const currentWord = syllableWords[currentWordIndex];
  const syllable1 = currentWord.syllables[0].syllable;
  const syllable2 = currentWord.syllables[1].syllable;

  // Inicializar letras disponibles
  useEffect(() => {
    const allLetters = (syllable1 + syllable2).split("");
    const uniqueLetters = [...new Set(allLetters)];
    const shuffled = uniqueLetters
      .sort(() => Math.random() - 0.5)
      .concat(generateWrongLetters(uniqueLetters));
    
    setAvailableLetters(shuffled);
    setPlacedLetters1(Array(syllable1.length).fill(""));
    setPlacedLetters2(Array(syllable2.length).fill(""));
    setStage("syllable1");
    
    // Reproducir palabra al cargar
    const timer = setTimeout(() => speak(currentWord.word), 500);
    return () => {
      clearTimeout(timer);
      stop();
    };
  }, [currentWordIndex, currentWord.word, speak, stop]);

  const generateWrongLetters = (correctLetters: string[]): string[] => {
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
    const wrong = alphabet
      .filter((l) => !correctLetters.includes(l))
      .sort(() => Math.random() - 0.5)
      .slice(0, Math.max(6, 8 - correctLetters.length));
    return wrong;
  };

  const handleDragStart = (letter: string) => {
    setDraggedLetter(letter);
  };

  const handleDrop = (index: number, syllableNum: 1 | 2) => {
    if (!draggedLetter) return;

    if (syllableNum === 1 && !placedLetters1[index]) {
      const newPlaced = [...placedLetters1];
      newPlaced[index] = draggedLetter;
      setPlacedLetters1(newPlaced);
      setDraggedLetter(null);
    } else if (syllableNum === 2 && !placedLetters2[index]) {
      const newPlaced = [...placedLetters2];
      newPlaced[index] = draggedLetter;
      setPlacedLetters2(newPlaced);
      setDraggedLetter(null);
    }
  };

  const handleRemoveLetter = (index: number, syllableNum: 1 | 2) => {
    if (syllableNum === 1) {
      const newPlaced = [...placedLetters1];
      newPlaced[index] = "";
      setPlacedLetters1(newPlaced);
    } else {
      const newPlaced = [...placedLetters2];
      newPlaced[index] = "";
      setPlacedLetters2(newPlaced);
    }
  };

  const isComplete1 = placedLetters1.join("") === syllable1;
  const isComplete2 = placedLetters2.join("") === syllable2;

  const handleCheckSyllable1 = () => {
    if (isComplete1) {
      setShowResult(true);
      speak("Correcto, sigue así y completa las siguientes sílabas");
      setTimeout(() => {
        setShowResult(false);
        setStage("syllable2");
      }, 2500);
    } else {
      speak("Intenta de nuevo");
    }
  };

  const handleCheckSyllable2 = () => {
    if (isComplete2) {
      setStage("complete");
      setShowResult(true);
      speak(`Correcto ${syllable1} - ${syllable2}`);
      setTimeout(() => {
        if (currentWordIndex < syllableWords.length - 1) {
          setCurrentWordIndex(currentWordIndex + 1);
          setShowResult(false);
        } else {
          window.location.href = "/results";
        }
      }, 3000);
    } else {
      speak("Intenta de nuevo");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fef3c7] via-[#fde68a] to-[#fcd34d] p-6">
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
          {syllableWords.map((_, i) => (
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

      {/* SÍLABA 1 */}
      <motion.div
        className={`mb-6 p-4 rounded-2xl transition-all ${
          stage === "syllable1" ? "bg-white/90 shadow-xl" : "bg-white/40 opacity-60"
        }`}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="text-center mb-3">
          <span className="text-3xl font-bold text-[#f59e0b]">{syllable1}</span>
          <span className="text-2xl ml-2">Primera sílaba</span>
        </div>

        <div className="flex justify-center gap-2 mb-4">
          {syllable1.split("").map((_, index) => (
            <motion.div
              key={`syl1-${index}`}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => handleDrop(index, 1)}
              onClick={() => placedLetters1[index] && handleRemoveLetter(index, 1)}
              whileHover={stage === "syllable1" ? { scale: 1.05 } : {}}
              className={`w-14 h-18 rounded-2xl flex items-center justify-center border-4 cursor-pointer transition-all ${
                stage === "syllable1"
                  ? "border-dashed border-[#fbbf24] bg-white hover:bg-yellow-50 shadow-lg"
                  : "border-solid border-gray-300 bg-gray-100"
              }`}
            >
              {placedLetters1[index] ? (
                <motion.span
                  initial={{ scale: 0, rotate: 180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  className="text-3xl font-bold text-[#f59e0b]"
                >
                  {placedLetters1[index]}
                </motion.span>
              ) : (
                <span className="text-3xl">❓</span>
              )}
            </motion.div>
          ))}
        </div>

        {stage === "syllable1" && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleCheckSyllable1}
            disabled={!isComplete1}
            className={`w-full py-3 rounded-xl transition-all font-bold text-lg ${
              isComplete1
                ? "bg-gradient-to-r from-[#10b981] to-[#34d399] text-white hover:shadow-xl"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
          >
            Verificar ✓
          </motion.button>
        )}
      </motion.div>

      {/* SÍLABA 2 */}
      <motion.div
        className={`mb-6 p-4 rounded-2xl transition-all ${
          stage === "syllable2" ? "bg-white/90 shadow-xl" : "bg-white/40 opacity-60"
        }`}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="text-center mb-3">
          <span className="text-3xl font-bold text-[#f59e0b]">{syllable2}</span>
          <span className="text-2xl ml-2">Segunda sílaba</span>
        </div>

        <div className="flex justify-center gap-2 mb-4">
          {syllable2.split("").map((_, index) => (
            <motion.div
              key={`syl2-${index}`}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => handleDrop(index, 2)}
              onClick={() => placedLetters2[index] && handleRemoveLetter(index, 2)}
              whileHover={stage === "syllable2" ? { scale: 1.05 } : {}}
              className={`w-14 h-18 rounded-2xl flex items-center justify-center border-4 cursor-pointer transition-all ${
                stage === "syllable2"
                  ? "border-dashed border-[#fbbf24] bg-white hover:bg-yellow-50 shadow-lg"
                  : "border-solid border-gray-300 bg-gray-100"
              }`}
            >
              {placedLetters2[index] ? (
                <motion.span
                  initial={{ scale: 0, rotate: 180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  className="text-3xl font-bold text-[#f59e0b]"
                >
                  {placedLetters2[index]}
                </motion.span>
              ) : (
                <span className="text-3xl">❓</span>
              )}
            </motion.div>
          ))}
        </div>

        {stage === "syllable2" && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleCheckSyllable2}
            disabled={!isComplete2}
            className={`w-full py-3 rounded-xl transition-all font-bold text-lg ${
              isComplete2
                ? "bg-gradient-to-r from-[#10b981] to-[#34d399] text-white hover:shadow-xl"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
          >
            Verificar ✓
          </motion.button>
        )}
      </motion.div>

      {/* Letras disponibles */}
      {stage !== "complete" && (
        <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-5 shadow-lg">
          <div className="grid grid-cols-5 gap-2">
            {availableLetters.map((letter, index) => (
              <motion.div
                key={`${letter}-${index}`}
                draggable
                onDragStart={() => handleDragStart(letter)}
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
      )}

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

          {stage === "complete" && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-5xl font-bold text-white text-center"
            >
              {syllable1} - {syllable2}
            </motion.div>
          )}
        </motion.div>
      )}
    </div>
  );
}
