import React from "react";
import { useCity } from "../context/CityContext.jsx";
import { activeAudioEngine } from "../utils/audioEngine.js";

export const Footer = () => {
  const { activeCity, t, translateObj, navigateTo, setLanguage, language } = useCity();

  const handleLinkClick = (e, route) => {
    e.preventDefault();
    navigateTo(route);
  };

  const languages = [
    { code: "en", name: "English" },
    { code: "hi", name: "हिन्दी" },
    { code: "sa", name: "संस्कृतम्" }
  ];

  return (
    <footer className="platform-footer">
      {/* Decorative Night View Overlay inside Footer */}
      <div className="footer-night-bg-overlay">
        <div className="footer-moon-reflection"></div>
        <div className="footer-temple-silhouettes"></div>
        <div className="footer-floating-diyas-overlay"></div>
      </div>

      <div className="footer-content-container">
        <div className="footer-top">
          <div className="footer-brand">
            <h3>{translateObj(activeCity.metadata.name)}</h3>
            <p>{translateObj(activeCity.metadata.tagline)}</p>
            
            {/* Quick Language Selector in Footer */}
            <div className="footer-lang-selector">
              <span>{t("selectLang")}: </span>
              {languages.map((l) => (
                <button
                  key={l.code}
                  className={language === l.code ? "active" : ""}
                  onClick={() => {
                    setLanguage(l.code);
                    activeAudioEngine.playBell();
                  }}
                >
                  {l.name}
                </button>
              ))}
            </div>
          </div>
          
          <div className="footer-links-group">
            <h4>{t("museumChapters")}</h4>
            <ul>
              <li>
                <a href="#/home" onClick={(e) => handleLinkClick(e, "home")}>{t("navHome")}</a>
              </li>
              <li>
                <a href="#/history" onClick={(e) => handleLinkClick(e, "history")}>{t("navHistory")}</a>
              </li>
              <li>
                <a href="#/mythology" onClick={(e) => handleLinkClick(e, "mythology")}>{t("navMythology")}</a>
              </li>
              <li>
                <a href="#/spirituality" onClick={(e) => handleLinkClick(e, "spirituality")}>{t("navSpirituality")}</a>
              </li>
              <li>
                <a href="#/places" onClick={(e) => handleLinkClick(e, "places")}>{t("navPlaces")}</a>
              </li>
            </ul>
          </div>
          
          <div className="footer-links-group">
            <h4>{t("cityExplorer")}</h4>
            <ul>
              <li>
                <a href="#/aarti" onClick={(e) => handleLinkClick(e, "aarti")}>{t("navAarti")}</a>
              </li>
              <li>
                <a href="#/culture" onClick={(e) => handleLinkClick(e, "culture")}>{t("navCulture")}</a>
              </li>
              <li>
                <a href="#/utilities" onClick={(e) => handleLinkClick(e, "utilities")}>{t("navUtilities")}</a>
              </li>
              <li>
                <a href="#/gallery" onClick={(e) => handleLinkClick(e, "gallery")}>{t("navGallery")}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Indian Heritage Platform. Sourced and compiled respectfully from official government databases and scripture archives.</p>
          <div className="footer-disclaimer">
            <p>Designed with deep cultural reverence. Shaders & Audio generated procedurally. Optimized for WebGL. Maintain 60 FPS.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
