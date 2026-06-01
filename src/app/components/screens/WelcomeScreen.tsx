import { motion } from "motion/react";
import { Play, Volume2 } from "lucide-react";
import { Link } from "react-router";

export default function WelcomeScreen() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#3b82f6] via-[#60a5fa] to-[#93c5fd] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Decoración de fondo */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-white/10 rounded-full blur-xl animate-pulse delay-700"></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="text-center relative z-10"
      >
        {/* Mascota/Personaje guía */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, -5, 0]
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="mb-8"
        >
          <div className="relative inline-block">
            <div className="absolute -inset-8 bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] rounded-full blur-2xl opacity-50"></div>
            <div className="relative text-9xl drop-shadow-2xl">
              🦉
            </div>
            {/* Indicador de audio */}
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-2 -right-2 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-xl"
            >
              <Volume2 className="w-6 h-6 text-[#3b82f6]" fill="#3b82f6" />
            </motion.div>
          </div>
        </motion.div>

        {/* Logo visual minimalista */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-12"
        >
          <div className="text-6xl font-bold text-white mb-2 drop-shadow-lg tracking-wide">
            Leo<span className="text-[#fbbf24]">+</span>
          </div>
        </motion.div>

        {/* Botón de inicio VISUAL (icono grande de play) */}
        <Link to="/login">
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-40 h-40 bg-gradient-to-br from-white to-gray-100 rounded-full flex items-center justify-center shadow-2xl hover:shadow-3xl transition-all relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#10b981] to-[#34d399] rounded-full opacity-0 hover:opacity-20 transition-opacity"></div>
            <Play className="w-20 h-20 text-[#10b981] ml-2" fill="#10b981" strokeWidth={0} />
          </motion.button>
        </Link>

        {/* Indicadores visuales de actividades (sin texto) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-16"
        >
          <div className="flex justify-center items-center gap-3">
            <motion.div
              whileHover={{ scale: 1.2, rotate: 360 }}
              transition={{ duration: 0.5 }}
              className="w-20 h-20 bg-gradient-to-br from-[#3b82f6] to-[#60a5fa] rounded-2xl flex items-center justify-center shadow-xl"
            >
              <span className="text-4xl">📖</span>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.2, rotate: 360 }}
              transition={{ duration: 0.5 }}
              className="w-20 h-20 bg-gradient-to-br from-[#f59e0b] to-[#fbbf24] rounded-2xl flex items-center justify-center shadow-xl"
            >
              <span className="text-4xl">✍️</span>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.2, rotate: 360 }}
              transition={{ duration: 0.5 }}
              className="w-20 h-20 bg-gradient-to-br from-[#10b981] to-[#34d399] rounded-2xl flex items-center justify-center shadow-xl"
            >
              <span className="text-4xl">🎤</span>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.2, rotate: 360 }}
              transition={{ duration: 0.5 }}
              className="w-20 h-20 bg-gradient-to-br from-[#ec4899] to-[#f472b6] rounded-2xl flex items-center justify-center shadow-xl"
            >
              <span className="text-4xl">🎮</span>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
