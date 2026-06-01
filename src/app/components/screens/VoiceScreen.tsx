import { Volume2 } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { useVoice } from "../../hooks/useVoice";

interface Word {
  word: string;
  emoji: string;
}

const words: Word[] = [
  { word: "Gato", emoji: "🐶" },
  { word: "Casa", emoji: "🏠" },
  { word: "Árbol", emoji: "🌳" },
  { word: "Agua", emoji: "💧" },
];

export default function VoiceScreen() {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [hasRecorded, setHasRecorded] = useState(false);
  const [accuracy, setAccuracy] = useState(0);
  const [recognizedText, setRecognizedText] = useState("");
  const recognitionRef = useRef<any>(null);
  const { speakWord, speak } = useVoice();

  const currentWord = words[currentWordIndex];

  // Inicializar Web Speech API
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.warn("Speech Recognition no disponible");
      return;
    }

    recognitionRef.current = new SpeechRecognition();
    recognitionRef.current.lang = "es-ES";
    recognitionRef.current.continuous = false;
    recognitionRef.current.interimResults = false;

    recognitionRef.current.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript.toLowerCase().trim();
      setRecognizedText(transcript);

      // Calcular precisión
      const targetLower = currentWord.word.toLowerCase();
      const matchPercentage = calculateSimilarity(transcript, targetLower);
      setAccuracy(Math.round(matchPercentage));

      setIsRecording(false);
      setHasRecorded(true);

      if (matchPercentage >= 70) {
        speak("¡Correcto! ¡Excelente pronunciación!");
      } else {
        speak("Intenta de nuevo");
      }
    };

    recognitionRef.current.onerror = (event: any) => {
      console.error("Error en reconocimiento:", event.error);
      setIsRecording(false);
    };

    // Reproducir palabra al cargar pantalla
    const timer = setTimeout(() => speakWord(currentWord.word), 500);
    return () => clearTimeout(timer);
  }, [currentWordIndex, currentWord.word, speakWord, speak]);

  const calculateSimilarity = (a: string, b: string): number => {
    const longer = a.length > b.length ? a : b;
    const shorter = a.length > b.length ? b : a;
    if (longer.length === 0) return 100;
    const editDistance = getEditDistance(longer, shorter);
    return ((longer.length - editDistance) / longer.length) * 100;
  };

  const getEditDistance = (s1: string, s2: string): number => {
    const costs = [];
    for (let i = 0; i <= s1.length; i++) {
      let lastValue = i;
      for (let j = 0; j <= s2.length; j++) {
        if (i === 0) {
          costs[j] = j;
        } else if (j > 0) {
          let newValue = costs[j - 1];
          if (s1.charAt(i - 1) !== s2.charAt(j - 1)) {
            newValue = Math.min(Math.min(newValue, lastValue), costs[j]) + 1;
          }
          costs[j - 1] = lastValue;
          lastValue = newValue;
        }
      }
      if (i > 0) costs[s2.length] = lastValue;
    }
    return costs[s2.length];
  };

  const handleRecord = () => {
    if (!recognitionRef.current) return;
    setIsRecording(true);
    setHasRecorded(false);
    setRecognizedText("");
    setAccuracy(0);
    recognitionRef.current.start();
  };

  const handleNext = () => {
    if (currentWordIndex < words.length - 1) {
      setCurrentWordIndex(currentWordIndex + 1);
      setHasRecorded(false);
      setAccuracy(0);
      setRecognizedText("");
    } else {
      window.location.href = "/results";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#d1fae5] via-[#a7f3d0] to-[#6ee7b7] p-6">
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
          {words.map((_, i) => (
            <div
              key={i}
              className={`w-3 h-3 rounded-full ${
                i <= currentWordIndex ? "bg-[#10b981]" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Imagen de lo que deben decir */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200 }}
        className="bg-white rounded-3xl shadow-2xl p-8 mb-8 text-center relative"
      >
        {/* Botón de escuchar */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          onClick={() => speakWord(currentWord.word)}
          onMouseEnter={() => speakWord(currentWord.word)}
          className="absolute top-4 right-4 bg-gradient-to-r from-[#10b981] to-[#34d399] text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all"
        >
          <Volume2 className="w-8 h-8" />
        </motion.button>

        {/* Imagen GIGANTE */}
        <motion.div
          animate={{ scale: [1, 1.05, 1], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="text-[12rem]"
        >
          {currentWord.emoji}
        </motion.div>
      </motion.div>

      {/* Indicador: "Escucha y repite" */}
      <div className="flex items-center justify-center gap-4 mb-12">
        <span className="text-6xl">👂</span>
        <span className="text-6xl">➡️</span>
        <span className="text-6xl">🗣️</span>
      </div>

      {/* Micrófono GIGANTE */}
      <div className="flex flex-col items-center justify-center mb-12">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleRecord}
          disabled={isRecording || !recognitionRef.current}
          animate={isRecording ? {
            scale: [1, 1.1, 1],
            boxShadow: [
              "0 0 0 0 rgba(16, 185, 129, 0.7)",
              "0 0 0 40px rgba(16, 185, 129, 0)",
              "0 0 0 0 rgba(16, 185, 129, 0)"
            ]
          } : {}}
          transition={{ duration: 1.5, repeat: isRecording ? Infinity : 0 }}
          className={`w-48 h-48 rounded-full shadow-2xl flex items-center justify-center transition-all ${
            isRecording
              ? "bg-gradient-to-br from-[#ef4444] to-[#f87171]"
              : "bg-gradient-to-br from-[#10b981] to-[#34d399]"
          }`}
        >
          <span className="text-9xl">
            {isRecording ? "⏸️" : "🎤"}
          </span>
        </motion.button>

        {/* Indicador de grabación */}
        {isRecording && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-8 flex items-center gap-3 bg-white rounded-full px-8 py-4 shadow-xl"
          >
            <motion.div
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="w-6 h-6 bg-[#ef4444] rounded-full"
            />
            <span className="text-4xl">🔴</span>
          </motion.div>
        )}
      </div>

      {/* Resultado VISUAL */}
      {hasRecorded && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Barra de precisión VISUAL */}
          <div className="bg-white rounded-3xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <span className="text-6xl">🎯</span>
              <span className="text-5xl font-bold text-[#10b981]">{accuracy}%</span>
            </div>

            <div className="h-8 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${accuracy}%` }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-[#10b981] to-[#34d399] flex items-center justify-end pr-2"
              >
                <span className="text-2xl">✨</span>
              </motion.div>
            </div>
          </div>

          {/* Feedback visual */}
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="bg-gradient-to-r from-[#10b981] to-[#34d399] rounded-3xl p-8 text-center shadow-xl"
          >
            <div className="text-8xl mb-4">
              {accuracy >= 70 ? "🎉" : "🤔"}
            </div>
            <div className="text-6xl">
              {accuracy >= 70 ? "✅" : "🔄"}
            </div>
          </motion.div>

          {/* Botón continuar */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleNext}
            className="w-full bg-white py-8 rounded-3xl shadow-2xl flex items-center justify-center gap-4"
          >
            <span className="text-6xl">
              {accuracy >= 70 ? "➡️" : "🔄"}
            </span>
            <Volume2 className="w-10 h-10 text-[#10b981]" />
          </motion.button>
        </motion.div>
      )}
    </div>
  );
}
