import React, { useState, useEffect } from "react";
import { useCity } from "../../../context/CityContext.jsx";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, ChevronRight, Play } from "lucide-react";

export const SpiritualityPage = () => {
  const { t, translateObj, language } = useCity();
  const [selectedMantraIndex, setSelectedMantraIndex] = useState(0);
  const [isPlayingChant, setIsPlayingChant] = useState(false);

  const mantras = [
    { text: "ॐ नमः शिवाय", meaning: t("mantraMeaning1") },
    { text: "कर्पूरगौरं करुणावतारं संसारसारं भुजगेन्द्रहारम्", meaning: t("mantraMeaning2") },
    { text: "ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम्", meaning: t("mantraMeaning3") },
    { text: "सत्यं शिवं सुन्दरम्", meaning: t("mantraMeaning4") }
  ];

  const currentMantra = mantras[selectedMantraIndex];

  // Stop any active TTS chanting on route change or mantra swap
  useEffect(() => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingChant(false);
  }, [selectedMantraIndex]);

  useEffect(() => {
    return () => {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Web Speech API Voice synthesis loader trigger
  useEffect(() => {
    if (window.speechSynthesis) {
      window.speechSynthesis.getVoices();
    }
  }, []);

  // Procedural TTS Chanting with Indian Accent, Very Slow Pace for spiritual depth
  const handleChantMantra = (e, text) => {
    if (e) e.stopPropagation();
    if (!window.speechSynthesis) return;

    if (isPlayingChant) {
      window.speechSynthesis.cancel();
      setIsPlayingChant(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Devanagari Sanskrit reads perfectly under hi-IN voice profile
    utterance.lang = "hi-IN";
    // Extremely slow chanting rate for meditation focus
    utterance.rate = 0.65; 

    const voices = window.speechSynthesis.getVoices();
    let voiceMatch = voices.find(v => v.lang === "hi-IN" || v.lang.replace('_', '-').toLowerCase() === "hi-in");
    
    if (!voiceMatch) {
      // Fuzzy matching by language prefix
      voiceMatch = voices.find(v => v.lang.startsWith("hi"));
    }

    if (voiceMatch) {
      utterance.voice = voiceMatch;
      console.log("Meditation chant voice selected:", voiceMatch.name);
    }

    utterance.onend = () => {
      setIsPlayingChant(false);
    };

    utterance.onerror = () => {
      setIsPlayingChant(false);
    };

    window.speechSynthesis.cancel(); // Stop other chantings
    window.speechSynthesis.speak(utterance);
    setIsPlayingChant(true);
  };

  return (
    <div className="page-overlay spirituality-page-overlay premium-spirituality-layout">
      <div className="section-container spirituality-museum-container">
        {/* Left Side: Mantras Directory List */}
        <div className="spirituality-left-column">
          <span className="section-badge">{t("spiritualityBadge")}</span>
          <h2 className="hero-title main-heading-aesthetic">
            Sacred <span className="highlight-peach">Mantras</span>
          </h2>
          <p className="tagline-text-aesthetic">
            Select a sacred Sanskrit verse to project it as the central meditation focal point and listen to its phonetic chanting guide.
          </p>

          {/* Mantras List Tiles */}
          <div className="mantras-vertical-list">
            {mantras.map((mantra, idx) => {
              const isSelected = idx === selectedMantraIndex;
              return (
                <div
                  key={idx}
                  className={`mantra-list-tile ${isSelected ? "active" : ""}`}
                  onClick={() => setSelectedMantraIndex(idx)}
                >
                  <div className="tile-glow-indicator"></div>
                  <div className="tile-info">
                    <span className="mantra-sanskrit-small">{mantra.text}</span>
                    <span className="mantra-meaning-small">{(mantra.meaning || "").slice(0, 50)}...</span>
                  </div>
                  <div className="tile-action-btns">
                    {/* Speaker play shortcut */}
                    <button
                      className={`tile-play-btn ${isSelected && isPlayingChant ? "playing" : ""}`}
                      onClick={(e) => handleChantMantra(e, mantra.text)}
                      title="Chant Mantra"
                    >
                      <Volume2 size={14} />
                    </button>
                    <ChevronRight className="gold-arrow" size={16} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Meditation Focus Display Card (Upgraded UI with Gold Trim & Chant CTAs) */}
        <div className="spirituality-right-column">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedMantraIndex}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="meditation-focus-dashboard"
            >
              {/* Gold corners */}
              <span className="corner-bracket top-left"></span>
              <span className="corner-bracket top-right"></span>
              <span className="corner-bracket bottom-left"></span>
              <span className="corner-bracket bottom-right"></span>

              <div className="focus-glow-ring"></div>

              <div className="focus-header">
                <span className="meditation-badge">ACTIVE FOCUS</span>
                <span className="focus-index">{(selectedMantraIndex + 1).toString().padStart(2, "0")}</span>
              </div>

              <div className="focus-mantra-display">
                <h3 className="focus-sanskrit-text">{currentMantra.text}</h3>
              </div>

              <div className="focus-meaning-box">
                <h4>{language === "hi" ? "भावार्थ" : "MEANING"}</h4>
                <p className="focus-meaning-text">{currentMantra.meaning}</p>
              </div>

              <div className="focus-cta-row">
                <button
                  className={`meditation-chant-trigger-btn saffron-glow-btn ${isPlayingChant ? "active" : ""}`}
                  onClick={(e) => handleChantMantra(e, currentMantra.text)}
                >
                  <Volume2 size={16} className={isPlayingChant ? "pulse-glow" : ""} />
                  <span>{isPlayingChant ? "STOP CHANTING" : "CHANT MANTRA"}</span>
                  <div className="btn-glow"></div>
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default SpiritualityPage;
