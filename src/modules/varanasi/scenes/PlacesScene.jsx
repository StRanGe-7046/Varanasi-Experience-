import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export const PlacesScene = () => {
  const mapRef = useRef();

  useFrame((state) => {
    if (mapRef.current) {
      // Very slow constant rotation
      mapRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
    }
  });

  const nodeMaterial = new THREE.MeshStandardMaterial({
    color: "#f59e0b",
    roughness: 0.1,
    metalness: 0.8
  });

  const ringMaterial = new THREE.MeshBasicMaterial({
    color: "#d97706",
    transparent: true,
    opacity: 0.2,
    wireframe: true
  });

  // Circle array of landmark node stubs
  const nodes = [
    { pos: [0, -1.2, -1.5] },  // Kashi Vishwanath
    { pos: [-1.8, -1.2, 0.5] }, // Dashashwamedh
    { pos: [1.8, -1.2, 0.5] },  // Sarnath
    { pos: [0, -1.2, 2.0] }     // Manikarnika
  ];

  return (
    <group ref={mapRef} position={[0, 0, 0]}>
      {/* Outer tracking ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.3, 0]}>
        <ringGeometry args={[1.5, 2.5, 32]} />
        <meshBasicMaterial color="#7c2d12" transparent opacity={0.15} side={THREE.DoubleSide} />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.3, 0]}>
        <circleGeometry args={[3, 16]} />
        <primitive object={ringMaterial} attach="material" />
      </mesh>

      {/* Nodes */}
      {nodes.map((node, i) => (
        <group key={i} position={node.pos}>
          {/* Base pillar */}
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.15, 0.2, 0.6, 12]} />
            <meshStandardMaterial color="#451a03" roughness={0.9} />
          </mesh>
          {/* Glowing node sphere */}
          <mesh position={[0, 0.38, 0]}>
            <sphereGeometry args={[0.08, 12, 12]} />
            <primitive object={nodeMaterial} attach="material" />
          </mesh>
          <pointLight position={[0, 0.4, 0]} color="#f59e0b" intensity={0.8} distance={2} />
        </group>
      ))}
    </group>
  );
};

export default PlacesScene;
