import { ArrowLeft, Award, Crown, Medal, Star, Target, Trophy, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import { Link } from "react-router";
import { useVoice } from "../../hooks/useVoice";

export default function GamificationScreen() {
  const { speak } = useVoice();

  useEffect(() => {
    const timer = setTimeout(() => speak("Mis logros"), 500);
    return () => clearTimeout(timer);
  }, [speak]);
  const badges = [
    { name: "Primer paso", icon: Star, color: "from-[#fbbf24] to-[#f59e0b]", earned: true },
    { name: "Lector veloz", icon: Zap, color: "from-[#3b82f6] to-[#2563eb]", earned: true },
    { name: "Maestro vocal", icon: Award, color: "from-[#10b981] to-[#059669]", earned: true },
    { name: "Escritor experto", icon: Medal, color: "from-[#8b5cf6] to-[#7c3aed]", earned: false },
    { name: "Campeón", icon: Crown, color: "from-[#ec4899] to-[#db2777]", earned: false },
    { name: "Perfeccionista", icon: Target, color: "from-[#f59e0b] to-[#d97706]", earned: false },
  ];

  const leaderboard = [
    { rank: 1, name: "María G.", points: 3250, avatar: "M", color: "from-[#fbbf24] to-[#f59e0b]" },
    { rank: 2, name: "Carlos R.", points: 2890, avatar: "C", color: "from-[#9ca3af] to-[#6b7280]" },
    { rank: 3, name: "Ana P.", points: 2650, avatar: "A", color: "from-[#cd7f32] to-[#b87333]" },
    { rank: 4, name: "Tú", points: 2450, avatar: "Y", color: "from-[#3b82f6] to-[#2563eb]", isUser: true },
    { rank: 5, name: "Luis M.", points: 2200, avatar: "L", color: "from-[#10b981] to-[#059669]" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fef3c7] via-[#fde68a] to-[#fcd34d] p-6">
      {/* Header VISUAL */}
      <div className="flex items-center justify-between mb-8">
        <Link to="/dashboard">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-3 bg-white rounded-full shadow-lg"
          >
            <ArrowLeft className="w-6 h-6 text-gray-700" />
          </motion.button>
        </Link>

        {/* Mascota animada */}
        <motion.div
          animate={{ rotate: [0, 10, -10, 0], y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-6xl"
        >
          🏆
        </motion.div>

        <div className="w-12"></div>
      </div>

      {/* Stats principales - VISUAL */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-[#f59e0b] to-[#fbbf24] rounded-3xl p-6 mb-6 shadow-xl"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <motion.div
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-7xl mb-2"
            >
              ⭐
            </motion.div>
            <p className="text-5xl font-bold text-white">2,450</p>
          </div>
          <Trophy className="w-20 h-20 text-white opacity-80" />
        </div>

        <div className="grid grid-cols-3 gap-3 bg-white/20 backdrop-blur-sm rounded-2xl p-3">
          <div className="text-center">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-4xl mb-1"
            >
              📚
            </motion.div>
            <p className="text-3xl font-bold text-white">28</p>
          </div>
          <div className="text-center">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-4xl mb-1"
            >
              🔥
            </motion.div>
            <p className="text-3xl font-bold text-white">12</p>
          </div>
          <div className="text-center">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-4xl mb-1"
            >
              🎖️
            </motion.div>
            <p className="text-3xl font-bold text-white">3</p>
          </div>
        </div>
      </motion.div>

      {/* Insignias - SOLO ICONOS */}
      <div className="mb-6">
        <div className="grid grid-cols-3 gap-3">
          {[
            { emoji: "⭐", earned: true },
            { emoji: "⚡", earned: true },
            { emoji: "🎖️", earned: true },
            { emoji: "👑", earned: false },
            { emoji: "💎", earned: false },
            { emoji: "🎯", earned: false },
          ].map((badge, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className={`rounded-2xl p-4 text-center shadow-lg aspect-square flex items-center justify-center text-5xl ${
                badge.earned
                  ? "bg-gradient-to-br from-[#fbbf24] to-[#f59e0b]"
                  : "bg-gray-300"
              }`}
            >
              {badge.emoji}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Ranking - VISUAL */}
      <div className="bg-white rounded-3xl p-6 shadow-xl">
        <div className="flex items-center gap-2 mb-4">
          <Crown className="w-8 h-8 text-[#fbbf24]" />
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-5xl"
          >
            🏅
          </motion.div>
        </div>

        <div className="space-y-3">
          {[
            { rank: 1, emoji: "🥇", points: "3250" },
            { rank: 2, emoji: "🥈", points: "2890" },
            { rank: 3, emoji: "🥉", points: "2650" },
            { rank: 4, emoji: "⭐", points: "2450", isUser: true },
            { rank: 5, emoji: "🌟", points: "2200" },
          ].map((user, index) => (
            <motion.div
              key={user.rank}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`flex items-center gap-4 p-4 rounded-2xl transition-all ${
                user.isUser
                  ? "bg-gradient-to-r from-[#3b82f6] to-[#60a5fa] shadow-lg"
                  : "bg-gray-50 hover:bg-gray-100"
              }`}
            >
              <div className="text-4xl flex-shrink-0">
                {user.emoji}
              </div>
              <div className="flex-1">
                <p className={`text-4xl font-bold ${
                  user.isUser ? "text-white" : "text-gray-800"
                }`}>
                  {user.points}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Motivación visual */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-6 bg-gradient-to-r from-[#10b981] to-[#34d399] rounded-2xl p-6 text-white text-center shadow-lg"
      >
        <motion.div
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-7xl mb-3"
        >
          🚀
        </motion.div>
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-5xl"
        >
          💪
        </motion.div>
      </motion.div>
    </div>
  );
}
