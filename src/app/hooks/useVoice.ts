import { useCallback } from "react";

export const useVoice = () => {
  const speak = useCallback((text: string, rate = 0.85) => {
    if (!window.speechSynthesis) {
      console.warn("Web Speech API no disponible");
      return;
    }

    // Cancelar cualquier discurso en progreso
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Configuración MEJORADA para voz más clara, natural y entendible
    utterance.lang = "es-ES";
    utterance.rate = Math.max(0.7, Math.min(1.0, rate)); // 0.7 - 1.0 (más natural, menos robótico)
    utterance.pitch = 1.3; // Más alto = más claro y juvenil para adolescentes
    utterance.volume = 1;
    
    // Seleccionar mejor voz disponible (prioridad: calidad > idioma)
    const voices = window.speechSynthesis.getVoices();
    
    // Intentar voces en orden de preferencia de calidad
    let selectedVoice = 
      // Prioridad 1: Voces femeninas de calidad en español de España
      voices.find(v => v.lang === "es-ES" && v.name.includes("Female")) ||
      voices.find(v => v.lang === "es-ES" && (v.name.toLowerCase().includes("mujer") || v.name.toLowerCase().includes("woman"))) ||
      
      // Prioridad 2: Voces femeninas latinoamericanas (más naturales)
      voices.find(v => v.lang.startsWith("es") && (v.name.toLowerCase().includes("female") || v.name.toLowerCase().includes("mujer"))) ||
      
      // Prioridad 3: Cualquier voz en español de España
      voices.find(v => v.lang === "es-ES") ||
      
      // Prioridad 4: Cualquier voz en español
      voices.find(v => v.lang.startsWith("es")) ||
      
      // Fallback: primera voz disponible
      voices[0];
    
    if (selectedVoice) {
      utterance.voice = selectedVoice;
      console.log(`📢 Voz seleccionada: ${selectedVoice.name} (${selectedVoice.lang})`);
    } else {
      console.warn("⚠️ No hay voces disponibles en el sistema");
    }

    window.speechSynthesis.speak(utterance);
  }, []);

  const speakLetter = useCallback((letter: string) => {
    const mapping: { [key: string]: string } = {
      A: "Letra A",
      B: "Letra B",
      C: "Letra C",
      D: "Letra D",
      E: "Letra E",
      F: "Letra F",
      G: "Letra G",
      H: "Letra H",
      I: "Letra I",
      J: "Letra J",
      K: "Letra K",
      L: "Letra L",
      M: "Letra M",
      N: "Letra N",
      O: "Letra O",
      P: "Letra P",
      Q: "Letra Q",
      R: "Letra R",
      S: "Letra S",
      T: "Letra T",
      U: "Letra U",
      V: "Letra V",
      W: "Letra W",
      X: "Letra X",
      Y: "Letra Y",
      Z: "Letra Z",
    };
    speak(mapping[letter.toUpperCase()] || letter);
  }, [speak]);

  const speakWord = useCallback((word: string) => {
    speak(word);
  }, [speak]);

  const stop = useCallback(() => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  }, []);

  return {
    speak,
    speakLetter,
    speakWord,
    stop,
  };
};
