import React, { useState, useEffect } from "react";
import { useCity } from "../../../context/CityContext.jsx";
import { activeAudioEngine } from "../../../utils/audioEngine.js";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, Volume2, VolumeX, X, Calendar, UserCheck, Landmark } from "lucide-react";
import { AnimatedHistoryCharacter } from "../components/AnimatedHistoryCharacter.jsx";

export const HistoryPage = () => {
  const { activeCity, t, translateObj, language } = useCity();
  const [selectedEraIndex, setSelectedEraIndex] = useState(4); // Default to Maratha Restoration (Index 4)
  const [isPlayingVoice, setIsPlayingVoice] = useState(false);
  const [activeReadMoreEra, setActiveReadMoreEra] = useState(null);

  const history = activeCity.history || [];
  const currentEra = history[selectedEraIndex];

  // Stop voice guides on selected era change, modal toggle, or unmount
  useEffect(() => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingVoice(false);
  }, [selectedEraIndex, activeReadMoreEra]);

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

  const handleEraSelect = (index) => {
    setSelectedEraIndex(index);
    activeAudioEngine.playBell(); // Play brass bell chime
  };

  // Text-To-Speech with Indian Accent & Medium Pace
  const handleToggleVoice = (e) => {
    e.preventDefault();
    if (!window.speechSynthesis) return;

    if (isPlayingVoice) {
      window.speechSynthesis.cancel();
      setIsPlayingVoice(false);
      return;
    }

    const titleText = translateObj(currentEra.title);
    const descText = translateObj(currentEra.description);
    const rulersText = `${t("keyRulers")}: ${translateObj(currentEra.keyRulers)}`;
    const impactText = `${t("culturalImpact")}: ${translateObj(currentEra.culturalImpact)}`;
    
    // Complete speech script
    const textToSpeak = `${titleText}. ${descText}. ${rulersText}. ${impactText}`;

    const utterance = new SpeechSynthesisUtterance(textToSpeak);

    // Map active language to native speech synthesis locale
    const langMap = {
      en: "en-IN", // Indian English voice!
      hi: "hi-IN", // Hindi
      sa: "hi-IN", // Fallback for Sanskrit
      ta: "ta-IN", // Tamil
      te: "te-IN"  // Telugu
    };

    const targetLang = langMap[language] || "en-US";
    utterance.lang = targetLang;
    
    // Slow down speed for spiritual clarity
    utterance.rate = 0.85;

    // Filter to find the correct voice profile
    const voices = window.speechSynthesis.getVoices();
    let voiceMatch = voices.find(v => v.lang === targetLang || v.lang.replace('_', '-').toLowerCase() === targetLang.toLowerCase());
    
    if (!voiceMatch) {
      // Fuzzy matching by language prefix
      voiceMatch = voices.find(v => v.lang.startsWith(targetLang.split("-")[0]));
    }

    if (!voiceMatch && (language === "hi" || language === "sa")) {
      voiceMatch = voices.find(v => v.name.toLowerCase().includes("hindi") || v.lang.toLowerCase().includes("hi"));
    }

    if (!voiceMatch && language === "ta") {
      voiceMatch = voices.find(v => v.name.toLowerCase().includes("tamil") || v.lang.toLowerCase().includes("ta"));
    }

    if (!voiceMatch && language === "te") {
      voiceMatch = voices.find(v => v.name.toLowerCase().includes("telugu") || v.lang.toLowerCase().includes("te"));
    }

    if (voiceMatch) {
      utterance.voice = voiceMatch;
      console.log("Matched voice:", voiceMatch.name, voiceMatch.lang);
    } else {
      console.warn("No matched voice found for target:", targetLang);
    }

    utterance.onend = () => {
      setIsPlayingVoice(false);
    };

    utterance.onerror = () => {
      setIsPlayingVoice(false);
    };

    window.speechSynthesis.cancel(); // Stop playing guides
    window.speechSynthesis.speak(utterance);
    setIsPlayingVoice(true);
  };

  return (
    <div className="page-overlay history-page-overlay premium-history-layout">
      <div className="section-container history-museum-container">
        {/* Left Side: Chronology Title & Description (Upgraded Premium Panel) */}
        <div className="history-left-column history-museum-panel">
          {/* Decorative Gold Frame Corners */}
          <div className="museum-panel-corners">
            <span className="corner-bracket top-left"></span>
            <span className="corner-bracket top-right"></span>
            <span className="corner-bracket bottom-left"></span>
            <span className="corner-bracket bottom-right"></span>
          </div>

          <div className="museum-panel-header">
            <span className="section-badge">{t("navHistory")}</span>
            <span className="museum-index-indicator">
              {String(selectedEraIndex + 1).padStart(2, '0')} <span className="index-divider">/</span> {String(history.length).padStart(2, '0')}
            </span>
          </div>

          <h2 className="hero-title main-heading-aesthetic">
            Kashi <span className="highlight-peach">Chronicles</span>
          </h2>
          <p className="tagline-text-aesthetic">
            Journey through the layers of time. Discover the documented historical milestones and restoration eras that shaped Kashi.
          </p>

          {/* Active Era Preview Card inside left dashboard */}
          <div className="active-era-preview-card">
            <div className="preview-card-glow"></div>
            <div className="preview-meta-row">
              <Calendar className="gold-icon" size={14} />
              <span className="preview-period">{translateObj(currentEra.period)}</span>
            </div>
            <h3 className="preview-title">{translateObj(currentEra.title)}</h3>
            <p className="preview-desc">{translateObj(currentEra.description)}</p>
            
          </div>
        </div>

        {/* Right Side: Trishul timeline & floating era card */}
        <div className="history-right-column">
          <div className="trishul-timeline-shaft-wrapper">
            <div className="trishul-timeline-line">
              {/* Trishul Prong Top */}
              <div className="trishul-top-silhouette">
                <div className="trishul-prong central"></div>
                <div className="trishul-prong side-left"></div>
                <div className="trishul-prong side-right"></div>
              </div>

              {/* Rudraksha nodes & popover */}
              <div className="rudraksha-shaft">
                {history.map((era, index) => {
                  const isActive = index === selectedEraIndex;
                  return (
                    <div
                      key={era.id}
                      className="rudraksha-node-container"
                      style={{
                        top: `${((index + 1) / (history.length + 1)) * 100}%`
                      }}
                    >
                      {/* Faint static label next to bead */}
                      <span className={`rudraksha-static-label ${isActive ? "active" : ""}`}>
                        {translateObj(era.title)}
                      </span>

                      <button
                        className={`rudraksha-bead-btn ${isActive ? "active" : ""}`}
                        onClick={() => handleEraSelect(index)}
                        aria-label={`Select Era: ${translateObj(era.title)}`}
                      >
                        <span className="rudraksha-texture"></span>
                        <span className="rudraksha-glow-ring"></span>
                      </button>

                      {/* Floating Popover Card (Upgraded UI with Gold Brackets) */}
                      <AnimatePresence>
                        {isActive && (
                          <motion.div
                            initial={{ opacity: 0, x: -30, scale: 0.95 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            exit={{ opacity: 0, x: -30, scale: 0.95 }}
                            transition={{ duration: 0.3 }}
                            className="floating-era-popover-card premium-museum-popover"
                            style={{
                              top: index === 0 ? "-20px" :
                                   index === history.length - 1 ? "-185px" :
                                   index === history.length - 2 ? "-140px" : "-90px"
                            }}
                          >
                            <div className="popover-card-glow"></div>
                            
                            {/* Card Corner Trim */}
                            <span className="corner-bracket top-left mini"></span>
                            <span className="corner-bracket top-right mini"></span>
                            <span className="corner-bracket bottom-left mini"></span>
                            <span className="corner-bracket bottom-right mini"></span>

                            <div className="popover-header">
                              <Compass size={18} className="gold-icon spin-slow" />
                              <div>
                                <h4>{translateObj(era.title)}</h4>
                                <span className="popover-subtitle">{translateObj(era.period)}</span>
                              </div>
                            </div>
                            
                            <p className="popover-desc">{translateObj(era.description)}</p>
                            
                            <div className="popover-footer-row">
                              {/* Indian Accent Voice Synthesis Button */}
                              <button
                                className={`popover-voice-btn ${isPlayingVoice ? "playing" : ""}`}
                                onClick={handleToggleVoice}
                                title={isPlayingVoice ? "Pause Guide" : "Listen to Guide"}
                              >
                                {isPlayingVoice ? (
                                  <>
                                    <VolumeX size={14} className="pulse-glow" />
                                    <span>Pause</span>
                                  </>
                                ) : (
                                  <>
                                    <Volume2 size={14} />
                                    <span>Listen</span>
                                  </>
                                )}
                              </button>

                              <button
                                className="popover-read-more-link"
                                onClick={(e) => {
                                  e.preventDefault();
                                  activeAudioEngine.playBell();
                                  setActiveReadMoreEra(currentEra);
                                }}
                              >
                                {t("readMore")}
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* History Read More detailed overlay with Animated Character Silhouette Background */}
      <AnimatePresence>
        {activeReadMoreEra && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-overlay history-readmore-overlay"
            onClick={() => {
              activeAudioEngine.playBell();
              setActiveReadMoreEra(null);
            }}
          >
            <motion.div
              initial={{ scale: 0.92, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 30 }}
              className="modal-content history-readmore-content"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Animated period character background vector */}
              <AnimatedHistoryCharacter eraId={activeReadMoreEra.id} />
              
              <button
                className="modal-close-btn history-readmore-close-btn"
                onClick={() => {
                  activeAudioEngine.playBell();
                  setActiveReadMoreEra(null);
                }}
                aria-label="Close detailed history"
              >
                <X size={24} />
              </button>

              <div className="readmore-details-wrapper">
                <span className="readmore-era-period-badge">
                  {translateObj(activeReadMoreEra.period)}
                </span>
                <h2 className="readmore-era-title">
                  {translateObj(activeReadMoreEra.title)}
                </h2>

                <div className="readmore-text-body">
                  <p className="readmore-primary-description">
                    {translateObj(activeReadMoreEra.description)}
                  </p>

                  <div className="readmore-side-grid">
                    <div className="readmore-card-info">
                      <h4>{t("keyRulers")}</h4>
                      <p>{translateObj(activeReadMoreEra.keyRulers)}</p>
                    </div>
                    <div className="readmore-card-info">
                      <h4>{t("culturalImpact")}</h4>
                      <p>{translateObj(activeReadMoreEra.culturalImpact)}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default HistoryPage;
