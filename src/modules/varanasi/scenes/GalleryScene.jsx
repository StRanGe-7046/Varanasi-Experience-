import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export const GalleryScene = () => {
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      const time = state.clock.getElapsedTime();
      groupRef.current.position.y = Math.sin(time * 0.5) * 0.08;
      // Sway back and forth
      groupRef.current.rotation.y = Math.sin(time * 0.2) * 0.15;
    }
  });

  const borderMat = new THREE.MeshStandardMaterial({
    color: "#d97706",
    roughness: 0.2,
    metalness: 0.8
  });

  const canvasMat = new THREE.MeshStandardMaterial({
    color: "#1c1917",
    roughness: 0.9
  });

  const frames = [
    { pos: [-1.6, 0.4, -0.8], rot: [0, 0.4, 0] },
    { pos: [1.6, 0.4, -0.8], rot: [0, -0.4, 0] },
    { pos: [0, -0.6, -1.0], rot: [0, 0, 0] }
  ];

  return (
    <group ref={groupRef}>
      {frames.map((frame, i) => (
        <group key={i} position={frame.pos} rotation={frame.rot}>
          {/* Frame border */}
          <mesh material={borderMat} castShadow>
            <boxGeometry args={[1.6, 1.0, 0.08]} />
          </mesh>
          {/* Internal canvas */}
          <mesh position={[0, 0, 0.01]} material={canvasMat}>
            <boxGeometry args={[1.45, 0.85, 0.08]} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

export default GalleryScene;
