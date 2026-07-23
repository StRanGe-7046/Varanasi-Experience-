import React from "react";
import { useCity } from "../../../context/CityContext.jsx";
import { activeAudioEngine } from "../../../utils/audioEngine.js";
import { Sparkles, Music, Hand, UtensilsCrossed } from "lucide-react";

export const CulturePage = () => {
  const { activeCity, t, translateObj } = useCity();
  const culture = activeCity.cultureData || {};

  const handleCardClick = () => {
    activeAudioEngine.playBell();
  };

  return (
    <div className="page-overlay culture-page-overlay">
      <div className="section-container">
        <header className="section-header">
          <span className="section-badge">Heritage & Lifestyle</span>
          <h2 className="section-title">संस्कृति • Cultural Legacy</h2>
          <p className="section-subtitle">
            Varanasi is the cradle of classical music gharanas, centuries-old handloom silk weaving, and spiritual festivals.
          </p>
        </header>

        <div className="culture-grid">
          {/* Card 1: Silk */}
          <div className="culture-card" onClick={handleCardClick}>
            <div className="culture-card-header">
              <Hand size={24} className="gold-icon" />
              <h3>{translateObj(culture.silk?.title) || "Banarasi Handloom"}</h3>
            </div>
            <p>{translateObj(culture.silk?.description) || "Handwoven brocades made by master craftsmen on wooden looms."}</p>
          </div>

          {/* Card 2: Music */}
          <div className="culture-card" onClick={handleCardClick}>
            <div className="culture-card-header">
              <Music size={24} className="gold-icon" />
              <h3>{translateObj(culture.music?.title) || "Varanasi Gharana"}</h3>
            </div>
            <p>{translateObj(culture.music?.description) || "A UNESCO City of Music, home to Pandit Ravi Shankar and Ustad Bismillah Khan."}</p>
          </div>

          {/* Card 3: Cuisine */}
          <div className="culture-card" onClick={handleCardClick}>
            <div className="culture-card-header">
              <UtensilsCrossed size={24} className="gold-icon" />
              <h3>{translateObj(culture.cuisine?.title) || "Culinary Flavors"}</h3>
            </div>
            <p>{translateObj(culture.cuisine?.description) || "From hot Kachoris to Banarasi Paan, the city's cuisine is legendary."}</p>
          </div>

          {/* Card 4: Festivals */}
          <div className="culture-card" onClick={handleCardClick}>
            <div className="culture-card-header">
              <Sparkles size={24} className="gold-icon" />
              <h3>{translateObj(culture.festivals?.title) || "Dev Deepawali"}</h3>
            </div>
            <p>{translateObj(culture.festivals?.description) || "A festival where over a million diyas light up all 84 ghats."}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CulturePage;
