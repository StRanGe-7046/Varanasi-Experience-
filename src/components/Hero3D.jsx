import React, { useRef, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Sphere, Stars } from "@react-three/drei";
import * as THREE from "three";
import { useCity } from "../context/CityContext.jsx";

// Custom Water Mesh using Varanasi GangaWaterShader
const GangaWater = () => {
  const meshRef = useRef();
  const { activeCity } = useCity();
  const shader = activeCity.shaders.GangaWaterShader;

  // Colors
  const waterColor = new THREE.Color("#0a0401"); // Deep Ganga dark clay
  const sunColor = new THREE.Color("#f97316"); // Saffron sun reflections
  const sunDir = new THREE.Vector3(2.0, 4.0, -3.0);

  const uniforms = useRef({
    uTime: { value: 0.0 },
    uWaterColor: { value: waterColor },
    uSunColor: { value: sunColor },
    uSunDirection: { value: sunDir }
  });

  useFrame((state) => {
    if (meshRef.current) {
      uniforms.current.uTime.value = state.clock.getElapsedTime();
    }
  });

  if (!shader) {
    // Fallback if shader not defined
    return (
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
        <planeGeometry args={[100, 100, 1, 1]} />
        <meshStandardMaterial color="#0c0401" roughness={0.1} metalness={0.9} />
      </mesh>
    );
  }

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.2, 0]}>
      <planeGeometry args={[100, 100, 128, 128]} />
      <shaderMaterial
        vertexShader={shader.vertexShader}
        fragmentShader={shader.fragmentShader}
        uniforms={uniforms.current}
        transparent={true}
        depthWrite={true}
      />
    </mesh>
  );
};

