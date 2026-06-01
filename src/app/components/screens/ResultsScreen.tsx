import { motion } from "motion/react";
import { Volume2 } from "lucide-react";
import { Link } from "react-router";
import confetti from "canvas-confetti";
import { useEffect } from "react";

export default function ResultsScreen() {
  const score = 85;
  const correctAnswers = 7;
  const totalQuestions = 10;
  const earnedPoints = 250;

  useEffect(() => {
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.6 }
    });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#dbeafe] via-[#bfdbfe] to-[#93c5fd] p-6 flex flex-col items-center justify-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200 }}
        className="w-full max-w-md"
      >
        {/* Mascota celebrando */}
        <motion.div
          animate={{
            rotate: [0, -15, 15, -15, 15, 0],
            y: [0, -20, 0]
          }}
          transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
          className="text-center mb-8"
        >
          <div className="text-[10rem]">🦉</div>
        </motion.div>

        {/* Celebración VISUAL */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring" }}
          className="text-center mb-8"
        >
          <div className="text-[8rem]">🎉</div>
        </motion.div>

        {/* Puntaje VISUAL */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-3xl shadow-2xl p-8 mb-6"
        >
          {/* Porcentaje grande */}
          <div className="text-center mb-6">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.7, type: "spring" }}
              className="text-[8rem] font-bold text-transparent bg-clip-text bg-gradient-to-br from-[#10b981] to-[#34d399]"
            >
              {score}%
            </motion.div>
          </div>

          {/* Estadísticas VISUALES */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-gradient-to-br from-[#d1fae5] to-[#a7f3d0] rounded-3xl p-6 text-center">
              <span className="text-6xl mb-3 block">✅</span>
              <p className="text-5xl font-bold text-gray-800">{correctAnswers}</p>
            </div>
            <div className="bg-gradient-to-br from-[#fee2e2] to-[#fecaca] rounded-3xl p-6 text-center">
              <span className="text-6xl mb-3 block">❌</span>
              <p className="text-5xl font-bold text-gray-800">{totalQuestions - correctAnswers}</p>
            </div>
          </div>

          {/* Puntos ganados */}
          <div className="bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] rounded-3xl p-6 flex items-center justify-center gap-4">
            <span className="text-6xl">⭐</span>
            <div className="text-center">
              <p className="text-6xl font-bold text-white">+{earnedPoints}</p>
            </div>
            <span className="text-6xl">⭐</span>
          </div>
        </motion.div>

        {/* Estrellas ganadas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.9 }}
          className="flex justify-center gap-4 mb-8"
        >
          {[1, 2, 3].map((star) => (
            <motion.div
              key={star}
              animate={{
                rotate: 360,
                scale: [1, 1.2, 1]
              }}
              transition={{
                delay: 0.9 + star * 0.2,
                duration: 0.5
              }}
              className="text-8xl"
            >
              {star <= 2 ? "⭐" : "☆"}
            </motion.div>
          ))}
        </motion.div>

        {/* Frase motivacional VISUAL */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="bg-gradient-to-r from-[#10b981] to-[#34d399] rounded-3xl p-8 mb-6 text-center shadow-xl"
        >
          <div className="text-7xl mb-4">💪</div>
          <div className="flex items-center justify-center gap-3">
            <span className="text-5xl">👏</span>
            <Volume2 className="w-10 h-10 text-white" />
          </div>
        </motion.div>

        {/* Botones de acción VISUALES */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          className="space-y-4"
        >
          <Link to="/dashboard">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-white py-8 rounded-3xl shadow-2xl flex items-center justify-center gap-4"
            >
              <span className="text-6xl">➡️</span>
              <Volume2 className="w-10 h-10 text-[#3b82f6]" />
            </motion.button>
          </Link>

          <Link to="/letters">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-white/30 backdrop-blur-sm border-4 border-white py-8 rounded-3xl flex items-center justify-center gap-4"
            >
              <span className="text-6xl">🔄</span>
              <Volume2 className="w-10 h-10 text-white" />
            </motion.button>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
