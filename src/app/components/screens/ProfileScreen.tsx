import { motion } from "motion/react";
import { Volume2 } from "lucide-react";
import { Link } from "react-router";

export default function ProfileScreen() {
  const userLevel = 7;
  const userPoints = 2450;
  const lessonsCompleted = 28;
  const currentStreak = 12;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f0f9ff] via-white to-[#e0f2fe] p-6">
      {/* Header VISUAL */}
      <div className="flex items-center justify-between mb-8">
        <Link to="/dashboard">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-14 h-14 bg-white rounded-full shadow-lg flex items-center justify-center"
          >
            <span className="text-2xl">⬅️</span>
          </motion.button>
        </Link>

        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-6xl"
        >
          🦉
        </motion.div>

        <motion.button
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          className="w-14 h-14 bg-white rounded-full shadow-lg flex items-center justify-center"
        >
          <span className="text-3xl">⚙️</span>
        </motion.button>
      </div>

      {/* Avatar GIGANTE y nivel */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-3xl shadow-xl p-8 mb-6 text-center"
      >
        <motion.div
          whileHover={{ scale: 1.1, rotate: 360 }}
          transition={{ duration: 0.5 }}
          className="w-40 h-40 mx-auto mb-6 bg-gradient-to-br from-[#3b82f6] to-[#60a5fa] rounded-full flex items-center justify-center shadow-2xl"
        >
          <span className="text-9xl">😊</span>
        </motion.div>

        {/* Badge de nivel */}
        <div className="inline-flex items-center gap-3 bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] px-8 py-4 rounded-full shadow-xl mb-6">
          <span className="text-4xl">🏆</span>
          <span className="text-white font-bold text-3xl">{userLevel}</span>
        </div>

        {/* Puntos VISUALES */}
        <div className="flex justify-center gap-8 pt-6 border-t-4 border-gray-100">
          <div className="text-center">
            <span className="text-5xl mb-2 block">⭐</span>
            <p className="text-4xl font-bold text-[#3b82f6]">{userPoints}</p>
          </div>
          <div className="w-px bg-gray-300"></div>
          <div className="text-center">
            <span className="text-5xl mb-2 block">🎯</span>
            <p className="text-4xl font-bold text-[#10b981]">92</p>
          </div>
        </div>
      </motion.div>

      {/* Logros VISUALES */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <motion.div
          whileHover={{ scale: 1.08 }}
          className="bg-gradient-to-br from-[#fbbf24] to-[#f59e0b] rounded-3xl p-6 text-center shadow-xl aspect-square flex flex-col items-center justify-center"
        >
          <span className="text-6xl mb-2">🏅</span>
          <p className="text-4xl font-bold text-white">3</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.08 }}
          className="bg-gradient-to-br from-[#8b5cf6] to-[#a78bfa] rounded-3xl p-6 text-center shadow-xl aspect-square flex flex-col items-center justify-center"
        >
          <span className="text-6xl mb-2">👑</span>
          <p className="text-4xl font-bold text-white">5</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.08 }}
          className="bg-gradient-to-br from-[#10b981] to-[#34d399] rounded-3xl p-6 text-center shadow-xl aspect-square flex flex-col items-center justify-center"
        >
          <span className="text-6xl mb-2">🔥</span>
          <p className="text-4xl font-bold text-white">{currentStreak}</p>
        </motion.div>
      </div>

      {/* Estadísticas VISUALES */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-3xl shadow-xl p-6 mb-6"
      >
        <div className="space-y-5">
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 bg-gradient-to-br from-[#3b82f6] to-[#60a5fa] rounded-2xl flex items-center justify-center flex-shrink-0">
              <span className="text-5xl">📚</span>
            </div>
            <div className="flex-1 text-center">
              <p className="text-5xl font-bold text-gray-800">{lessonsCompleted}</p>
            </div>
            <Volume2 className="w-8 h-8 text-[#3b82f6]" />
          </div>

          <div className="flex items-center gap-5">
            <div className="w-20 h-20 bg-gradient-to-br from-[#10b981] to-[#34d399] rounded-2xl flex items-center justify-center flex-shrink-0">
              <span className="text-5xl">⏱️</span>
            </div>
            <div className="flex-1 text-center">
              <p className="text-5xl font-bold text-gray-800">24</p>
            </div>
            <Volume2 className="w-8 h-8 text-[#10b981]" />
          </div>

          <div className="flex items-center gap-5">
            <div className="w-20 h-20 bg-gradient-to-br from-[#f59e0b] to-[#fbbf24] rounded-2xl flex items-center justify-center flex-shrink-0">
              <span className="text-5xl">⚡</span>
            </div>
            <div className="flex-1 text-center">
              <p className="text-5xl font-bold text-gray-800">{currentStreak}</p>
            </div>
            <Volume2 className="w-8 h-8 text-[#f59e0b]" />
          </div>
        </div>
      </motion.div>

      {/* Meta diaria VISUAL */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-gradient-to-r from-[#10b981] to-[#34d399] rounded-3xl p-8 text-white mb-6 shadow-xl"
      >
        <div className="flex items-center justify-between mb-4">
          <span className="text-6xl">🎯</span>
          <span className="text-6xl font-bold">75%</span>
        </div>
        <div className="h-8 bg-white/30 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "75%" }}
            transition={{ duration: 1, delay: 0.7 }}
            className="h-full bg-white rounded-full flex items-center justify-end pr-2"
          >
            <span className="text-2xl">🚀</span>
          </motion.div>
        </div>
      </motion.div>

      {/* Botones VISUALES */}
      <div className="space-y-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full bg-white py-8 rounded-3xl shadow-xl flex items-center justify-center gap-4"
        >
          <span className="text-6xl">⚙️</span>
          <Volume2 className="w-10 h-10 text-gray-700" />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full bg-white py-8 rounded-3xl shadow-xl flex items-center justify-center gap-4"
        >
          <span className="text-6xl">🚪</span>
          <Volume2 className="w-10 h-10 text-[#ef4444]" />
        </motion.button>
      </div>
    </div>
  );
}
