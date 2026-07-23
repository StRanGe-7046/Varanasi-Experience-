import React, { useEffect, useRef } from "react";
import { useCity } from "../../context/CityContext.jsx";
import { useFrame } from "@react-three/fiber";
import gsap from "gsap";
import * as THREE from "three";

// Lighting setups for each chapter
const LIGHT_PRESETS = {
  home: {
    ambientColor: "#1e0b02",
    ambientIntensity: 0.8,
    dirColor: "#fdba74", // Warm sunrise orange-gold
    dirIntensity: 1.5,
    dirPos: [5, 8, -5],
    pointColor: "#b45309", // Warm sandstone fill
    pointIntensity: 0.8,
    pointPos: [-6, 2, -2]
  },
  history: {
    ambientColor: "#0f0702",
    ambientIntensity: 0.6,
    dirColor: "#fef3c7", // Museum spot light
    dirIntensity: 2.2,
    dirPos: [2, 4, 3],
    pointColor: "#f59e0b",
    pointIntensity: 2.0, // Highlight center Trishul
    pointPos: [0, 0, 1.5]
  },
  mythology: {
    ambientColor: "#060b1e", // Celestial deep blue-purple
    ambientIntensity: 0.6,
    dirColor: "#a78bfa", // Purple-violet stars light
    dirIntensity: 0.8,
    dirPos: [0, 10, -5],
    pointColor: "#f472b6",
    pointIntensity: 0.6,
    pointPos: [2, 3, -2]
  },
  spirituality: {
    ambientColor: "#0c0a09",
    ambientIntensity: 0.4,
    dirColor: "#fef3c7", // Golden beam of focus
    dirIntensity: 1.8,
    dirPos: [0, 5, 0],
    pointColor: "#f59e0b",
    pointIntensity: 1.0,
    pointPos: [0, 0.4, 0.8]
  },
  aarti: {
    ambientColor: "#050200",
    ambientIntensity: 0.2,
    dirColor: "#c2410c", // Deep evening terracotta
    dirIntensity: 0.4,
    dirPos: [-3, 4, -4],
    pointColor: "#ea580c", // High fire embers light
    pointIntensity: 3.0,
    pointPos: [1.2, -1.5, 0.5]
  },
  culture: {
    ambientColor: "#180803",
    ambientIntensity: 0.7,
    dirColor: "#f59e0b", // Sitar brass reflections
    dirIntensity: 1.2,
    dirPos: [3, 4, 2],
    pointColor: "#db2777", // Festive pink fill
    pointIntensity: 0.8,
    pointPos: [-2, 1, -1]
  },
  utilities: {
    ambientColor: "#0a0c10",
    ambientIntensity: 0.8,
    dirColor: "#ffffff",
    dirIntensity: 1.0,
    dirPos: [0, 10, 0],
    pointColor: "#3b82f6",
    pointIntensity: 0.5,
    pointPos: [0, 0, 3]
  },
  gallery: {
    ambientColor: "#0f172a",
    ambientIntensity: 0.6,
    dirColor: "#e2e8f0",
    dirIntensity: 1.2,
    dirPos: [0, 5, 5],
    pointColor: "#f1f5f9",
    pointIntensity: 0.5,
    pointPos: [0, 0, 2]
  }
};

export const LightingManager = () => {
  const { currentRoute } = useCity();
  const ambientRef = useRef();
  const dirLightRef = useRef();
  const pointLightRef = useRef();

  useEffect(() => {
    const preset = LIGHT_PRESETS[currentRoute] || LIGHT_PRESETS.home;

    // Crossfade ambient light
    if (ambientRef.current) {
      gsap.to(ambientRef.current, {
        intensity: preset.ambientIntensity,
        duration: 1.5,
        ease: "power2.out"
      });
      gsap.to(ambientRef.current.color, {
        r: new THREE.Color(preset.ambientColor).r,
        g: new THREE.Color(preset.ambientColor).g,
        b: new THREE.Color(preset.ambientColor).b,
        duration: 1.5,
        ease: "power2.out"
      });
    }

    // Crossfade directional light
    if (dirLightRef.current) {
      gsap.to(dirLightRef.current, {
        intensity: preset.dirIntensity,
        duration: 1.5,
        ease: "power2.out"
      });
      gsap.to(dirLightRef.current.color, {
        r: new THREE.Color(preset.dirColor).r,
        g: new THREE.Color(preset.dirColor).g,
        b: new THREE.Color(preset.dirColor).b,
        duration: 1.5,
        ease: "power2.out"
      });
      gsap.to(dirLightRef.current.position, {
        x: preset.dirPos[0],
        y: preset.dirPos[1],
        z: preset.dirPos[2],
        duration: 1.5,
        ease: "power2.out"
      });
    }

    // Crossfade point light
    if (pointLightRef.current) {
      gsap.to(pointLightRef.current, {
        intensity: preset.pointIntensity,
        duration: 1.5,
        ease: "power2.out"
      });
      gsap.to(pointLightRef.current.color, {
        r: new THREE.Color(preset.pointColor).r,
        g: new THREE.Color(preset.pointColor).g,
        b: new THREE.Color(preset.pointColor).b,
        duration: 1.5,
        ease: "power2.out"
      });
      gsap.to(pointLightRef.current.position, {
        x: preset.pointPos[0],
        y: preset.pointPos[1],
        z: preset.pointPos[2],
        duration: 1.5,
        ease: "power2.out"
      });
    }
  }, [currentRoute]);

  // Handle subtle flickering light during Ganga Aarti
  useFrame((state) => {
    if (currentRoute === "aarti" && pointLightRef.current) {
      // Simulate fire flickering using sine wave noise
      const time = state.clock.getElapsedTime();
      const flicker = Math.sin(time * 25) * Math.cos(time * 12) * 0.4 + 2.8;
      pointLightRef.current.intensity = flicker;
    }
  });

  return (
    <>
      <ambientLight ref={ambientRef} intensity={0.5} color="#100b02" />
      <directionalLight
        ref={dirLightRef}
        position={[5, 8, -5]}
        intensity={1.0}
        color="#fdba74"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight ref={pointLightRef} position={[-6, 2, -2]} intensity={0.8} color="#b45309" />
    </>
  );
};

export default LightingManager;
