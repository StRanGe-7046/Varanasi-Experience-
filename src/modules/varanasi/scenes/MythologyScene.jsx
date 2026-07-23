import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export const MythologyScene = () => {
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      const time = state.clock.getElapsedTime();
      groupRef.current.position.y = Math.sin(time * 0.5) * 0.1;
      groupRef.current.rotation.y = time * 0.08;
    }
  });

  const cloudMaterial = new THREE.MeshBasicMaterial({
    color: "#8b5cf6", // Violet glowing cloud
    transparent: true,
    opacity: 0.15,
    wireframe: true
  });

  return (
    <group position={[0, 1.2, -1.5]} ref={groupRef}>
      {/* Dynamic Cosmic Clouds */}
      <mesh material={cloudMaterial} position={[-1.5, 0.5, -2]}>
        <sphereGeometry args={[1.5, 16, 16]} />
      </mesh>
      <mesh material={cloudMaterial} position={[1.5, -0.5, -2.5]}>
        <sphereGeometry args={[1.8, 16, 16]} />
      </mesh>

      {/* Floating Celestial Trident Outline */}
      <group scale={[0.6, 0.6, 0.6]} position={[0, -0.2, 0]}>
        <mesh>
          <cylinderGeometry args={[0.04, 0.04, 3.5, 8]} />
          <meshBasicMaterial color="#a78bfa" wireframe />
        </mesh>
        <mesh position={[0, 1.8, 0]}>
          <coneGeometry args={[0.05, 0.4, 8]} />
          <meshBasicMaterial color="#a78bfa" />
        </mesh>
        <mesh position={[0, 1.3, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.035, 0.035, 0.6, 8]} />
          <meshBasicMaterial color="#a78bfa" wireframe />
        </mesh>
      </group>
    </group>
  );
};

export default MythologyScene;
