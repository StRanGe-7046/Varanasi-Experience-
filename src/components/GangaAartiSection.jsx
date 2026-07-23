import React, { useState } from "react";
import { useCity } from "../context/CityContext.jsx";
import { activeAudioEngine } from "../utils/audioEngine.js";
import { Flame, Bell, Volume2, Compass } from "lucide-react";

export const GangaAartiSection = () => {
  const { t, isAudioMuted, setIsAudioMuted } = useCity();
  const [bellActive, setBellActive] = useState(false);
  const [conchActive, setConchActive] = useState(false);

  const triggerBell = () => {
    setBellActive(true);
    activeAudioEngine.playBell();
    setTimeout(() => setBellActive(false), 800);
  };

  const triggerConch = () => {
    setConchActive(true);
    activeAudioEngine.playConch();
    setTimeout(() => setConchActive(false), 2000);
  };

  const toggleSound = () => {
    const newMute = !isAudioMuted;
    setIsAudioMuted(newMute);
    activeAudioEngine.setMute(newMute);
  };

  return (
    <section id="aarti" className="aarti-section">
      <div className="section-container">
        <div className="aarti-grid">
          {/* Left Side: Audio-Visual interactive triggers mimicking Aarti ritual */}
          <div className="aarti-visual-interactive">
            <div className="altar-glow-ring"></div>
            <div className="flame-particles-container">
              <Flame size={120} className="flame-anim-svg" />
            </div>

            <div className="interactive-bell-triggers">
              <button
                className={`bell-trigger-btn ${bellActive ? "active" : ""}`}
                onClick={triggerBell}
                title={t("aartiTriggerBell")}
              >
                <Bell size={24} className={bellActive ? "swing-anim" : ""} />
                <span>{t("aartiTriggerBell")}</span>
              </button>

              <button
                className={`conch-trigger-btn ${conchActive ? "active" : ""}`}
                onClick={triggerConch}
                title={t("aartiTriggerConch")}
              >
                <Compass size={24} className={conchActive ? "pulse-glow" : ""} />
                <span>{t("aartiTriggerConch")}</span>
              </button>
            </div>
            
            <button
              onClick={toggleSound}
              className={`aarti-ambient-btn ${!isAudioMuted ? "active" : ""}`}
            >
              <Volume2 size={16} />
              <span>{isAudioMuted ? t("aartiPlayAmbient") : t("aartiStopAmbient")}</span>
            </button>
          </div>

          {/* Right Side: Informative & Spiritual description */}
          <div className="aarti-info-panel">
            <span className="section-badge">{t("navAarti")}</span>
            <h2 className="section-title">{t("aartiTitle")}</h2>
            <p className="section-subtitle">{t("aartiSubtitle")}</p>

            <div className="aarti-details-list">
              <div className="aarti-detail-card">
                <h4>Significance & History</h4>
                <p>
                  Ganga Aarti is a daily ritual worship of Goddess Ganga. The ceremony is performed by young Vedic priests, 
                  holding large brass lamps weighing up to 4.5 kilograms, moving in synchronized, rhythmic cycles.
                </p>
              </div>

              <div className="aarti-detail-card">
                <h4>Ceremonial Timeline</h4>
                <ul>
                  <li><strong>Sunset (approx. 6:30 PM):</strong> Conch shell blast opens the ritual, cleansing the directions.</li>
                  <li><strong>Incense offering:</strong> Fragrances of sandalwood and camphor waft across the riverfront.</li>
                  <li><strong>Fire lamps ceremony:</strong> Seven-tier brass lamps are circled to Vedic chanting and heavy brass bells.</li>
                  <li><strong>Diya distribution:</strong> Clay diyas are set afloat by pilgrims, filling the river with floating golden lights.</li>
                </ul>
              </div>

              <div className="aarti-detail-card">
                <h4>Photography & Seating Guide</h4>
                <p>
                  For the best view, hire a wooden rowboat (₹200-₹400) by 5:30 PM and view the ceremony from the river, looking toward the ghat steps. 
                  If viewing from the steps, arrive at least 1 hour early to secure front-row seating. No entry fees apply.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
