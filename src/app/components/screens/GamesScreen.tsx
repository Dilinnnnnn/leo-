import { ArrowLeft } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router";
import { useVoice } from "../../hooks/useVoice";

export default function GamesScreen() {
  const { speak } = useVoice();

  const games = [
    {
      id: 1,
      icon: "🔍",
      color: "from-[#3b82f6] to-[#60a5fa]",
      difficulty: "fácil", // solo para audio
    },
    {
      id: 2,
      icon: "🔤",
      color: "from-[#10b981] to-[#34d399]",
      difficulty: "medio",
    },
    {
      id: 3,
      icon: "🧠",
      color: "from-[#8b5cf6] to-[#a78bfa]",
      difficulty: "medio",
    },
    {
      id: 4,
      icon: "⚡",
      color: "from-[#f59e0b] to-[#fbbf24]",
      difficulty: "difícil",
    },
    {
      id: 5,
      icon: "📝",
      color: "from-[#ec4899] to-[#f472b6]",
      difficulty: "difícil",
    },
    {
      id: 6,
      icon: "🎤",
      color: "from-[#06b6d4] to-[#22d3ee]",
      difficulty: "fácil",
    },
  ];

  const handleGameClick = (difficulty: string, index: number) => {
    speak(`Juego ${index + 1}, nivel ${difficulty}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fce7f3] via-[#fbcfe8] to-[#f9a8d4] p-6">
      {/* Header VISUAL SOLO */}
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
          🎮
        </motion.div>

        {/* Insignia de juegos */}
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-5xl"
        >
          🏆
        </motion.div>
      </div>

      {/* Banner visual SIN TEXTO */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-[#ec4899] to-[#f472b6] rounded-3xl p-6 mb-8 shadow-xl"
      >
        <div className="flex items-center justify-around">
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-7xl"
          >
            🎮
          </motion.div>
          <motion.div
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-6xl"
          >
            ⭐
          </motion.div>
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-7xl"
          >
            🎉
          </motion.div>
        </div>
      </motion.div>

      {/* Grid de juegos - SOLO ICONOS GRANDES */}
      <div className="grid grid-cols-2 gap-4">
        {games.map((game, index) => (
          <Link to="/games" key={game.id}>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleGameClick(game.difficulty, index)}
              onMouseEnter={() => handleGameClick(game.difficulty, index)}
              className={`bg-gradient-to-br ${game.color} rounded-3xl p-6 flex flex-col items-center justify-center gap-2 shadow-xl hover:shadow-2xl transition-all cursor-pointer aspect-square`}
            >
              {/* Icono principal GIGANTE */}
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="text-8xl"
              >
                {game.icon}
              </motion.div>

              {/* Badge indicador de dificultad visual */}
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-4xl"
              >
                {game.difficulty === "fácil"
                  ? "🟢"
                  : game.difficulty === "medio"
                    ? "🟡"
                    : "🔴"}
              </motion.div>
            </motion.div>
          </Link>
        ))}
      </div>

      {/* Desafío visual SIN TEXTO */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="mt-8 bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] rounded-3xl p-6 shadow-xl"
      >
        <div className="flex items-center justify-around">
          <motion.div
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-7xl"
          >
            🎯
          </motion.div>
          <motion.div
            animate={{ rotate: [0, -15, 15, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-7xl"
          >
            ⚡
          </motion.div>
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-7xl"
          >
            🚀
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
