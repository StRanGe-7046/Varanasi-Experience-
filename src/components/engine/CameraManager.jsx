import React, { useEffect, useRef } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import { useCity } from "../../context/CityContext.jsx";
import gsap from "gsap";
import * as THREE from "three";

// Map of camera positions, lookAt targets, and FOVs for each digital museum page/route
const CAMERA_PRESETS = {
  home: {
    pos: [0, 1.0, 5.5],
    target: [0, -1.0, 0],
    fov: 45
  },
  history: {
    // Center camera on Trishul at coordinates [0, 0, 0]
    pos: [0, 0, 3.6],
    target: [0, 0, 0],
    fov: 45
  },
  mythology: {
    // Look upwards towards the celestial clouds and Mount Kailash silhouette
    pos: [0, 1.5, 4.8],
    target: [0, 1.6, -1],
    fov: 48
  },
  spirituality: {
    // Serene closeup level shot of the central Shivling
    pos: [0, 0.2, 2.5],
    target: [0, 0.1, 0],
    fov: 38
  },
  places: {
    // Overhead map-like look targeting landmark grid nodes
    pos: [0, 2.2, 6.0],
    target: [0, -1.4, 0],
    fov: 50
  },
  aarti: {
    // Dramatic low angle focusing on the right side where water fire reflects
    pos: [-1.0, -0.6, 4.0],
    target: [1.0, -1.2, 0],
    fov: 42
  },
  culture: {
    pos: [1.2, 0.5, 3.8],
    target: [-0.4, 0, 0],
    fov: 45
  },
  utilities: {
    // Very distant and high, minimal movement to stay out of the way of text
    pos: [0, 3.5, 7.0],
    target: [0, -2.0, 0],
    fov: 55
  },
  gallery: {
    // Straight-on framing for floating canvas frames
    pos: [0, 0, 4.2],
    target: [0, 0, 0],
    fov: 42
  }
};

export const CameraManager = () => {
  const { currentRoute } = useCity();
  const { camera } = useThree();
  
  // Track lookAt targets using a 3D Vector
  const currentTarget = useRef(new THREE.Vector3(0, -1.0, 0));
  const gsapCtx = useRef(null);

  useEffect(() => {
    const preset = CAMERA_PRESETS[currentRoute] || CAMERA_PRESETS.home;

    // Clean up any ongoing animations
    if (gsapCtx.current) gsapCtx.current.kill();

    // GSAP camera transitions
    gsapCtx.current = gsap.timeline();

    // Interpolate FOV
    gsapCtx.current.to(camera, {
      fov: preset.fov,
      duration: 1.2,
      ease: "power2.inOut",
      onUpdate: () => camera.updateProjectionMatrix()
    });

    // Interpolate Camera positions
    gsapCtx.current.to(camera.position, {
      x: preset.pos[0],
      y: preset.pos[1],
      z: preset.pos[2],
      duration: 1.5,
      ease: "power2.inOut"
    }, 0);

    // Interpolate LookAt targets
    gsapCtx.current.to(currentTarget.current, {
      x: preset.target[0],
      y: preset.target[1],
      z: preset.target[2],
      duration: 1.5,
      ease: "power2.inOut"
    }, 0);

    return () => {
      if (gsapCtx.current) gsapCtx.current.kill();
    };
  }, [currentRoute, camera]);

  // Frame loop to enforce target looking on update
  useFrame(() => {
    camera.lookAt(currentTarget.current);
  });

  return null;
};

export default CameraManager;
