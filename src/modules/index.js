import { VaranasiModule } from "./varanasi/index.js";
import React from "react";

// Central registry of all heritage cities in the "Indian Heritage Platform"
export const cityModules = {
  varanasi: VaranasiModule,
  // Scalability Demo: Ayodhya mirrors the exact same page & scene schema structure using plain JS elements to compile in Vite without .jsx renames
  ayodhya: {
    id: "ayodhya",
    metadata: {
      name: {
        en: "Ayodhya (Saket)",
        hi: "अयोध्या (साकेत)",
        sa: "अयोध्या (साकेतम्)",
        ta: "அயோத்தி",
        te: "అయోధ్య"
      },
      tagline: {
        en: "The Land of Maryada Purushottam Ram",
        hi: "मर्यादा पुरुषोत्तम राम की पावन भूमि",
        sa: "रामचन्द्रस्य जन्मभूमिः",
        ta: "ஸ்ரீ ராமரின் புனித பூమి",
        te: "శ్రీరాముని పవిత్ర జన్మభూమి"
      },
      themeColors: {
        primary: "#ea580c",    // Saffron Gold
        secondary: "#c2410c",  // Saffron Crimson
        tertiary: "#7c2d12",   // Sarayu Clay
        accent: "#f97316",     // Golden Sun
        darkBg: "#0d0400"      // Saffron Twilight
      }
    },
    history: [
      {
        id: "mythological-ramayana",
        title: { en: "Ramayana Era", hi: "रामायण काल" },
        period: { en: "Treta Yuga", hi: "त्रेता युग" },
        description: { en: "Founded by Manu, capital of Kosala Kingdom and birthplace of Lord Sri Rama.", hi: "मनु द्वारा स्थापित, कोसल साम्राज्य की राजधानी और भगवान श्री राम की जन्मभूमि।" },
        keyRulers: { en: "King Dasharatha & King Sri Rama", hi: "राजा दशरथ एवं राजा श्री राम" },
        culturalImpact: { en: "Establishment of Ramrajya principles (righteous governance).", hi: "रामराज्य के सिद्धांतों की स्थापना।" }
      }
    ],
    mythology: [
      {
        id: "sarayu-descent",
        title: { en: "Sarayu River Sanctity", hi: "सरयू नदी की पवित्रता" },
        subtitle: { en: "Ramayana References", hi: "रामायण संदर्भ" },
        description: { en: "The sacred Sarayu river is the witness of Lord Rama's entire earthly avatar and his final return to Vaikuntha.", hi: "पवित्र सरयू नदी भगवान राम के संपूर्ण भूलोक अवतार और वैकुंठ गमन की साक्षी है।" }
      }
    ],
    places: [
      {
        id: "shri-ram-janmabhoomi",
        name: { en: "Shri Ram Janmabhoomi Mandir", hi: "श्री राम जन्मभूमि मंदिर" },
        tagline: { en: "Grand Temple of Lord Rama", hi: "भगवान राम का भव्य मंदिर" },
        location: "Ayodhya, UP",
        googleMaps: "https://maps.app.goo.gl/Ayodhya_Ram_Mandir",
        distanceFromJunction: "2.0 km",
        timings: "06:30 AM - 10:00 PM",
        bestTime: "Ram Navami; early mornings",
        entryFee: "Free",
        photography: "Prohibited inside",
        crowdLevel: "Very High",
        festivals: "Ram Navami, Diwali (Deepotsav)",
        audioGuide: { url: "", duration: "10 mins", chapters: [] },
        importance: { en: "The birthplace of Lord Rama, representing the core spiritual ideals of Dharma.", hi: "भगवान राम की जन्मभूमि, जो धर्म के मूल आध्यात्मिक आदर्शों का प्रतिनिधित्व करती है।" },
        history: { en: "A site of historical devotion and grand revival in modern architecture.", hi: "चिरकालीन भक्ति and आधुनिक वास्तुकला में इसके भव्य पुनरुद्धार का स्थल।" },
        itinerary: { en: "Take a dip in Sarayu → Visit Hanuman Garhi → Proceed to Shri Ram Janmabhoomi.", hi: "सरयू में स्नान करें → हनुमान गढ़ी के दर्शन करें → श्री राम जन्मभूमि दर्शन के लिए आगे बढ़ें।" }
      }
    ],
    utilities: [
      {
        category: "administration",
        name: { en: "Ayodhya District Administration", hi: "अयोध्या जिला प्रशासन" },
        department: "Revenue & General Administration",
        website: "https://ayodhya.nic.in",
        email: "dmayo@nic.in",
        phone: "05278-222001",
        mobile: "9454417565",
        emergency: "1076",
        workingHours: "10:00 AM - 05:00 PM",
        address: "District Collectorate, Civil Lines, Ayodhya, UP - 224001",
        googleMaps: "",
        services: ["Law and order", "Tourism oversight"]
      }
    ],
    translations: {
      en: {
        heroTitle: "अयोध्या | AYODHYA",
        heroSubtitle: "The Land of Dharma • Sacred Abode of Sri Rama",
        exploreBtn: "Begin Spiritual Journey",
        navHistory: "History",
        navMythology: "Mythology",
        navPlaces: "Sacred Places",
        navAarti: "Ganga Aarti",
        navUtilities: "City Utilities",
        soundOn: "Sound On",
        soundOff: "Sound Off",
        selectLang: "Language",
        rudrakshaTimeline: "Ayodhya Timeline",
        rudrakshaInstruct: "Explore the historical eras of Saket/Ayodhya.",
        keyRulers: "Key Rulers",
        culturalImpact: "Cultural Impact"
      },
      hi: {
        heroTitle: "अयोध्या | AYODHYA",
        heroSubtitle: "धर्म की पावन भूमि • श्री राम का दिव्य धाम",
        exploreBtn: "आध्यात्मिक यात्रा प्रारंभ करें",
        navHistory: "इतिहास",
        navMythology: "पौराणिक कथाएँ",
        navPlaces: "पवित्र स्थल",
        navAarti: "सरयू आरती",
        navUtilities: "नगर सेवाएँ",
        soundOn: "ध्वनि चालू",
        soundOff: "ध्वनि बंद",
        selectLang: "भाषा",
        rudrakshaTimeline: "अयोध्या कालक्रम",
        rudrakshaInstruct: "साकेत/अयोध्या के ऐतिहासिक कालक्रम के बारे में जानें।",
        keyRulers: "शासक",
        culturalImpact: "प्रभाव"
      }
    },
    shaders: {},
    
    // Page UI Mounts using plain JS element creators to prevent JSX build errors in plain JS files
    pages: {
      home: () => React.createElement("div", { className: "page-overlay text-center flex flex-col justify-center items-center" },
        React.createElement("h1", { className: "hero-title" }, "अयोध्या | AYODHYA"),
        React.createElement("p", { className: "hero-subtitle" }, "The Land of Dharma • Sacred Abode of Sri Rama"),
        React.createElement("div", { className: "audio-consent-card", style: { marginTop: "40px" } },
          React.createElement("h3", null, "Chapter Under Construction"),
          React.createElement("p", null, "The Ayodhya museum module is currently being compiled. Switch back to Kashi (Varanasi) in the navigation bar to experience the full WebGL tour.")
        )
      ),
      history: () => React.createElement("div", { className: "page-overlay" }, React.createElement("h2", null, "Ayodhya Timeline")),
      mythology: () => React.createElement("div", { className: "page-overlay" }, React.createElement("h2", null, "Ayodhya Mythology")),
      spirituality: () => React.createElement("div", { className: "page-overlay" }, React.createElement("h2", null, "Ayodhya Meditation")),
      places: () => React.createElement("div", { className: "page-overlay" }, React.createElement("h2", null, "Ayodhya Sacred Places")),
      aarti: () => React.createElement("div", { className: "page-overlay" }, React.createElement("h2", null, "Sarayu Aarti")),
      culture: () => React.createElement("div", { className: "page-overlay" }, React.createElement("h2", null, "Ayodhya Culture")),
      utilities: () => React.createElement("div", { className: "page-overlay" }, React.createElement("h2", null, "Ayodhya Utilities")),
      gallery: () => React.createElement("div", { className: "page-overlay" }, React.createElement("h2", null, "Ayodhya Gallery"))
    },

    // 3D Scene Mounts
    scenes: {
      home: () => React.createElement("group", null,
        React.createElement("mesh", null,
          React.createElement("sphereGeometry", { args: [0.5, 16, 16] }),
          React.createElement("meshBasicMaterial", { color: "#ea580c", wireframe: true })
        )
      ),
      history: () => null,
      mythology: () => null,
      spirituality: () => null,
      places: () => null,
      aarti: () => null,
      culture: () => null,
      utilities: () => null,
      gallery: () => null
    }
  }
};

export const getCityModule = (cityId) => {
  return cityModules[cityId] || cityModules.varanasi;
};
