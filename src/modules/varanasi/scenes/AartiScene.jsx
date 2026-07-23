import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useCity } from "../../../context/CityContext.jsx";

export const AartiScene = () => {
  const meshRef = useRef();
  const fireGroupRef = useRef();
  const { activeCity } = useCity();
  const waterShader = activeCity.shaders.GangaWaterShader;

  const uniforms = useRef({
    uTime: { value: 0.0 },
    // Twilight color mix
    uWaterColor: { value: new THREE.Color("#050201") },
    uSunColor: { value: new THREE.Color("#ea580c") },
    uSunDirection: { value: new THREE.Vector3(-1.0, 2.0, -1.0) }
  });

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (meshRef.current) {
      uniforms.current.uTime.value = time;
    }
    
    // Animate evening fires
    if (fireGroupRef.current) {
      fireGroupRef.current.children.forEach((fire, idx) => {
        // Flickering scale
        const scaleFlicker = 1.0 + Math.sin(time * 20 + idx) * 0.08;
        fire.scale.set(scaleFlicker, scaleFlicker, scaleFlicker);
      });
    }
  });

  const clayMat = new THREE.MeshStandardMaterial({ color: "#5c250d", roughness: 0.9 });
  const flameMat = new THREE.MeshBasicMaterial({ color: "#f97316" });

  const fires = [
    { pos: [1.2, -1.8, 0] },
    { pos: [0.8, -1.8, -0.6] },
    { pos: [1.6, -1.8, -0.6] }
  ];

  return (
    <group>
      {/* Evening dark water */}
      {waterShader ? (
        <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.2, 0]}>
          <planeGeometry args={[100, 100, 128, 128]} />
          <shaderMaterial
            vertexShader={waterShader.vertexShader}
            fragmentShader={waterShader.fragmentShader}
            uniforms={uniforms.current}
            transparent
            depthWrite
          />
        </mesh>
      ) : (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
          <planeGeometry args={[100, 100]} />
          <meshStandardMaterial color="#050201" roughness={0.1} />
        </mesh>
      )}

      {/* Synchronized fire stands (Aarti metal lamps) */}
      <group ref={fireGroupRef}>
        {fires.map((fire, i) => (
          <group key={i} position={fire.pos}>
            {/* Lamp base */}
            <mesh material={clayMat} castShadow>
              <cylinderGeometry args={[0.22, 0.15, 0.25, 12]} />
            </mesh>
            {/* Glowing flame */}
            <mesh position={[0, 0.22, 0]} material={flameMat}>
              <coneGeometry args={[0.1, 0.35, 12]} />
            </mesh>
            <pointLight position={[0, 0.3, 0]} color="#ea580c" intensity={2.5} distance={4} />
          </group>
        ))}
      </group>
    </group>
  );
};

export default AartiScene;
