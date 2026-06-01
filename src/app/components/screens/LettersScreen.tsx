import { Volume2 } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { letterData } from "../../constants/letterData";
import { useVoice } from "../../hooks/useVoice";

export default function LettersScreen() {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [currentLetterIndex, setCurrentLetterIndex] = useState(0);
  const { speak, speakLetter, speakWord, stop } = useVoice();

  const letters = Object.keys(letterData);
  const currentLetter = letters[currentLetterIndex];
  const letterInfo = letterData[currentLetter];

  // Generar 6 opciones: la correcta + 5 incorrectas aleatorias
  const [options, setOptions] = useState<Array<{ id: string; emoji: string; isCorrect: boolean }>>([]);

  useEffect(() => {
    const correctEmoji = letterInfo.wordEmoji;
    const shuffled = generateOptions(correctEmoji);
    setOptions(shuffled);
  }, [currentLetter, letterInfo]);

  const generateOptions = (correctEmoji: string) => {
    const allEmojis = Object.values(letterData).map((d) => d.wordEmoji);
    const incorrectEmojis = allEmojis
      .filter((e) => e !== correctEmoji)
      .sort(() => Math.random() - 0.5)
      .slice(0, 5);

    const allOptions = [
      { id: currentLetter, emoji: correctEmoji, isCorrect: true },
      ...incorrectEmojis.map((emoji, index) => ({
        id: `wrong-${index}`,
        emoji,
        isCorrect: false,
      })),
    ];

    return allOptions.sort(() => Math.random() - 0.5);
  };

  const handleSelect = (id: string, isCorrect: boolean) => {
    setSelectedOption(id);
    setShowResult(true);

    if (isCorrect) {
      // Feedback: "Correcto, A - Árbol"
      speak(`Correcto, ${currentLetter} - ${letterInfo.wordExample}`);
      setTimeout(() => {
        setShowResult(false);
        setSelectedOption(null);
        
        // Avanzar a siguiente letra
        if (currentLetterIndex < letters.length - 1) {
          setCurrentLetterIndex(currentLetterIndex + 1);
        } else {
          // Volver al dashboard al completar todas las letras
          window.location.href = "/results";
        }
      }, 2000);
    } else {
      speak("Intenta de nuevo");
      setTimeout(() => {
        setShowResult(false);
        setSelectedOption(null);
      }, 1500);
    }
  };

  const handleAudioClick = () => {
    speakLetter(currentLetter);
  };

  const handleLetterHover = () => {
    speak(currentLetter);
  };

  const handleWordHover = () => {
    speakWord(letterInfo.wordExample);
  };

  useEffect(() => {
    // Reproducir la letra al cargar
    const timer = setTimeout(() => speakLetter(currentLetter), 500);
    return () => {
      clearTimeout(timer);
      stop();
    };
  }, [currentLetter, speakLetter, stop]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#dbeafe] to-[#e0f2fe] p-6">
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
          {letters.map((_, i) => (
            <div
              key={i}
              className={`w-3 h-3 rounded-full ${
                i <= currentLetterIndex ? "bg-[#10b981]" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Letra principal con audio */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200 }}
        className="bg-white rounded-3xl shadow-2xl p-8 mb-6 text-center relative"
      >
        {/* Botón de audio */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          onClick={handleAudioClick}
          onMouseEnter={handleAudioClick}
          className="absolute top-4 right-4 bg-gradient-to-r from-[#3b82f6] to-[#60a5fa] text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all"
        >
          <Volume2 className="w-6 h-6" />
        </motion.button>

        {/* Letra GIGANTE */}
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 5, -5, 0],
          }}
          transition={{ duration: 2, repeat: Infinity }}
          onMouseEnter={handleLetterHover}
          className="cursor-pointer"
        >
          <h1 className="text-[12rem] font-bold text-transparent bg-clip-text bg-gradient-to-br from-[#3b82f6] to-[#60a5fa] leading-none">
            {currentLetter}
          </h1>
        </motion.div>

        {/* Imagen de ejemplo para la letra */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-8xl mt-4 cursor-pointer"
          onMouseEnter={handleWordHover}
        >
          {letterInfo.learningEmoji}
        </motion.div>
      </motion.div>

      {/* Indicador visual: "Toca el que es igual" */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-center gap-3 mb-6"
      >
        <span className="text-5xl">👆</span>
        <span className="text-5xl">{letterInfo.wordEmoji}</span>
        <span className="text-5xl">❓</span>
      </motion.div>

      {/* Grid de opciones - 6 OPCIONES */}
      <div className="grid grid-cols-3 gap-4">
        {options.map((option, index) => (
          <motion.button
            key={option.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => handleSelect(option.id, option.isCorrect)}
            disabled={showResult}
            className={`aspect-square bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all flex items-center justify-center ${
              selectedOption === option.id
                ? option.isCorrect
                  ? "ring-8 ring-[#10b981] bg-green-50"
                  : "ring-8 ring-[#ef4444] bg-red-50"
                : ""
            }`}
          >
            <span className="text-7xl">{option.emoji}</span>
          </motion.button>
        ))}
      </div>

      {/* Feedback visual GRANDE */}
      {showResult && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50"
        >
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 0.5 }}
            className="text-[15rem]"
          >
            {options.find((o) => o.id === selectedOption)?.isCorrect ? "✅" : "❌"}
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
