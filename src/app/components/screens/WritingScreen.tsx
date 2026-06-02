import { Volume2 } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import { completeWords } from "../../constants/completeWordData";
import { useVoice } from "../../hooks/useVoice";

type Tile = {
  id: string;
  letter: string;
};

const STORAGE_KEY = "writingProgressIndex";

export default function WritingScreen() {
  const [currentWordIndex, setCurrentWordIndex] = useState(() => {
    if (typeof window === "undefined") return 0;
    const savedIndex = window.localStorage.getItem(STORAGE_KEY);
    const parsed = Number.parseInt(savedIndex ?? "0", 10);
    return Number.isNaN(parsed) ? 0 : Math.min(parsed, completeWords.length - 1);
  });
  const [availableTiles, setAvailableTiles] = useState<Tile[]>([]);
  const [builtTiles, setBuiltTiles] = useState<Tile[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [feedback, setFeedback] = useState<"correct" | "incorrect" | null>(null);
  const { speak, stop } = useVoice();

  const currentWord = completeWords[currentWordIndex];
  const targetWord = currentWord.word;

  const shuffleTiles = (tiles: Tile[]) => {
    const copy = [...tiles];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  useEffect(() => {
    const tiles = targetWord.split("").map((letter, index) => ({
      id: `${currentWord.id}-${index}`,
      letter,
    }));

    setAvailableTiles(shuffleTiles(tiles));
    setBuiltTiles([]);
    setFeedback(null);

    const timer = window.setTimeout(() => speak(currentWord.word), 500);
    return () => {
      window.clearTimeout(timer);
      stop();
    };
  }, [currentWord.id, currentWord.word, targetWord, speak, stop]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, String(currentWordIndex));
  }, [currentWordIndex]);

  const builtWord = useMemo(
    () => builtTiles.map((tile) => tile.letter).join(""),
    [builtTiles]
  );

  const isComplete = builtTiles.length === targetWord.length;
  const isCorrect = builtWord === targetWord;
  const wordProgress = Math.round((builtTiles.length / targetWord.length) * 100);
  const overallProgress = Math.round(
    ((currentWordIndex + builtTiles.length / targetWord.length) / completeWords.length) * 100
  );

  const handlePickTile = (tileId: string) => {
    const tile = availableTiles.find((item) => item.id === tileId);
    if (!tile || builtTiles.length >= targetWord.length) return;

    setAvailableTiles((current) => current.filter((item) => item.id !== tileId));
    setBuiltTiles((current) => [...current, tile]);
    speak(tile.letter);
  };

  const handleRemoveBuiltTile = (index: number) => {
    setBuiltTiles((currentBuilt) => {
      const tile = currentBuilt[index];
      if (!tile) return currentBuilt;

      setAvailableTiles((currentAvailable) => shuffleTiles([...currentAvailable, tile]));
      return currentBuilt.filter((_, currentIndex) => currentIndex !== index);
    });
  };

  const handleShuffle = () => {
    setAvailableTiles((current) => shuffleTiles(current));
  };

  const handleClear = () => {
    if (builtTiles.length === 0) return;
    setAvailableTiles((current) => shuffleTiles([...current, ...builtTiles]));
    setBuiltTiles([]);
  };

  const handleCheck = () => {
    if (!isComplete) {
      setFeedback("incorrect");
      speak("Arma la palabra primero");
      window.setTimeout(() => setFeedback(null), 900);
      return;
    }

    if (!isCorrect) {
      setFeedback("incorrect");
      speak("Orden incorrecto. Intenta otra vez");
      window.setTimeout(() => setFeedback(null), 900);
      return;
    }

    setFeedback("correct");
    setShowResult(true);
    speak(`Correcto. La palabra es ${targetWord}`);

    window.setTimeout(() => {
      if (currentWordIndex < completeWords.length - 1) {
        setCurrentWordIndex((index) => index + 1);
        setShowResult(false);
      } else {
        window.localStorage.removeItem(STORAGE_KEY);
        window.location.href = "/results";
      }
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fed7aa] via-[#fed7aa] to-[#fbbf24] p-6">
      <div className="flex items-center justify-between mb-4 sticky top-2 z-10">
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

        <div className="flex flex-col items-end gap-1">
          <span className="text-xs font-bold text-[#92400e]">
            {currentWordIndex + 1}/{completeWords.length}
          </span>
          <div className="w-24 h-2 bg-white/60 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#f59e0b] to-[#fbbf24]"
              animate={{ width: `${overallProgress}%` }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
            />
          </div>
        </div>
      </div>

      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 mb-5 shadow-lg">
        <div className="flex items-center justify-between">
          <span className="text-sm font-bold text-[#92400e]">Progreso palabra</span>
          <span className="text-sm font-bold text-[#92400e]">{wordProgress}%</span>
        </div>
        <div className="w-full h-3 bg-[#fff7ed] rounded-full overflow-hidden mt-2">
          <motion.div
            className="h-full bg-gradient-to-r from-[#10b981] to-[#34d399]"
            animate={{ width: `${wordProgress}%` }}
            transition={{ type: "spring", stiffness: 140, damping: 18 }}
          />
        </div>
      </div>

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

      <div className="flex items-center justify-center gap-2 mb-4">
        <span className="text-4xl">🧩</span>
        <span className="text-4xl">➡️</span>
        <span className="text-4xl">🔤</span>
      </div>

      <motion.div
        className={`bg-white/90 backdrop-blur-sm rounded-2xl p-6 mb-6 shadow-xl ${
          feedback === "incorrect" ? "ring-4 ring-red-300" : ""
        }`}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="text-center mb-4">
          <span className="text-2xl font-bold text-[#f59e0b]">
            Ordena las piezas para formar la palabra
          </span>
        </div>

        <motion.div
          animate={feedback === "incorrect" ? { x: [0, -10, 10, -10, 0] } : {}}
          transition={{ duration: 0.4 }}
          className="bg-gradient-to-r from-[#fff7ed] to-[#ffedd5] rounded-2xl p-4 mb-5 border-2 border-[#fed7aa]"
        >
          <div className="flex items-center justify-center flex-wrap min-h-16">
            {builtTiles.map((tile, index) => {
              const isLast = index === builtTiles.length - 1;
              return (
                <motion.button
                  key={tile.id}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleRemoveBuiltTile(index)}
                  className={`relative w-14 h-16 bg-gradient-to-br from-[#10b981] to-[#34d399] text-white shadow-lg font-bold text-2xl ${
                    index === 0 ? "rounded-l-2xl" : "rounded-l-md"
                  } ${isLast ? "rounded-r-2xl" : "rounded-r-md"} -ml-2`}
                  style={{
                    clipPath:
                      "polygon(0 0, calc(100% - 6px) 0, 100% 50%, calc(100% - 6px) 100%, 0 100%)",
                  }}
                >
                  {tile.letter}
                  {!isLast && (
                    <span className="absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-4 bg-[#fff7ed] rounded-full border-2 border-[#a7f3d0]" />
                  )}
                  {index > 0 && (
                    <span className="absolute -left-2 top-1/2 -translate-y-1/2 w-4 h-4 bg-[#10b981] rounded-full" />
                  )}
                </motion.button>
              );
            })}
            {Array.from({ length: Math.max(0, targetWord.length - builtTiles.length) }).map((_, index) => (
              <div
                key={`ghost-${index}`}
                className="relative w-14 h-16 border-2 border-dotted border-[#fbbf24] bg-white/60 -ml-2"
                style={{
                  clipPath:
                    "polygon(0 0, calc(100% - 6px) 0, 100% 50%, calc(100% - 6px) 100%, 0 100%)",
                }}
              >
                <span className="absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-4 bg-[#fff7ed] rounded-full border-2 border-[#fed7aa]" />
              </div>
            ))}
          </div>
        </motion.div>

        <div className="flex items-center justify-between mb-4">
          <button
            type="button"
            onClick={handleShuffle}
            className="px-4 py-2 rounded-xl bg-white text-[#92400e] font-bold shadow-md hover:shadow-lg transition"
          >
            Mezclar
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="px-4 py-2 rounded-xl bg-white text-[#92400e] font-bold shadow-md hover:shadow-lg transition"
          >
            Limpiar
          </button>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-inner">
          <div className="grid grid-cols-6 gap-2">
            {availableTiles.map((tile, index) => (
              <motion.button
                key={tile.id}
                type="button"
                onClick={() => handlePickTile(tile.id)}
                onMouseEnter={() => speak(tile.letter)}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.03 }}
                whileHover={{ scale: 1.1, rotate: 6 }}
                whileTap={{ scale: 0.95 }}
                className="aspect-square bg-gradient-to-br from-[#f59e0b] to-[#fbbf24] rounded-xl flex items-center justify-center shadow-lg"
              >
                <span className="text-xl font-bold text-white">{tile.letter}</span>
              </motion.button>
            ))}
          </div>
        </div>

        <div className="text-center text-sm text-gray-600 mt-4">
          Toca las piezas en orden para construir la palabra.
        </div>
      </motion.div>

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
