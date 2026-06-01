import { useCallback } from "react";

export const useVoice = () => {
  const speak = useCallback((text: string, rate = 1) => {
    if (!window.speechSynthesis) {
      console.warn("Web Speech API no disponible");
      return;
    }

    // Cancelar cualquier discurso en progreso
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Configuración para voz clara, natural y lenta (accesible para no-usuarios de PC)
    utterance.lang = "es-ES";
    utterance.rate = Math.max(0.5, Math.min(1.2, rate)); // 0.5 - 1.2 (más lento por defecto)
    utterance.pitch = 1;
    utterance.volume = 1;
    
    // Seleccionar voz femenina latina/española si está disponible (más natural que la robótica)
    const voices = window.speechSynthesis.getVoices();
    const spanishVoice = voices.find(
      v => v.lang.startsWith("es") && (v.name.toLowerCase().includes("female") || v.name.toLowerCase().includes("mujer"))
    ) || voices.find(v => v.lang.startsWith("es"));
    
    if (spanishVoice) {
      utterance.voice = spanishVoice;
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
