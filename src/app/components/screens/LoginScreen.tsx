import { Volume2 } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import { Link } from "react-router";
import { useVoice } from "../../hooks/useVoice";

export default function LoginScreen() {
  const { speak } = useVoice();

  useEffect(() => {
    const timer = setTimeout(() => speak("Elige tu opción"), 500);
    return () => clearTimeout(timer);
  }, [speak]);

  const handleOptionClick = (option: string) => {
    speak(option);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f0f9ff] to-[#e0f2fe] flex flex-col items-center justify-center p-6">
      {/* Mascota guía */}
      <motion.div
        animate={{ rotate: [0, 10, -10, 0], y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="mb-12 text-8xl"
      >
        🦉
      </motion.div>

      {/* Opciones visuales para ingresar - MEGA SIMPLIFICADAS */}
      <div className="w-full max-w-md space-y-4">
        {/* Opción 1: Ingresar */}
        <Link to="/dashboard">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.05, x: 10 }}
            whileTap={{ scale: 0.95 }}
            onMouseEnter={() => handleOptionClick("Ingresar")}
            onClick={() => handleOptionClick("Ingresar")}
            className="bg-white rounded-3xl shadow-2xl p-8 flex items-center justify-center gap-6 cursor-pointer hover:shadow-3xl transition-all"
          >
            <span className="text-9xl">👤</span>
            <Volume2 className="w-8 h-8 text-[#3b82f6]" />
          </motion.div>
        </Link>

        {/* Opción 2: Nuevo usuario */}
        <Link to="/dashboard">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            whileHover={{ scale: 1.05, x: 10 }}
            whileTap={{ scale: 0.95 }}
            onMouseEnter={() => handleOptionClick("Nuevo usuario")}
            onClick={() => handleOptionClick("Nuevo usuario")}
            className="bg-white rounded-3xl shadow-2xl p-8 flex items-center justify-center gap-6 cursor-pointer hover:shadow-3xl transition-all"
          >
            <span className="text-9xl">✨</span>
            <Volume2 className="w-8 h-8 text-[#10b981]" />
          </motion.div>
        </Link>

        {/* Opción 3: Juega ahora */}
        <Link to="/dashboard">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.05, x: 10 }}
            whileTap={{ scale: 0.95 }}
            onMouseEnter={() => handleOptionClick("Juega ahora")}
            onClick={() => handleOptionClick("Juega ahora")}
            className="bg-gradient-to-r from-[#f59e0b] to-[#fbbf24] rounded-3xl shadow-2xl p-8 flex items-center justify-center gap-6 cursor-pointer hover:shadow-3xl transition-all"
          >
            <span className="text-9xl">🚀</span>
            <Volume2 className="w-8 h-8 text-white" />
          </motion.div>
        </Link>
      </div>

      {/* Indicador de ayuda visual */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-16 flex items-center gap-3 bg-white/50 backdrop-blur-sm rounded-full px-6 py-3"
      >
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Volume2 className="w-6 h-6 text-[#3b82f6]" />
        </motion.div>
        <span className="text-5xl">🔊</span>
      </motion.div>
    </div>
  );
}
