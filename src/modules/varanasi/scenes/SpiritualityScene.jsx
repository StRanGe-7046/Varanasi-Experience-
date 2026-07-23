import React, { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Declare standard materials outside the render cycle (Prevents memory leaks & crashes)
const BLACK_STONE_MATERIAL = new THREE.MeshStandardMaterial({
  color: "#181411", // Dark granite shivling
  roughness: 0.18,
  metalness: 0.8,
  emissive: "#110b07",
  emissiveIntensity: 0.1
});

const GOLD_TRIM_MATERIAL = new THREE.MeshStandardMaterial({
  color: "#d97706", // Sacred Temple Brass
  roughness: 0.15,
  metalness: 0.85
});

const ASH_MATERIAL = new THREE.MeshBasicMaterial({ color: "#cbd5e1" });
const RED_BINDU_MATERIAL = new THREE.MeshBasicMaterial({ color: "#dc2626" });

const LOTUS_PETAL_MATERIAL = new THREE.MeshStandardMaterial({
  color: "#db2777",
  roughness: 0.5,
  metalness: 0.1,
  emissive: "#500724",
  emissiveIntensity: 0.2
});

// Floating, rising particles simulating sacred incense smoke & divine energy
const SacredIncenseSmoke = () => {
  const pointsRef = useRef();

  useEffect(() => {
    const count = 90;
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 0.35 + Math.random() * 0.45; // Spread around the Lingam
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = -0.4 + Math.random() * 2.0; // Start at different heights
      positions[i * 3 + 2] = Math.sin(angle) * radius;
      speeds[i] = 0.003 + Math.random() * 0.005; // Upward drift speed
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    
    if (pointsRef.current) {
      pointsRef.current.geometry = geometry;
      pointsRef.current.userData = { speeds, count };
    }

    return () => {
      geometry.dispose();
    };
  }, []);

  useFrame(() => {
    if (pointsRef.current && pointsRef.current.geometry) {
      const geo = pointsRef.current.geometry;
      const pos = geo.attributes.position.array;
      const { speeds, count } = pointsRef.current.userData;

      for (let i = 0; i < count; i++) {
        // Increment Y position (rise)
        pos[i * 3 + 1] += speeds[i];
        
        // Loop back to bottom once they rise past the top
        if (pos[i * 3 + 1] > 1.8) {
          pos[i * 3 + 1] = -0.4;
          const angle = Math.random() * Math.PI * 2;
          const radius = 0.35 + Math.random() * 0.45;
          pos[i * 3] = Math.cos(angle) * radius;
          pos[i * 3 + 2] = Math.sin(angle) * radius;
        }
      }
      geo.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={pointsRef}>
      <pointsMaterial
        color="#fbbf24"
        size={0.035}
        transparent
        opacity={0.55}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

export const SpiritualityScene = () => {
  const lingRef = useRef();
  const auraRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (lingRef.current) {
      // Slow sacred bobbing and breathing motion
      lingRef.current.position.y = -0.4 + Math.sin(time * 0.35) * 0.04;
      lingRef.current.rotation.y = time * 0.04;
    }
    if (auraRef.current) {
      // Aura pulses size and brightness over time
      const scale = 1.0 + Math.sin(time * 0.6) * 0.08;
      auraRef.current.scale.set(scale, scale, 1.0);
    }
  });

  return (
    <group>
      {/* 🌟 Radiant Golden Ground Aura Disc under the Peetham */}
      <mesh position={[0, -0.41, 0]} rotation={[-Math.PI / 2, 0, 0]} ref={auraRef}>
        <ringGeometry args={[0.2, 1.6, 32]} />
        <meshBasicMaterial
          color="#ea580c"
          transparent
          opacity={0.08}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
        />
      </mesh>

      <group position={[0, -0.4, 0]} scale={[0.85, 0.85, 0.85]} ref={lingRef}>
        {/* 1. Shivling Base (Yoni Peetham) */}
        <mesh material={BLACK_STONE_MATERIAL} castShadow receiveShadow>
          <cylinderGeometry args={[0.9, 1.0, 0.25, 24]} />
        </mesh>
        
        {/* 2. Snout projection */}
        <mesh position={[0.7, 0, 0]} rotation={[0, 0, 0.08]} material={BLACK_STONE_MATERIAL}>
          <boxGeometry args={[0.7, 0.24, 0.4]} />
        </mesh>

        {/* 3. Golden border rim */}
        <mesh position={[0, 0.13, 0]} material={GOLD_TRIM_MATERIAL}>
          <torusGeometry args={[0.9, 0.03, 8, 32]} />
        </mesh>

        {/* 4. Central Lingam Cylindric Stone */}
        <mesh position={[0, 0.35, 0]} material={BLACK_STONE_MATERIAL} castShadow>
          <cylinderGeometry args={[0.3, 0.3, 0.6, 24]} />
        </mesh>
        
        {/* 5. Top rounded cap */}
        <mesh position={[0, 0.65, 0]} material={BLACK_STONE_MATERIAL}>
          <sphereGeometry args={[0.3, 24, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
        </mesh>

        {/* 6. Triple horizontal ash lines (Tripundra) */}
        <group position={[0, 0.45, 0.31]} scale={[0.8, 0.8, 0.8]}>
          <mesh material={ASH_MATERIAL}>
            <boxGeometry args={[0.2, 0.02, 0.01]} />
          </mesh>
          <mesh position={[0, 0.04, 0]} material={ASH_MATERIAL}>
            <boxGeometry args={[0.2, 0.02, 0.01]} />
          </mesh>
          <mesh position={[0, -0.04, 0]} material={ASH_MATERIAL}>
            <boxGeometry args={[0.2, 0.02, 0.01]} />
          </mesh>
          {/* Red bindu center */}
          <mesh position={[0, 0, 0.015]} material={RED_BINDU_MATERIAL}>
            <sphereGeometry args={[0.02, 8, 8]} />
          </mesh>
        </group>

        {/* 7. Floating glowing lotus petals on base */}
        <group position={[-0.8, 0.05, 0.5]} scale={[0.7, 0.7, 0.7]}>
          <mesh material={LOTUS_PETAL_MATERIAL}>
            <coneGeometry args={[0.25, 0.18, 8]} />
          </mesh>
          <pointLight color="#db2777" intensity={0.8} distance={1.5} />
        </group>
        
        <group position={[0.6, 0.05, -0.6]} scale={[0.5, 0.5, 0.5]}>
          <mesh material={LOTUS_PETAL_MATERIAL}>
            <coneGeometry args={[0.25, 0.18, 8]} />
          </mesh>
          <pointLight color="#db2777" intensity={0.5} distance={1.2} />
        </group>

        {/* 🌟 8. Ambient rising smoke embers */}
        <SacredIncenseSmoke />
      </group>
    </group>
  );
};

export default SpiritualityScene;