// Incense Smoke & Fire Embers Particles
const EmberParticles = ({ count = 200 }) => {
  const pointsRef = useRef();
  const positions = useRef(new Float32Array(count * 3));
  const speeds = useRef(new Float32Array(count));

  useEffect(() => {
    for (let i = 0; i < count; i++) {
      positions.current[i * 3] = (Math.random() - 0.5) * 20; // X
      positions.current[i * 3 + 1] = Math.random() * 15 - 5;  // Y
      positions.current[i * 3 + 2] = (Math.random() - 0.5) * 20; // Z
      speeds.current[i] = 0.5 + Math.random() * 1.5;
    }
  }, [count]);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      const geo = pointsRef.current.geometry;
      const posAttr = geo.attributes.position;
      const time = state.clock.getElapsedTime();
      
      for (let i = 0; i < count; i++) {
        let y = posAttr.getY(i);
        let x = posAttr.getX(i);
        
        y += delta * speeds.current[i] * 0.8;
        // Sway particles gently like rising hot air
        x += Math.sin(time + i) * 0.01;
        
        if (y > 10) {
          y = -5;
          x = (Math.random() - 0.5) * 20;
        }
        posAttr.setY(i, y);
        posAttr.setX(i, x);
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions.current, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#f97316"
        size={0.08}
        transparent
        opacity={0.7}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

// Procedural Sacred Trishul Object
const Trishul = ({ scrollProgress }) => {
  const trishulRef = useRef();

  useFrame((state) => {
    if (trishulRef.current) {
      const time = state.clock.getElapsedTime();
      
      // Floating motion
      trishulRef.current.position.y = Math.sin(time) * 0.15;
      
      // Scroll rotation transition: orbits slowly
      trishulRef.current.rotation.y = time * 0.1 + scrollProgress * Math.PI;
      trishulRef.current.rotation.z = Math.sin(time * 0.5) * 0.05 + (scrollProgress * 0.2);
    }
  });

  const goldMaterial = new THREE.MeshStandardMaterial({
    color: "#d97706",
    roughness: 0.18,
    metalness: 0.85,
  });

  const sandstoneMaterial = new THREE.MeshStandardMaterial({
    color: "#78350f",
    roughness: 0.8,
  });

  return (
    <group ref={trishulRef} position={[0, 0, -2]} scale={[0.8, 0.8, 0.8]}>
      {/* Central Staff (Trishul shaft) */}
      <mesh material={goldMaterial}>
        <cylinderGeometry args={[0.06, 0.06, 5, 12]} />
      </mesh>

      {/* Decorative beads/pommels */}
      <mesh position={[0, -0.6, 0]} material={sandstoneMaterial}>
        <sphereGeometry args={[0.15, 16, 16]} />
      </mesh>
      <mesh position={[0, 0.8, 0]} material={sandstoneMaterial}>
        <sphereGeometry args={[0.15, 16, 16]} />
      </mesh>

      {/* Central Point */}
      <mesh position={[0, 2.7, 0]} material={goldMaterial}>
        <coneGeometry args={[0.07, 0.6, 16]} />
      </mesh>

      {/* Left Prong Curve */}
      <group position={[-0.45, 2.3, 0]} rotation={[0, 0, -0.35]}>
        <mesh material={goldMaterial}>
          <cylinderGeometry args={[0.04, 0.04, 0.8, 12]} />
        </mesh>
        <mesh position={[0.05, 0.45, 0]} rotation={[0, 0, 0.55]} material={goldMaterial}>
          <coneGeometry args={[0.045, 0.35, 12]} />
        </mesh>
      </group>

      {/* Right Prong Curve */}
      <group position={[0.45, 2.3, 0]} rotation={[0, 0, 0.35]}>
        <mesh material={goldMaterial}>
          <cylinderGeometry args={[0.04, 0.04, 0.8, 12]} />
        </mesh>
        <mesh position={[-0.05, 0.45, 0]} rotation={[0, 0, -0.55]} material={goldMaterial}>
          <coneGeometry args={[0.045, 0.35, 12]} />
        </mesh>
      </group>

      {/* Prong crossbar */}
      <mesh position={[0, 2.0, 0]} rotation={[0, 0, Math.PI / 2]} material={goldMaterial}>
        <cylinderGeometry args={[0.05, 0.05, 0.9, 12]} />
      </mesh>

      {/* Damru (Double-headed Drum) */}
      <group position={[0, 0.8, 0]}>
        {/* Upper cup */}
        <mesh position={[0, 0.18, 0]} rotation={[0, 0, 0]} material={sandstoneMaterial}>
          <coneGeometry args={[0.26, 0.35, 12]} />
        </mesh>
        {/* Lower cup */}
        <mesh position={[0, -0.18, 0]} rotation={[Math.PI, 0, 0]} material={sandstoneMaterial}>
          <coneGeometry args={[0.26, 0.35, 12]} />
        </mesh>
        {/* Leather heads */}
        <mesh position={[0, 0.35, 0]} rotation={[-Math.PI / 2, 0, 0]} material={goldMaterial}>
          <cylinderGeometry args={[0.27, 0.27, 0.02, 16]} />
        </mesh>
        <mesh position={[0, -0.35, 0]} rotation={[Math.PI / 2, 0, 0]} material={goldMaterial}>
          <cylinderGeometry args={[0.27, 0.27, 0.02, 16]} />
        </mesh>
        {/* Binding string */}
        <mesh material={goldMaterial}>
          <torusGeometry args={[0.09, 0.02, 8, 16]} />
        </mesh>
      </group>
    </group>
  );
};

// Floating Diyas
const FloatingDiyas = () => {
  const diyaRef = useRef([]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    diyaRef.current.forEach((diya, i) => {
      if (diya) {
        // Bobbing up and down on water ripples
        diya.position.y = -2.15 + Math.sin(time * 0.8 + i) * 0.04;
        diya.rotation.y = time * 0.05 + i;
      }
    });
  });

  const diyas = [
    { pos: [-2, -2.15, -1] },
    { pos: [2.5, -2.15, -2.5] },
    { pos: [-1.2, -2.15, -3] },
    { pos: [1.0, -2.15, -0.8] },
    { pos: [-3.5, -2.15, -4] }
  ];

  return (
    <>
      {diyas.map((d, i) => (
        <group key={i} ref={(el) => (diyaRef.current[i] = el)} position={d.pos}>
          {/* Diya Clay Base */}
          <mesh castShadow>
            <cylinderGeometry args={[0.18, 0.1, 0.08, 12]} />
            <meshStandardMaterial color="#7c2d12" roughness={0.9} />
          </mesh>
          {/* Glowing Oil Wick */}
          <mesh position={[0, 0.05, 0]}>
            <sphereGeometry args={[0.06, 8, 8]} />
            <meshBasicMaterial color="#fca5a5" />
          </mesh>
          {/* Flame Light Source */}
          <pointLight position={[0, 0.15, 0]} color="#f97316" intensity={1.5} distance={3} />
        </group>
      ))}
    </>
  );
};

// Camera Controller syncing to scroll state
const CameraController = ({ scrollProgress }) => {
  const { camera } = useThree();

  useFrame(() => {
    // Interpolate camera path based on scroll progress
    // Hero: [0, 1.5, 6] -> History: [0, 0.5, 3] -> Mythology: [2.0, 0.2, 3.5] -> Places: [0, -1.0, 4.0] -> Aarti/Utilities: [0, -1.5, 5]
    
    let targetX = 0;
    let targetY = 1.0;
    let targetZ = 5.5;

    if (scrollProgress < 0.25) {
      // Transition from Hero to History
      const t = scrollProgress / 0.25;
      targetX = THREE.MathUtils.lerp(0, 0, t);
      targetY = THREE.MathUtils.lerp(1.0, 0.4, t);
      targetZ = THREE.MathUtils.lerp(5.5, 3.2, t);
    } else if (scrollProgress < 0.55) {
      // Transition from History to Mythology
      const t = (scrollProgress - 0.25) / 0.3;
      targetX = THREE.MathUtils.lerp(0, 2.5, t);
      targetY = THREE.MathUtils.lerp(0.4, 0.0, t);
      targetZ = THREE.MathUtils.lerp(3.2, 4.0, t);
    } else if (scrollProgress < 0.8) {
      // Transition from Mythology to Places
      const t = (scrollProgress - 0.55) / 0.25;
      targetX = THREE.MathUtils.lerp(2.5, -1.5, t);
      targetY = THREE.MathUtils.lerp(0.0, -1.2, t);
      targetZ = THREE.MathUtils.lerp(4.0, 3.5, t);
    } else {
      // Transition from Places to Aarti / Utilities
      const t = (scrollProgress - 0.8) / 0.2;
      targetX = THREE.MathUtils.lerp(-1.5, 0, t);
      targetY = THREE.MathUtils.lerp(-1.2, -1.6, t);
      targetZ = THREE.MathUtils.lerp(3.5, 5.0, t);
    }

    // Smooth camera damping
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.08);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.08);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.08);

    // Camera lookAt coordinates
    const lookAtY = THREE.MathUtils.lerp(0, -2.0, scrollProgress);
    camera.lookAt(0, lookAtY, -1);
  });

  return null;
};

// Canvas Wrapper Export
export const Hero3D = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const progress = window.scrollY / totalScroll;
        setScrollProgress(progress);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100vh", zIndex: -1, background: "radial-gradient(circle at top, #1e0b02 0%, #030100 100%)" }}>
      <Canvas camera={{ fov: 45, near: 0.1, far: 100 }} shadows>
        {/* Soft morning ambient lights */}
        <ambientLight intensity={0.25} />
        
        {/* Warm Sunrise Light */}
        <directionalLight
          position={[5, 8, -5]}
          intensity={1.2}
          color="#fdba74" // Warm light amber
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        
        {/* Ambient fill lights for sandstone tones */}
        <pointLight position={[-6, 2, -2]} color="#b45309" intensity={0.5} />

        {/* Dynamic elements */}
        <GangaWater />
        <EmberParticles count={150} />
        <Trishul scrollProgress={scrollProgress} />
        <FloatingDiyas />
        
        {/* Spiritual stars in twilight sky */}
        <Stars radius={60} depth={20} count={300} factor={4} saturation={0.5} fade speed={1.5} />

        <CameraController scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
};
