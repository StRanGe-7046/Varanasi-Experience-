import React, { useState, useEffect } from "react";
import { useCity } from "../../../context/CityContext.jsx";
import { activeAudioEngine } from "../../../utils/audioEngine.js";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Clock, Calendar, Shield, Users, AudioLines, Play, Pause, X } from "lucide-react";

export const PlacesPage = () => {
  const { activeCity, t, translateObj, language } = useCity();
  const [filter, setFilter] = useState("all");
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const places = activeCity.places || [];

  const filteredPlaces = places.filter((place) => {
    if (filter === "all") return true;
    if (filter === "temples") return place.id.includes("vishwanath") || place.id.includes("mandir") || place.id.includes("kund");
    if (filter === "ghats") return place.id.includes("ghat");
    if (filter === "archeology") return place.id.includes("sarnath") || place.id.includes("fort");
    return true;
  });

  const handleCardClick = (place) => {
    setSelectedPlace(place);
    setIsPlayingAudio(false);
    activeAudioEngine.playBell();
  };

  const handleCloseModal = () => {
    setSelectedPlace(null);
    setIsPlayingAudio(false);
    activeAudioEngine.playBell();
  };

  // Web Speech API Voice Guide with Indian Accent
  const toggleAudioGuide = () => {
    if (!window.speechSynthesis) return;

    if (isPlayingAudio) {
      window.speechSynthesis.cancel();
      setIsPlayingAudio(false);
      return;
    }

    const nameText = translateObj(selectedPlace.name);
    const importanceText = translateObj(selectedPlace.importance);
    const historyText = translateObj(selectedPlace.history);
    const itineraryText = translateObj(selectedPlace.itinerary);
    
    // Compile speech content
    const textToSpeak = `${nameText}. ${importanceText}. ${historyText}. Itinerary suggestion: ${itineraryText}`;

    const utterance = new SpeechSynthesisUtterance(textToSpeak);

    // Map active language to speech synthesis locale
    const langMap = {
      en: "en-IN", // Indian English
      hi: "hi-IN", // Hindi
      sa: "hi-IN", // Fallback for Sanskrit
      ta: "ta-IN", // Tamil
      te: "te-IN"  // Telugu
    };

    const targetLang = langMap[language] || "en-US";
    utterance.lang = targetLang;
    
    // Slow down speed for a calm spiritual atmosphere
    utterance.rate = 0.85;

    // Search and set specific voice profiles (e.g. Google-IN-English or Ravi / Heera)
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
      setIsPlayingAudio(false);
    };

    utterance.onerror = () => {
      setIsPlayingAudio(false);
    };

    window.speechSynthesis.cancel(); // Stop other playing guides
    window.speechSynthesis.speak(utterance);
    setIsPlayingAudio(true);
  };

  // Reset audio on unmount or place swap
  useEffect(() => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingAudio(false);
  }, [selectedPlace]);

  useEffect(() => {
    if (window.speechSynthesis) {
      window.speechSynthesis.getVoices();
    }
    return () => {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return (
    <div className="page-overlay places-page-overlay">
      <div className="section-container">
        <header className="section-header">
          <span className="section-badge">{t("navPlaces")}</span>
          <h2 className="section-title">तीर्थानि • Sacred Pilgrimage</h2>
          <p className="section-subtitle">
            Explore the historical temples, sandstone corridors, and holy ghats.
          </p>
        </header>

        <div className="places-filters">
          {["all", "temples", "ghats", "archeology"].map((f) => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? "active" : ""}`}
              onClick={() => {
                setFilter(f);
                activeAudioEngine.playBell();
              }}
            >
              {t(`placesFilters.${f}`)}
            </button>
          ))}
        </div>

        <div className="places-grid">
          {filteredPlaces.map((place) => (
            <div
              key={place.id}
              className="place-card"
              onClick={() => handleCardClick(place)}
            >
              {/* Place image header */}
              <div 
                className="place-card-image-stub"
                style={{ 
                  backgroundImage: place.image ? `url(${place.image})` : "none",
                  backgroundSize: "cover",
                  backgroundPosition: "center"
                }}
              >
                {!place.image && (
                  <>
                    <div className="place-stub-glow"></div>
                    <span className="compass-shorthand">ॐ</span>
                  </>
                )}
              </div>
              <div className="place-card-info">
                <h3>{translateObj(place.name)}</h3>
                <p className="place-tagline">{translateObj(place.tagline)}</p>
                <div className="place-meta-preview">
                  <span>
                    <MapPin size={14} />
                    {place.distanceFromJunction}
                  </span>
                  <span>
                    <Clock size={14} />
                    {place.timings.split("(")[0]}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <AnimatePresence>
          {selectedPlace && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="modal-overlay"
              onClick={handleCloseModal}
            >
              <motion.div
                initial={{ scale: 0.9, y: 50 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 50 }}
                className="modal-content"
                onClick={(e) => e.stopPropagation()}
              >
                <button className="modal-close-btn" onClick={handleCloseModal} aria-label="Close details">
                  <X size={24} />
                </button>

                <div className="modal-inner-grid">
                  <div className="modal-left">
                    <div className="modal-title-wrapper">
                      <h2>{translateObj(selectedPlace.name)}</h2>
                      <p className="modal-tagline">{translateObj(selectedPlace.tagline)}</p>
                    </div>

                    <div className="facts-list">
                      <div className="fact-item">
                        <MapPin size={18} className="gold-icon" />
                        <div>
                          <strong>Address</strong>
                          <p>{selectedPlace.location}</p>
                          <a href={selectedPlace.googleMaps} target="_blank" rel="noopener noreferrer" className="maps-link">
                            View on Google Maps
                          </a>
                        </div>
                      </div>
                      <div className="fact-item">
                        <Clock size={18} className="gold-icon" />
                        <div>
                          <strong>{t("visitingTimings")}</strong>
                          <p>{selectedPlace.timings}</p>
                        </div>
                      </div>
                      <div className="fact-item">
                        <Calendar size={18} className="gold-icon" />
                        <div>
                          <strong>{t("visitingBestTime")}</strong>
                          <p>{selectedPlace.bestTime}</p>
                        </div>
                      </div>
                      <div className="fact-item">
                        <Shield size={18} className="gold-icon" />
                        <div>
                          <strong>{t("photographyRules")}</strong>
                          <p>{selectedPlace.photography}</p>
                        </div>
                      </div>
                      <div className="fact-item">
                        <Users size={18} className="gold-icon" />
                        <div>
                          <strong>{t("crowdLevel")}</strong>
                          <p>{selectedPlace.crowdLevel}</p>
                        </div>
                      </div>
                    </div>

                    {selectedPlace.audioGuide && (
                      <div className="audio-guide-box">
                        <div className="audio-guide-header">
                          <AudioLines size={20} className={isPlayingAudio ? "pulse-glow" : ""} />
                          <span>{t("audioGuide")} ({selectedPlace.audioGuide.duration})</span>
                        </div>
                        <button
                          className={`audio-guide-play-btn ${isPlayingAudio ? "playing" : ""}`}
                          onClick={toggleAudioGuide}
                        >
                          {isPlayingAudio ? <Pause size={16} /> : <Play size={16} />}
                          <span>{isPlayingAudio ? t("audioPause") : t("audioPlay")}</span>
                        </button>
                        {isPlayingAudio && (
                          <div className="audio-chapters">
                            {selectedPlace.audioGuide.chapters.map((ch, idx) => (
                              <span key={idx} className="chapter-tag">
                                • {ch}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="modal-right">
                    <div className="detail-section">
                      <h3>{t("culturalImpact")}</h3>
                      <p>{translateObj(selectedPlace.importance)}</p>
                    </div>

                    <div className="detail-section">
                      <h3>History & Restoration</h3>
                      <p>{translateObj(selectedPlace.history)}</p>
                    </div>

                    <div className="detail-section">
                      <h3>{t("suggestedItinerary")}</h3>
                      <p className="itinerary-text">{translateObj(selectedPlace.itinerary)}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default PlacesPage;
