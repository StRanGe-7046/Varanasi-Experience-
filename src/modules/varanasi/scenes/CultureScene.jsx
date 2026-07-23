import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export const CultureScene = () => {
  const lineGroupRef = useRef();

  useFrame((state) => {
    if (lineGroupRef.current) {
      const time = state.clock.getElapsedTime();
      lineGroupRef.current.rotation.y = time * 0.1;
      lineGroupRef.current.rotation.z = Math.sin(time * 0.3) * 0.05;
    }
  });

  const threadMaterial = new THREE.MeshBasicMaterial({
    color: "#db2777",
    transparent: true,
    opacity: 0.3,
    wireframe: true
  });

  return (
    <group position={[-0.8, 0, 0]} ref={lineGroupRef}>
      {/* Abstract Silk Thread Geometries */}
      <mesh material={threadMaterial}>
        <torusKnotGeometry args={[0.8, 0.25, 64, 8, 3, 4]} />
      </mesh>
      
      {/* Outer spinning ring */}
      <mesh material={new THREE.MeshBasicMaterial({ color: "#f59e0b", wireframe: true })}>
        <torusGeometry args={[1.5, 0.02, 8, 32]} />
      </mesh>
    </group>
  );
};

export default CultureScene;
