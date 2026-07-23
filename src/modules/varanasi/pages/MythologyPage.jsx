import React, { useState } from "react";
import { useCity } from "../../../context/CityContext.jsx";
import { activeAudioEngine } from "../../../utils/audioEngine.js";
import { Sparkles, ChevronRight, ChevronLeft } from "lucide-react";

export const MythologyPage = () => {
  const { activeCity, t, translateObj } = useCity();
  const [activeIndex, setActiveIndex] = useState(0);

  const mythology = activeCity.mythology || [];
  if (mythology.length === 0) return null;

  const nextCard = () => {
    setActiveIndex((prev) => (prev === mythology.length - 1 ? 0 : prev + 1));
    activeAudioEngine.playBell();
  };

  const prevCard = () => {
    setActiveIndex((prev) => (prev === 0 ? mythology.length - 1 : prev - 1));
    activeAudioEngine.playBell();
  };

  return (
    <div className="page-overlay mythology-page-overlay">
      <div className="section-container">
        <header className="section-header">
          <span className="section-badge">{t("navMythology")}</span>
          <h2 className="section-title">पुराण-गाथा • Cosmic Chronicles</h2>
          <p className="section-subtitle">
            Ancient accounts from Skanda Purana and Ramayana, representing Kashi's spiritual reality.
          </p>
        </header>

        <div className="mythology-slider-container">
          <div className="mythology-deck">
            {mythology.map((item, index) => {
              const offset = index - activeIndex;
              const isCurrent = index === activeIndex;
              const isPrev = offset === -1 || (activeIndex === 0 && index === mythology.length - 1);
              const isNext = offset === 1 || (activeIndex === mythology.length - 1 && index === 0);
              
              let classNames = "mythology-card";
              if (isCurrent) classNames += " active";
              else if (isPrev) classNames += " prev";
              else if (isNext) classNames += " next";
              else classNames += " hidden";

              return (
                <div
                  key={item.id}
                  className={classNames}
                  onClick={() => {
                    if (!isCurrent) {
                      setActiveIndex(index);
                      activeAudioEngine.playBell();
                    }
                  }}
                >
                  <div className="mythology-card-glow"></div>
                  <div className="mythology-card-content">
                    <div className="mythology-card-header">
                      <Sparkles size={20} className="gold-icon" />
                      <span className="mythology-ref">{translateObj(item.subtitle)}</span>
                    </div>

                    <h3 className="mythology-card-title">{translateObj(item.title)}</h3>
                    <p className="mythology-card-description">{translateObj(item.description)}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="slider-controls">
            <button className="slider-btn" onClick={prevCard} aria-label="Previous Slide">
              <ChevronLeft size={24} />
            </button>
            
            <div className="slider-dots">
              {mythology.map((_, i) => (
                <button
                  key={i}
                  className={`slider-dot ${i === activeIndex ? "active" : ""}`}
                  onClick={() => {
                    setActiveIndex(i);
                    activeAudioEngine.playBell();
                  }}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            <button className="slider-btn" onClick={nextCard} aria-label="Next Slide">
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MythologyPage;
