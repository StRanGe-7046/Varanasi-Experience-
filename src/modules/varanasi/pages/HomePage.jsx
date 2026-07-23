import React, { useState, useEffect, useRef } from "react";
import { useCity } from "../../../context/CityContext.jsx";
import { activeAudioEngine } from "../../../utils/audioEngine.js";
import { Compass, Play, Sun, X } from "lucide-react";

export const HomePage = () => {
  const { t, navigateTo, language } = useCity();
  const [isFilmPlaying, setIsFilmPlaying] = useState(false);
  const videoRef = useRef(null);

  const handleExplore = () => {
    activeAudioEngine.playBell();
    navigateTo("history");
  };

  const handleWatchFilmClick = () => {
    activeAudioEngine.playConch(); // Blow conch on video play!
    setIsFilmPlaying(true);
  };

  const handleCloseFilm = () => {
    activeAudioEngine.playBell();
    setIsFilmPlaying(false);
  };

  // Autoplay control with sound fallback
  useEffect(() => {
    if (isFilmPlaying && videoRef.current) {
      videoRef.current.muted = false;
      videoRef.current.volume = 0.55;
      const playPromise = videoRef.current.play();
      
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          console.warn("Autoplay with audio blocked. Retrying with mute fallback:", error);
          // Fallback to muted autoplay if browser blocks audio
          if (videoRef.current) {
            videoRef.current.muted = true;
            videoRef.current.play();
          }
        });
      }
    }
  }, [isFilmPlaying]);

  const stats = [
    { value: t("statHistoryVal"), label: t("statHistoryTitle") },
    { value: t("statGhatsVal"), label: t("statGhatsTitle") },
    { value: t("statJyotirlingasVal"), label: t("statJyotirlingasTitle") },
    { value: t("statEnergyVal"), label: t("statEnergyTitle") }
  ];

  return (
    <div 
      className={`page-overlay home-page-overlay premium-home-layout ${isFilmPlaying ? "film-active" : ""}`}
      style={{ 
        backgroundImage: !isFilmPlaying ? "url('/assets/images/film_thumbnail.jpg')" : "none",
        backgroundSize: "cover",
        backgroundPosition: "center",
        transition: "background 0.5s ease"
      }}
    >
      {/* 🎥 In-Place Background HTML5 Video Player with audio */}
      {isFilmPlaying && (
        <div className="home-in-place-video-bg">
          <video
            ref={videoRef}
            src="https://assets.mixkit.co/videos/preview/mixkit-glowing-diyas-floating-on-water-43283-large.mp4"
            loop
            playsInline
            className="home-video-player-element"
          />
        </div>
      )}

      {/* Floating Exit Film Button (Only visible during play) */}
      {isFilmPlaying && (
        <button className="exit-film-btn saffron-glow-btn" onClick={handleCloseFilm}>
          <X size={16} />
          <span>{language === "hi" ? "वापस आएं" : "Return to Kashi"}</span>
        </button>
      )}

      {/* Main Home Overlays (Faded out when video is active) */}
      <div className={`home-left-column home-fade-el ${isFilmPlaying ? "faded-out" : ""}`}>
        <span className="hero-pretitle font-serif">ETERNAL • SACRED • TIMELESS</span>
        <h1 className="hero-title main-heading-aesthetic">
          The Eternal Soul of <span className="highlight-peach">Banaras</span>
        </h1>
        <p className="hero-subtitle tagline-text-aesthetic">
          {t("heroTagline")}
        </p>
        
        {/* Double Action CTA Buttons */}
        <div className="double-cta-row">
          <button className="hero-explore-btn saffron-glow-btn" onClick={handleExplore}>
            <span>{t("exploreBtn")}</span>
            <div className="btn-glow"></div>
          </button>
          
          <button className="watch-film-btn" onClick={handleWatchFilmClick}>
            <div className="play-icon-circle">
              <Play size={14} fill="#fff" />
            </div>
            <span>{t("watchFilmBtn")}</span>
          </button>
        </div>

        {/* Statistics Grid */}
        <div className="stats-horizontal-grid">
          {stats.map((stat, idx) => (
            <div key={idx} className="stat-node">
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom utilities (Fades out when video is active) */}
      <div className={`home-bottom-row home-fade-el ${isFilmPlaying ? "faded-out" : ""}`}>
        <div className="bottom-left-brand-motto">
          <Compass size={16} className="gold-icon spin-slow" />
          <span>{t("kashiNeverEnds")}</span>
        </div>

        <div className="bottom-right-weather-socials">
          <div className="weather-pill">
            <Sun size={14} className="sun-pulse-icon" />
            <span>28° C • {t("weatherLocation")}</span>
          </div>
          <div className="social-links-footer">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/>
                <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
