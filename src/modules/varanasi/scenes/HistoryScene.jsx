import React, { useRef, useEffect, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Declare materials outside the component (Single instance, high performance!)
const GOLD_MATERIAL = new THREE.MeshStandardMaterial({
  color: "#f59e0b", // Saffron gold
  roughness: 0.15,
  metalness: 0.85,
  emissive: "#3e1a02",
  emissiveIntensity: 0.15
});

const SANDSTONE_MATERIAL = new THREE.MeshStandardMaterial({
  color: "#7c2d12", // Terracotta sandstone
  roughness: 0.9,
  metalness: 0.05
});

// Glowing Kundalini particle helix rising up the Trishul staff (Safe manual geometry creation)
const KundaliniSpiral = () => {
  const pointsRef = useRef();

  useEffect(() => {
    const particleCount = 120;
    const positions = new Float32Array(particleCount * 3);
    
    for (let i = 0; i < particleCount; i++) {
      const fraction = i / particleCount;
      const t = fraction * Math.PI * 10; // 5 full turns
      const radius = 0.22 + fraction * 0.08; // Helix widens slightly near the prongs
      const y = -1.9 + fraction * 4.0;    // Spans the height of the shaft

      positions[i * 3] = Math.cos(t) * radius;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(t) * radius;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    
    if (pointsRef.current) {
      pointsRef.current.geometry = geometry;
    }

    return () => {
      geometry.dispose();
    };
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      const time = state.clock.getElapsedTime();
      // Smooth upward flow simulation via rotation & height bobbing
      pointsRef.current.rotation.y = time * 0.8;
    }
  });

  return (
    <points ref={pointsRef}>
      <pointsMaterial
        color="#fbbf24"
        size={0.06}
        transparent
        opacity={0.8}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

export const HistoryScene = () => {
  const trishulRef = useRef();
  const auraRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (trishulRef.current) {
      // Rotation and gentle floating bobbing
      trishulRef.current.position.y = -0.55 + Math.sin(time * 0.8) * 0.08;
      trishulRef.current.rotation.y = time * 0.18;
    }
    if (auraRef.current) {
      // Slow counter-rotation for background halo
      auraRef.current.rotation.z = time * -0.06;
    }
  });

  return (
    <group>
      {/* 🌟 Divine Aura Halo Disc behind Trishul */}
      <mesh position={[0, 0.3, -0.6]} ref={auraRef}>
        <ringGeometry args={[0.01, 1.3, 32]} />
        <meshBasicMaterial
          color="#ea580c"
          transparent
          opacity={0.12}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
        />
      </mesh>

      <group position={[0, -0.55, 0]} scale={[0.62, 0.62, 0.62]} ref={trishulRef}>
        {/* 1. Central Shaft */}
        <mesh material={GOLD_MATERIAL}>
          <cylinderGeometry args={[0.05, 0.05, 4.5, 12]} />
        </mesh>

        {/* 2. Engraved Ring Toruses along the shaft */}
        {[-1.3, -0.9, -0.3, 0.1, 0.9, 1.3].map((yPos, idx) => (
          <mesh key={idx} position={[0, yPos, 0]} rotation={[Math.PI / 2, 0, 0]} material={GOLD_MATERIAL}>
            <torusGeometry args={[0.07, 0.018, 8, 24]} />
          </mesh>
        ))}

        {/* 3. Rudraksha Beads on Shaft */}
        <mesh position={[0, -0.6, 0]} material={SANDSTONE_MATERIAL}>
          <sphereGeometry args={[0.15, 16, 16]} />
        </mesh>
        <mesh position={[0, 0.5, 0]} material={SANDSTONE_MATERIAL}>
          <sphereGeometry args={[0.15, 16, 16]} />
        </mesh>

        {/* 4. Central Prong Point */}
        <mesh position={[0, 2.4, 0]} material={GOLD_MATERIAL}>
          <coneGeometry args={[0.06, 0.5, 16]} />
        </mesh>

        {/* 5. Left Prong */}
        <group position={[-0.4, 2.1, 0]} rotation={[0, 0, -0.3]}>
          <mesh material={GOLD_MATERIAL}>
            <cylinderGeometry args={[0.035, 0.035, 0.7, 12]} />
          </mesh>
          <mesh position={[0.04, 0.4, 0]} rotation={[0, 0, 0.5]} material={GOLD_MATERIAL}>
            <coneGeometry args={[0.04, 0.3, 12]} />
          </mesh>
        </group>

        {/* 6. Right Prong */}
        <group position={[0.4, 2.1, 0]} rotation={[0, 0, 0.3]}>
          <mesh material={GOLD_MATERIAL}>
            <cylinderGeometry args={[0.035, 0.035, 0.7, 12]} />
          </mesh>
          <mesh position={[-0.04, 0.4, 0]} rotation={[0, 0, -0.5]} material={GOLD_MATERIAL}>
            <coneGeometry args={[0.04, 0.3, 12]} />
          </mesh>
        </group>

        {/* 7. Crossbar */}
        <mesh position={[0, 1.8, 0]} rotation={[0, 0, Math.PI / 2]} material={GOLD_MATERIAL}>
          <cylinderGeometry args={[0.045, 0.045, 0.8, 12]} />
        </mesh>

        {/* 8. Damru */}
        <group position={[0, 0.5, 0]} scale={[0.8, 0.8, 0.8]}>
          <mesh position={[0, 0.18, 0]} material={SANDSTONE_MATERIAL}>
            <coneGeometry args={[0.24, 0.32, 12]} />
          </mesh>
          <mesh position={[0, -0.18, 0]} rotation={[Math.PI, 0, 0]} material={SANDSTONE_MATERIAL}>
            <coneGeometry args={[0.24, 0.32, 12]} />
          </mesh>
          <mesh position={[0, 0.32, 0]} rotation={[-Math.PI / 2, 0, 0]} material={GOLD_MATERIAL}>
            <cylinderGeometry args={[0.25, 0.25, 0.02, 16]} />
          </mesh>
          <mesh position={[0, -0.32, 0]} rotation={[Math.PI / 2, 0, 0]} material={GOLD_MATERIAL}>
            <cylinderGeometry args={[0.25, 0.25, 0.02, 16]} />
          </mesh>
        </group>

        {/* 🌟 9. Rising Energy Spiral (Kundalini Particles) */}
        <KundaliniSpiral />
      </group>
    </group>
  );
};

export default HistoryScene;
