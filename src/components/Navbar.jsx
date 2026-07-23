import React, { useState, useEffect } from "react";
import { useCity } from "../context/CityContext.jsx";
import { activeAudioEngine } from "../utils/audioEngine.js";
import { Volume2, VolumeX, Globe2, Compass } from "lucide-react";

export const Navbar = () => {
  const {
    activeCityId,
    setActiveCityId,
    language,
    setLanguage,
    isAudioMuted,
    setIsAudioMuted,
    t,
    activeCity,
    navigateTo
  } = useCity();

  const [isScrolled, setIsScrolled] = useState(false);
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
  const [showCityDropdown, setShowCityDropdown] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleAudioToggle = () => {
    const newMuteState = !isAudioMuted;
    setIsAudioMuted(newMuteState);
    activeAudioEngine.setMute(newMuteState);
    
    // Play a gentle welcome chime when audio is unmuted
    if (!newMuteState) {
      activeAudioEngine.playBell();
    }
  };

  const selectLanguage = (langCode) => {
    setLanguage(langCode);
    setShowLanguageDropdown(false);
  };

  const selectCity = (cityId) => {
    setActiveCityId(cityId);
    setShowCityDropdown(false);
    
    // Play bell sound on navigation
    activeAudioEngine.playBell();
  };

  const languages = [
    { code: "en", name: "English" },
    { code: "hi", name: "हिन्दी" },
    { code: "sa", name: "संस्कृतम्" },
    { code: "ta", name: "தமிழ்" },
    { code: "te", name: "తెలుగు" }
  ];

  const cities = [
    { id: "varanasi", name: "Kashi (Varanasi)" },
    { id: "ayodhya", name: "Ayodhya" }
  ];

  return (
    <nav className={`navbar ${isScrolled ? "scrolled" : ""}`}>
      <div className="navbar-container">
        {/* Left Side: Modular City Selector */}
        <div className="nav-brand-container">
          <div className="city-selector-wrapper">
            <button
              className="city-selector-btn"
              onClick={() => setShowCityDropdown(!showCityDropdown)}
              aria-label="Select Heritage City"
            >
              <Compass size={18} className="spin-hover" />
              <span>{activeCityId === "varanasi" ? "काशी • KASHI" : "अयोध्या • AYODHYA"}</span>
            </button>
            
            {showCityDropdown && (
              <ul className="city-dropdown-menu">
                {cities.map((city) => (
                  <li key={city.id}>
                    <button
                      className={activeCityId === city.id ? "active" : ""}
                      onClick={() => selectCity(city.id)}
                    >
                      {city.name}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Center: Desktop Navigation Links */}
        <ul className="nav-links">
          <li>
            <a href="#/home" onClick={(e) => { e.preventDefault(); navigateTo("home"); }}>{t("navHome")}</a>
          </li>
          <li>
            <a href="#/history" onClick={(e) => { e.preventDefault(); navigateTo("history"); }}>{t("navHistory")}</a>
          </li>
          <li>
            <a href="#/mythology" onClick={(e) => { e.preventDefault(); navigateTo("mythology"); }}>{t("navMythology")}</a>
          </li>
          <li>
            <a href="#/spirituality" onClick={(e) => { e.preventDefault(); navigateTo("spirituality"); }}>{t("navSpirituality")}</a>
          </li>
          <li>
            <a href="#/places" onClick={(e) => { e.preventDefault(); navigateTo("places"); }}>{t("navPlaces")}</a>
          </li>
          <li>
            <a href="#/aarti" onClick={(e) => { e.preventDefault(); navigateTo("aarti"); }}>{t("navAarti")}</a>
          </li>
          <li>
            <a href="#/culture" onClick={(e) => { e.preventDefault(); navigateTo("culture"); }}>{t("navCulture")}</a>
          </li>
          <li>
            <a href="#/utilities" onClick={(e) => { e.preventDefault(); navigateTo("utilities"); }}>{t("navUtilities")}</a>
          </li>
          <li>
            <a href="#/gallery" onClick={(e) => { e.preventDefault(); navigateTo("gallery"); }}>{t("navGallery")}</a>
          </li>
        </ul>

        {/* Right Side: Language & Audio Utilities */}
        <div className="nav-utils">
          {/* Sound Control */}
          <button
            onClick={handleAudioToggle}
            className={`audio-toggle-btn ${!isAudioMuted ? "playing" : ""}`}
            title={isAudioMuted ? t("soundOn") : t("soundOff")}
            aria-label="Toggle Sound Ambience"
          >
            {isAudioMuted ? <VolumeX size={18} /> : <Volume2 size={18} className="pulse-glow" />}
            <span className="sr-only">{isAudioMuted ? t("soundOn") : t("soundOff")}</span>
          </button>

          {/* Language Switcher */}
          <div className="lang-switcher-wrapper">
            <button
              onClick={() => setShowLanguageDropdown(!showLanguageDropdown)}
              className="lang-switcher-btn"
              aria-label="Select Language"
            >
              <Globe2 size={18} />
              <span>{languages.find((l) => l.code === language)?.name || "English"}</span>
            </button>

            {showLanguageDropdown && (
              <ul className="lang-dropdown-menu">
                {languages.map((lang) => (
                  <li key={lang.code}>
                    <button
                      className={language === lang.code ? "active" : ""}
                      onClick={() => selectLanguage(lang.code)}
                    >
                      {lang.name}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
