import React from "react";

export const AnimatedHistoryCharacter = ({ eraId }) => {
  const renderCharacter = () => {
    switch (eraId) {
      case "mythological":
        return (
          <svg className="svg-character-canvas" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="shivaGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* Background Halo */}
            <circle cx="200" cy="200" r="160" fill="url(#shivaGlow)" className="halo-glow" />
            
            {/* Trishul Outline */}
            <g className="trishul-svg-group">
              {/* Central Prong */}
              <path d="M200,80 L200,320" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
              <path d="M194,80 L200,50 L206,80 Z" fill="#f59e0b" />
              
              {/* Crossbar & Crescent Prongs */}
              <path d="M140,140 Q200,200 260,140" fill="none" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
              <path d="M136,140 L140,120 L146,140 Z" fill="#f59e0b" />
              <path d="M254,140 L260,120 L266,140 Z" fill="#f59e0b" />
              
              {/* Damru */}
              <path d="M180,210 L220,210 L180,240 L220,240 Z" fill="#78350f" stroke="#f59e0b" strokeWidth="2" />
              
              {/* Coiled Serpent */}
              <path d="M185,260 C170,250 170,230 200,225 C230,220 220,200 205,190" fill="none" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" className="snake-wiggle" />
            </g>

            {/* Glowing Third Eye */}
            <ellipse cx="200" cy="120" rx="10" ry="6" fill="#ef4444" className="third-eye-blink" />
            <line x1="200" y1="110" x2="200" y2="130" stroke="#f59e0b" strokeWidth="2" />

            {/* Floating Sparks */}
            <circle cx="160" cy="180" r="3" fill="#f59e0b" className="spark particle-1" />
            <circle cx="240" cy="220" r="2.5" fill="#fef3c7" className="spark particle-2" />
            <circle cx="180" cy="260" r="3.5" fill="#f59e0b" className="spark particle-3" />
          </svg>
        );

      case "vedic":
        return (
          <svg className="svg-character-canvas" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="fireGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ea580c" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* Meditating Rishi Silhouette */}
            <g className="rishi-silhouette">
              {/* Head / Aura */}
              <circle cx="200" cy="140" r="22" fill="#d97706" />
              <path d="M200,105 L200,115 M180,115 L190,122 M220,115 L210,122" stroke="#ea580c" strokeWidth="2" className="meditate-halo" />
              
              {/* Torso & Crossed Legs */}
              <path d="M165,220 C165,175 235,175 235,220 L245,260 C235,275 165,275 155,260 Z" fill="#78350f" />
              <path d="M140,260 C150,230 250,230 260,260 C250,280 150,280 140,260 Z" fill="#92400e" stroke="#ea580c" strokeWidth="2" />
            </g>

            {/* Fire Pit (Havan Kund) */}
            <path d="M160,300 L240,300 L220,330 L180,330 Z" fill="#451a03" stroke="#ea580c" strokeWidth="2" />
            <circle cx="200" cy="315" r="30" fill="url(#fireGlow)" />
            
            {/* Flickering Flames */}
            <path d="M190,300 Q200,240 205,270 Q215,250 210,300 Z" fill="#ea580c" className="fire-flicker-1" />
            <path d="M195,300 Q200,260 198,280 Q205,265 205,300 Z" fill="#f97316" className="fire-flicker-2" />

            {/* Rising Smoke Particles */}
            <circle cx="195" cy="230" r="4" fill="rgba(255,255,255,0.15)" className="smoke smoke-1" />
            <circle cx="208" cy="190" r="5" fill="rgba(255,255,255,0.12)" className="smoke smoke-2" />
            <circle cx="200" cy="150" r="6" fill="rgba(255,255,255,0.08)" className="smoke smoke-3" />
          </svg>
        );

      case "buddhist":
        return (
          <svg className="svg-character-canvas" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="buddhaAura" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#d97706" stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* Bodhi Tree Branches in background */}
            <path d="M100,180 Q150,110 200,140 Q250,110 300,180" fill="none" stroke="#1e293b" strokeWidth="4" />
            <path d="M130,150 C100,120 160,80 200,105 C240,80 300,120 270,150" fill="none" stroke="#334155" strokeWidth="2" strokeDasharray="4 4" />

            {/* Rotating Dharmachakra behind Buddha's Head */}
            <g className="dharmachakra-spin">
              <circle cx="200" cy="160" r="45" fill="none" stroke="#fbbf24" strokeWidth="2" strokeDasharray="3 3" />
              <circle cx="200" cy="160" r="35" fill="none" stroke="#fbbf24" strokeWidth="3" />
              <circle cx="200" cy="160" r="8" fill="#fbbf24" />
              {/* 8 spokes */}
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, idx) => (
                <line
                  key={idx}
                  x1="200"
                  y1="160"
                  x2={200 + 35 * Math.cos((angle * Math.PI) / 180)}
                  y2={160 + 35 * Math.sin((angle * Math.PI) / 180)}
                  stroke="#fbbf24"
                  strokeWidth="2"
                />
              ))}
            </g>

            {/* Meditating Buddha Silhouette */}
            <circle cx="200" cy="160" r="60" fill="url(#buddhaAura)" />
            <g className="buddha-silhouette">
              {/* Ushnisha (top knot) */}
              <circle cx="200" cy="120" r="6" fill="#451a03" />
              {/* Head */}
              <circle cx="200" cy="135" r="16" fill="#451a03" />
              {/* Body / Robe */}
              <path d="M170,210 C170,170 230,170 230,210 L238,250 C220,265 180,265 162,250 Z" fill="#78350f" />
              <path d="M150,250 C160,225 240,225 250,250 L250,255 C230,270 170,270 150,255 Z" fill="#451a03" stroke="#fbbf24" strokeWidth="1.5" />
            </g>
            
            {/* Drifting Leaves */}
            <path d="M120,110 C110,115 112,125 125,120 C130,115 125,110 120,110 Z" fill="#047857" className="leaf-fall leaf-1" />
            <path d="M280,100 C270,105 272,115 285,110 C290,105 285,100 280,100 Z" fill="#047857" className="leaf-fall leaf-2" />
          </svg>
        );

      case "medieval":
        return (
          <svg className="svg-character-canvas" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="templeGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* Temple Archway Pillars */}
            <path d="M110,340 L110,120 Q200,90 290,120 L290,340" fill="none" stroke="#78350f" strokeWidth="4" />
            <path d="M90,340 L310,340" stroke="#78350f" strokeWidth="8" strokeLinecap="round" />
            <circle cx="200" cy="180" r="100" fill="url(#templeGlow)" />

            {/* Adi Shankara Scholar Silhouette */}
            <g className="scholar-silhouette">
              {/* Head */}
              <circle cx="200" cy="170" r="18" fill="#451a03" />
              {/* Danda (staff) */}
              <line x1="165" y1="130" x2="165" y2="340" stroke="#d97706" strokeWidth="3" strokeLinecap="round" />
              {/* Torso & Scroll */}
              <path d="M175,230 C175,190 225,190 225,230 L230,300 C210,310 190,310 170,300 Z" fill="#78350f" />
              {/* Palm Leaf Manuscript Scroll */}
              <path d="M185,250 L235,255 L235,263 L185,258 Z" fill="#fef3c7" stroke="#d97706" strokeWidth="1" />
            </g>

            {/* Rising Sanskrit Letters */}
            <text x="140" y="220" fill="rgba(245, 158, 11, 0.4)" fontSize="20" fontFamily="serif" className="sanskrit-float letter-1">ॐ</text>
            <text x="250" y="200" fill="rgba(245, 158, 11, 0.4)" fontSize="22" fontFamily="serif" className="sanskrit-float letter-2">अ</text>
            <text x="180" y="140" fill="rgba(245, 158, 11, 0.4)" fontSize="18" fontFamily="serif" className="sanskrit-float letter-3">म</text>
          </svg>
        );

      case "maratha":
        return (
          <svg className="svg-character-canvas" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="shivlingGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* Waving Maratha Flag Silhouette */}
            <g className="maratha-flag-group">
              <line x1="120" y1="100" x2="120" y2="340" stroke="#d97706" strokeWidth="4" />
              {/* Swallowtail shape */}
              <path d="M120,110 L240,140 L210,165 L240,190 L120,200 Z" fill="#ea580c" className="flag-wave" />
            </g>

            {/* Queen Ahilyabai Holkar Silhouette */}
            <g className="queen-silhouette">
              {/* Saree Veil / Head */}
              <path d="M185,175 C185,150 215,150 215,175 L225,230 L175,230 Z" fill="#451a03" />
              <circle cx="200" cy="175" r="12" fill="#78350f" />
              {/* Body */}
              <path d="M170,230 C170,200 230,200 230,230 L235,320 C220,330 180,330 165,320 Z" fill="#92400e" stroke="#ea580c" strokeWidth="1.5" />
            </g>

            {/* Glowing Shivling in Hands */}
            <circle cx="200" cy="225" r="30" fill="url(#shivlingGlow)" className="ling-pulse" />
            <g className="shivling-svg" transform="translate(193, 212) scale(0.65)">
              <rect x="5" y="10" width="10" height="15" rx="5" fill="#1e293b" stroke="#f59e0b" strokeWidth="2" />
              <path d="M0,25 L20,25 L18,29 L2,29 Z" fill="#1e293b" stroke="#f59e0b" strokeWidth="2" />
            </g>
          </svg>
        );

      case "modern":
      default:
        return (
          <svg className="svg-character-canvas" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* Ganga River Sunset Sun */}
            <circle cx="200" cy="180" r="50" fill="url(#sunGlow)" />
            <circle cx="200" cy="180" r="25" fill="#f59e0b" className="sun-pulsate" />

            {/* Scholar Silhouette (Kabir/Tulsidas on riverbank steps) */}
            <g className="modern-scholar-silhouette">
              {/* Head */}
              <circle cx="160" cy="220" r="15" fill="#3b1702" />
              {/* Torso */}
              <path d="M135,270 C135,240 185,240 185,270 L190,320 L130,320 Z" fill="#78350f" />
              {/* String Instrument (Veena/Ektara) */}
              <line x1="140" y1="190" x2="185" y2="290" stroke="#d97706" strokeWidth="3" strokeLinecap="round" />
              <circle cx="185" cy="290" r="8" fill="#d97706" />
            </g>

            {/* River steps (Ghat Stairs) */}
            <path d="M100,320 L300,320 L290,340 L110,340 Z" fill="#1e293b" />
            
            {/* Waving Ganga Water ripples at bottom */}
            <path d="M80,350 Q140,340 200,350 Q260,360 320,350" fill="none" stroke="#0284c7" strokeWidth="3" className="water-wave-1" />
            <path d="M80,365 Q140,375 200,365 Q260,355 320,365" fill="none" stroke="#38bdf8" strokeWidth="2" className="water-wave-2" />
          </svg>
        );
    }
  };

  return (
    <div className="history-animated-character-container">
      {renderCharacter()}
    </div>
  );
};

export default AnimatedHistoryCharacter;
