import React, { createContext, useContext, useState, useEffect } from "react";
import { getCityModule } from "../modules/index.js";
import { activeAudioEngine } from "../utils/audioEngine.js";

const CityContext = createContext();

export const CityProvider = ({ children }) => {
  const [activeCityId, setActiveCityId] = useState("varanasi");
  const [language, setLanguage] = useState("en");
  const [isAudioMuted, setIsAudioMuted] = useState(true);
  const [activeCity, setActiveCity] = useState(getCityModule("varanasi"));
  const [audioVolume, setAudioVolume] = useState(0.4);

  // Router States
  const [currentRoute, setCurrentRoute] = useState("home");
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Sync route with URL Hash on mount and hashchange
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#/", "") || "home";
      // Validate that the route exists in our museum chapters
      const validRoutes = ["home", "history", "mythology", "spirituality", "places", "aarti", "culture", "utilities", "gallery"];
      const targetRoute = validRoutes.includes(hash) ? hash : "home";
      
      // Trigger cinematic transition
      setIsTransitioning(true);
      
      // Update synthesizer background ambiance drone for the new route
      activeAudioEngine.setRouteAmbiance(targetRoute);

      // Delay actual route state swap to coordinate with WebGL camera travel time
      const timer = setTimeout(() => {
        setCurrentRoute(targetRoute);
        setIsTransitioning(false);
      }, 1000); // 1-second camera sweep delay

      return () => clearTimeout(timer);
    };

    window.addEventListener("hashchange", handleHashChange);
    // Initialize current hash
    handleHashChange();

    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // Programmatic navigation function
  const navigateTo = (route) => {
    // Avoid double triggering
    if (isTransitioning) return;
    
    // Play transition chime
    activeAudioEngine.playBell();
    
    // Set hash to trigger listener
    window.location.hash = `#/${route}`;
  };

  // Update resolved city module whenever activeCityId changes
  useEffect(() => {
    const cityModule = getCityModule(activeCityId);
    setActiveCity(cityModule);
    
    // Apply theme colors globally via CSS Variables
    if (cityModule && cityModule.metadata && cityModule.metadata.themeColors) {
      const colors = cityModule.metadata.themeColors;
      const root = document.documentElement;
      root.style.setProperty("--color-primary", colors.primary);
      root.style.setProperty("--color-secondary", colors.secondary);
      root.style.setProperty("--color-tertiary", colors.tertiary);
      root.style.setProperty("--color-accent", colors.accent);
      root.style.setProperty("--color-dark-bg", colors.darkBg);
    }
  }, [activeCityId]);

  // Translation helper function
  const t = (key) => {
    if (!activeCity) return "";
    const moduleTranslations = activeCity.translations[language] || activeCity.translations["en"];
    
    // Check if key is nested e.g., 'placesFilters.all'
    if (key.includes(".")) {
      const parts = key.split(".");
      let val = moduleTranslations;
      for (const part of parts) {
        if (val && val[part] !== undefined) {
          val = val[part];
        } else {
          return key; // Fallback to raw key
        }
      }
      return val;
    }

    return moduleTranslations[key] !== undefined ? moduleTranslations[key] : key;
  };

  // Helper to translate arbitrary multilingual objects, e.g. { en: "Hello", hi: "नमस्ते" }
  const translateObj = (multilingualObj) => {
    if (!multilingualObj) return "";
    return multilingualObj[language] || multilingualObj["en"] || "";
  };

  return (
    <CityContext.Provider
      value={{
        activeCityId,
        setActiveCityId,
        language,
        setLanguage,
        isAudioMuted,
        setIsAudioMuted,
        activeCity,
        audioVolume,
        setAudioVolume,
        currentRoute,
        isTransitioning,
        navigateTo,
        t,
        translateObj
      }}
    >
      {children}
    </CityContext.Provider>
  );
};

export const useCity = () => {
  const context = useContext(CityContext);
  if (!context) {
    throw new Error("useCity must be used within a CityProvider");
  }
  return context;
};
