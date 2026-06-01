import { motion } from "motion/react";
import { WifiOff, Download, BookOpen, ArrowLeft } from "lucide-react";
import { Link } from "react-router";

export default function OfflineScreen() {
  const downloadedLessons = [
    { id: 1, title: "Vocales A-E-I-O-U", progress: 100, color: "from-[#3b82f6] to-[#60a5fa]" },
    { id: 2, title: "Consonantes M-P-S", progress: 60, color: "from-[#10b981] to-[#34d399]" },
    { id: 3, title: "Palabras básicas", progress: 30, color: "from-[#f59e0b] to-[#fbbf24]" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f0f9ff] via-[#e0f2fe] to-[#dbeafe] p-6">
      {/* Header */}
      <div className="flex items-center mb-8">
        <Link to="/dashboard">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-3 bg-white rounded-full shadow-lg"
          >
            <ArrowLeft className="w-6 h-6 text-gray-700" />
          </motion.button>
        </Link>
      </div>

      {/* Indicador offline */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl shadow-xl p-8 mb-8 text-center"
      >
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, -5, 5, -5, 0]
          }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 2 }}
          className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-[#64748b] to-[#94a3b8] rounded-full flex items-center justify-center"
        >
          <WifiOff className="w-12 h-12 text-white" strokeWidth={2} />
        </motion.div>

        <h2 className="text-3xl font-bold text-gray-800 mb-3">Modo sin conexión</h2>
        <p className="text-gray-600 text-lg mb-6">
          No hay conexión a internet disponible
        </p>

        <div className="bg-gradient-to-r from-[#dbeafe] to-[#bfdbfe] rounded-2xl p-5">
          <p className="text-[#1e40af] font-semibold">
            No te preocupes, puedes seguir aprendiendo con las lecciones descargadas
          </p>
        </div>
      </motion.div>

      {/* Lecciones descargadas */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <Download className="w-6 h-6 text-[#3b82f6]" />
          <h3 className="text-xl font-bold text-gray-800">Lecciones disponibles</h3>
        </div>

        <div className="space-y-4">
          {downloadedLessons.map((lesson, index) => (
            <motion.div
              key={lesson.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all cursor-pointer"
            >
              <div className="flex items-center gap-4 mb-3">
                <div className={`w-12 h-12 bg-gradient-to-br ${lesson.color} rounded-xl flex items-center justify-center`}>
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-gray-800">{lesson.title}</h4>
                  <p className="text-sm text-gray-600">Progreso: {lesson.progress}%</p>
                </div>
                <div className={`px-4 py-2 rounded-full ${
                  lesson.progress === 100
                    ? "bg-[#d1fae5] text-[#059669]"
                    : "bg-[#fef3c7] text-[#d97706]"
                }`}>
                  <span className="text-sm font-semibold">
                    {lesson.progress === 100 ? "Completo" : "En progreso"}
                  </span>
                </div>
              </div>

              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r ${lesson.color} transition-all`}
                  style={{ width: `${lesson.progress}%` }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Información útil */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-gradient-to-r from-[#f59e0b] to-[#fbbf24] rounded-2xl p-6 text-white shadow-lg"
      >
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center flex-shrink-0 mt-1">
            <span className="text-2xl">💡</span>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-2">Consejo</h4>
            <p className="text-white/90">
              Cuando tengas conexión, descarga más lecciones para poder estudiar sin interrupciones
            </p>
          </div>
        </div>
      </motion.div>

      {/* Botón de actualización */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => window.location.reload()}
        className="w-full mt-6 bg-white text-[#3b82f6] py-4 rounded-2xl font-bold text-lg shadow-lg flex items-center justify-center gap-2"
      >
        <WifiOff className="w-6 h-6" />
        Reintentar conexión
      </motion.button>
    </div>
  );
}
