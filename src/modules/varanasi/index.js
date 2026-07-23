// Varanasi Module Export
import { historyData } from "./history.js";
import { mythologyData } from "./mythology.js";
import { placesData } from "./places.js";
import { utilitiesData } from "./utilities.js";
import { translationsData } from "./translations.js";
import { GangaWaterShader, AartiFireShader, IncenseSmokeShader } from "./shaders.js";

// Import Page UI components
import HomePage from "./pages/HomePage.jsx";
import HistoryPage from "./pages/HistoryPage.jsx";
import MythologyPage from "./pages/MythologyPage.jsx";
import SpiritualityPage from "./pages/SpiritualityPage.jsx";
import PlacesPage from "./pages/PlacesPage.jsx";
import AartiPage from "./pages/AartiPage.jsx";
import CulturePage from "./pages/CulturePage.jsx";
import UtilityPage from "./pages/UtilityPage.jsx";
import GalleryPage from "./pages/GalleryPage.jsx";

// Import 3D WebGL scenes
import HomeScene from "./scenes/HomeScene.jsx";
import HistoryScene from "./scenes/HistoryScene.jsx";
import MythologyScene from "./scenes/MythologyScene.jsx";
import SpiritualityScene from "./scenes/SpiritualityScene.jsx";
import PlacesScene from "./scenes/PlacesScene.jsx";
import AartiScene from "./scenes/AartiScene.jsx";
import CultureScene from "./scenes/CultureScene.jsx";
import GalleryScene from "./scenes/GalleryScene.jsx";

// Import raw data files
import { galleryData } from "./data/gallery.js";
import { cultureData } from "./data/culture.js";

export const VaranasiModule = {
  id: "varanasi",
  metadata: {
    name: {
      en: "Varanasi (Kashi)",
      hi: "वाराणसी (काशी)",
      sa: "वाराणसी (काशीराजः)",
      ta: "வாரணாசி (காசி)",
      te: "వారణాసి (కాశీ)"
    },
    tagline: {
      en: "The Spiritual Heart of India",
      hi: "भारत का आध्यात्मिक हृदय",
      sa: "भारतस्य आध्यात्मिकहृदयम्",
      ta: "இந்தியாவின் ஆன்மீக இதயம்",
      te: "భారతదేశ आध्यात्मिक హృదయం"
    },
    themeColors: {
      primary: "#d97706",    // Sandstone Gold
      secondary: "#b45309",  // Deep Terracotta
      tertiary: "#9a3412",   // Ganga Copper
      accent: "#f59e0b",     // Temple Brass
      darkBg: "#0f0702"      // Spiritual Twilight
    }
  },
  
  // Data lists
  history: historyData,
  mythology: mythologyData,
  places: placesData,
  utilities: utilitiesData,
  translations: translationsData,
  galleryData: galleryData,
  cultureData: cultureData,
  
  // Custom shaders
  shaders: {
    GangaWaterShader,
    AartiFireShader,
    IncenseSmokeShader
  },

  // Dynamic UI Page mounts
  pages: {
    home: HomePage,
    history: HistoryPage,
    mythology: MythologyPage,
    spirituality: SpiritualityPage,
    places: PlacesPage,
    aarti: AartiPage,
    culture: CulturePage,
    utilities: UtilityPage,
    gallery: GalleryPage
  },

  // Dynamic 3D Scene mounts
  scenes: {
    home: HomeScene,
    history: HistoryScene,
    mythology: MythologyScene,
    spirituality: SpiritualityScene,
    places: PlacesScene,
    aarti: AartiScene,
    culture: CultureScene,
    utilities: HomeScene, // Uses main water scene as neutral background
    gallery: GalleryScene
  }
};

export default VaranasiModule;
