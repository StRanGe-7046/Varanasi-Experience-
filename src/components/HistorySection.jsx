import React, { useState } from "react";
import { useCity } from "../context/CityContext.jsx";
import { activeAudioEngine } from "../utils/audioEngine.js";
import { motion, AnimatePresence } from "framer-motion";

export const HistorySection = () => {
  const { activeCity, t, translateObj } = useCity();
  const [selectedEraIndex, setSelectedEraIndex] = useState(0);

  const history = activeCity.history;
  const currentEra = history[selectedEraIndex];

  const handleEraSelect = (index) => {
    setSelectedEraIndex(index);
    activeAudioEngine.playBell(); // Play brass bell strike procedurally
  };

  return (
    <section id="history" className="history-section">
      <div className="section-container">
        <header className="section-header">
          <span className="section-badge">{t("navHistory")}</span>
          <h2 className="section-title">{t("rudrakshaTimeline")}</h2>
          <p className="section-subtitle">{t("rudrakshaInstruct")}</p>
        </header>

        <div className="history-timeline-grid">
          {/* Left Column: Stylized Vertical Trishul & Interactive Rudraksha Beads */}
          <div className="trishul-timeline-container">
            <div className="trishul-timeline-line">
              {/* Trishul Blade Top Decoration */}
              <div className="trishul-top-silhouette">
                <div className="trishul-prong central"></div>
                <div className="trishul-prong side-left"></div>
                <div className="trishul-prong side-right"></div>
              </div>

              {/* Interactive Rudraksha Beads along the Shaft */}
              <div className="rudraksha-shaft">
                {history.map((era, index) => {
                  const isActive = index === selectedEraIndex;
                  return (
                    <button
                      key={era.id}
                      className={`rudraksha-bead-btn ${isActive ? "active" : ""}`}
                      onClick={() => handleEraSelect(index)}
                      style={{
                        top: `${((index + 1) / (history.length + 1)) * 100}%`
                      }}
                      aria-label={`Select Era: ${translateObj(era.title)}`}
                    >
                      <span className="rudraksha-texture"></span>
                      <span className="rudraksha-glow-ring"></span>
                      
                      {/* Floating tooltip with era name */}
                      <span className="rudraksha-tooltip">
                        <span className="tooltip-period">{translateObj(era.period)}</span>
                        <span className="tooltip-title">{translateObj(era.title)}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Detailed Narrative with AnimatePresence */}
          <div className="history-details-container">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentEra.id}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="era-details-card"
              >
                <div className="era-header">
                  <span className="era-period">{translateObj(currentEra.period)}</span>
                  <h3 className="era-title">{translateObj(currentEra.title)}</h3>
                </div>

                <p className="era-description">{translateObj(currentEra.description)}</p>

                <div className="era-meta-grid">
                  {currentEra.keyRulers && (
                    <div className="meta-item">
                      <h4>{t("keyRulers")}</h4>
                      <p>{translateObj(currentEra.keyRulers)}</p>
                    </div>
                  )}
                  {currentEra.culturalImpact && (
                    <div className="meta-item">
                      <h4>{t("culturalImpact")}</h4>
                      <p>{translateObj(currentEra.culturalImpact)}</p>
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
