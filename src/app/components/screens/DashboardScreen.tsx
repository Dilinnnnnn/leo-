import { Volume2 } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import { Link } from "react-router";
import { useVoice } from "../../hooks/useVoice";

export default function DashboardScreen() {
  const progress = 45;
  const { speak } = useVoice();

  useEffect(() => {
    // Guía por voz automática al entrar
    const timer = setTimeout(() => {
      speak("Bienvenido, elige una actividad");
    }, 500);
    return () => clearTimeout(timer);
  }, [speak]);

  const activities = [
    { emoji: "📖", color: "from-[#3b82f6] to-[#60a5fa]", link: "/letters", badge: "🔵", title: "Letras" },
    { emoji: "🔤", color: "from-[#8b5cf6] to-[#a78bfa]", link: "/words", badge: "🟣", title: "Sílabas" },
    { emoji: "🧩", color: "from-[#f59e0b] to-[#fbbf24]", link: "/writing", badge: "🟠", title: "Palabras" },
    { emoji: "🎤", color: "from-[#10b981] to-[#34d399]", link: "/voice", badge: "🟢", title: "Hablar" },
    { emoji: "🎮", color: "from-[#ec4899] to-[#f472b6]", link: "/games", badge: "🔴", title: "Juegos" },
    { emoji: "🏆", color: "from-[#6366f1] to-[#818cf8]", link: "/gamification", badge: "⭐", title: "Logros" },
  ];

  const handleActivityClick = (title: string) => {
    speak(title);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f0f9ff] via-white to-[#fef3c7] p-6">
      {/* Header visual con mascota y progreso */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl shadow-xl p-6 mb-6"
      >
        <div className="flex items-center gap-4 mb-6">
          {/* Mascota */}
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-7xl"
          >
            🦉
          </motion.div>

          {/* Avatar del usuario */}
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <div className="w-20 h-20 bg-gradient-to-br from-[#3b82f6] to-[#60a5fa] rounded-full flex items-center justify-center text-5xl shadow-lg">
                😊
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-5xl">👋</span>
              </div>
            </div>
          </div>

          {/* Botón de perfil */}
          <Link to="/profile">
            <motion.button
              whileHover={{ scale: 1.1, rotate: 15 }}
              whileTap={{ scale: 0.9 }}
              className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full hover:from-gray-200 hover:to-gray-300 transition-all shadow-lg flex items-center justify-center"
            >
              <span className="text-3xl">⚙️</span>
            </motion.button>
          </Link>
        </div>

        {/* Barra de progreso VISUAL */}
        <div className="relative">
          <div className="h-8 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-[#10b981] to-[#34d399] flex items-center justify-end pr-2"
            >
              <span className="text-xl">🚀</span>
            </motion.div>
          </div>
          {/* Indicador numérico grande */}
          <div className="absolute -top-3 right-0 bg-white rounded-full px-4 py-1 shadow-lg">
            <span className="text-2xl font-bold text-[#10b981]">{progress}%</span>
          </div>
        </div>

        {/* Stats visuales (solo iconos y números) */}
        <div className="grid grid-cols-3 gap-3 mt-6">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-br from-[#fef3c7] to-[#fde68a] rounded-2xl p-4 text-center shadow-lg"
          >
            <span className="text-5xl mb-2 block">🔥</span>
            <p className="text-4xl font-bold text-gray-800">12</p>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-br from-[#dbeafe] to-[#bfdbfe] rounded-2xl p-4 text-center shadow-lg"
          >
            <span className="text-5xl mb-2 block">⭐</span>
            <p className="text-4xl font-bold text-gray-800">28</p>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-br from-[#d1fae5] to-[#a7f3d0] rounded-2xl p-4 text-center shadow-lg"
          >
            <span className="text-5xl mb-2 block">🎯</span>
            <p className="text-4xl font-bold text-gray-800">92</p>
          </motion.div>
        </div>
      </motion.div>

      {/* Actividades - SOLO ICONOS GIGANTES */}
      <div className="grid grid-cols-2 gap-4">
        {activities.map((activity, index) => (
          <Link to={activity.link} key={index}>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onMouseEnter={() => handleActivityClick(activity.title)}
              onClick={() => handleActivityClick(activity.title)}
              className={`bg-gradient-to-br ${activity.color} rounded-3xl p-6 flex flex-col items-center justify-center gap-3 shadow-xl hover:shadow-2xl transition-all cursor-pointer relative aspect-square`}
            >
              {/* Badge de color */}
              <div className="absolute top-3 right-3 text-3xl">
                {activity.badge}
              </div>

              {/* Emoji principal GIGANTE */}
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="text-8xl"
              >
                {activity.emoji}
              </motion.div>

              {/* Indicador de audio */}
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-12 h-12 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center"
              >
                <Volume2 className="w-6 h-6 text-white" />
              </motion.div>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  );
}
