import React, { useState, useEffect } from "react";
import { CityProvider, useCity } from "./context/CityContext.jsx";
import { MainCanvas } from "./components/engine/MainCanvas.jsx";
import { Navbar } from "./components/Navbar.jsx";
import { activeAudioEngine } from "./utils/audioEngine.js";
import { Compass, Volume2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Lenis from "lenis";

const MainLayout = () => {
  const { t, translateObj, activeCity, currentRoute, isTransitioning, isAudioMuted, setIsAudioMuted } = useCity();
  const [showAudioConsent, setShowAudioConsent] = useState(true);

  // Initialize Lenis Smooth Scroll for page overlays
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
    });

    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  const handleConsent = (consent) => {
    setShowAudioConsent(false);
    if (consent) {
      setIsAudioMuted(false);
      activeAudioEngine.setMute(false);
      activeAudioEngine.playBell();
    }
  };

  // Resolve the active UI page component based on the current routing route
  const ActivePageUI = activeCity.pages[currentRoute] || activeCity.pages.home;

  return (
    <div className="experience-wrapper">
      {/* PERSISTENT SINGLE WEBGL CANVAS ENGINE */}
      <MainCanvas />

      {/* Global transparent Navbar */}
      <Navbar />

      {/* Immersive Audio Consent Modal */}
      {showAudioConsent && (
        <div className="audio-consent-overlay">
          <div className="audio-consent-card">
            <Compass size={48} className="conch-glow-icon spin-slow" />
            <h3>Heritage Digital Museum</h3>
            <p>
              Step into an immersive auditory journey. Enable synthesized temple bells, conch shells, and background chanting drones.
            </p>
            <div className="consent-btns">
              <button className="consent-btn primary" onClick={() => handleConsent(true)}>
                <Volume2 size={16} />
                <span>Enable Sound</span>
              </button>
              <button className="consent-btn secondary" onClick={() => handleConsent(false)}>
                Mute
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DYNAMIC MUSEUM CHAPTER OVERLAYS WITH SEAMLESS CROSS-FADES */}
      <div className="museum-viewports">
        <AnimatePresence mode="wait">
          {!isTransitioning && (
            <motion.div
              key={currentRoute}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="chapter-page-container"
            >
              <ActivePageUI />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Cinematic Transition Overlay (fades screen to sandstone gold hum on transitions) */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.15 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="camera-travel-overlay"
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  return (
    <CityProvider>
      <MainLayout />
    </CityProvider>
  );
}
