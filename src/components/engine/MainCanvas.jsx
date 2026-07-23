import React from "react";
import { Canvas } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import CameraManager from "./CameraManager.jsx";
import LightingManager from "./LightingManager.jsx";
import SceneManager from "./SceneManager.jsx";

export const MainCanvas = () => {
  return (
    <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100vh", zIndex: -1, background: "radial-gradient(circle at top, #150902 0%, #020100 100%)" }}>
      <Canvas camera={{ fov: 45, near: 0.1, far: 100 }} shadows>
        {/* Persistent Camera coordinator */}
        <CameraManager />

        {/* Dynamic Light presets */}
        <LightingManager />

        {/* Dynamically swaps 3D models for active route/city */}
        <SceneManager />
        
        {/* Ambient starry backdrop */}
        <Stars radius={60} depth={20} count={350} factor={4} saturation={0.5} fade speed={1.5} />
      </Canvas>
    </div>
  );
};

export default MainCanvas;
