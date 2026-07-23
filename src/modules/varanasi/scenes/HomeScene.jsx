import React, { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useCity } from "../../../context/CityContext.jsx";

export const HomeScene = () => {
  const meshRef = useRef();
  const diyasRef = useRef([]);
  const { activeCity } = useCity();
  const shader = activeCity.shaders.GangaWaterShader;

  const uniforms = useRef({
    uTime: { value: 0.0 },
    uWaterColor: { value: new THREE.Color("#0c0502") },
    uSunColor: { value: new THREE.Color("#f97316") },
    uSunDirection: { value: new THREE.Vector3(2.0, 4.0, -3.0) }
  });

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (meshRef.current) {
      uniforms.current.uTime.value = time;
    }

    // Bob floating diyas on ripples
    diyasRef.current.forEach((diya, i) => {
      if (diya) {
        diya.position.y = -2.15 + Math.sin(time * 0.8 + i) * 0.04;
        diya.rotation.y = time * 0.05 + i;
      }
    });
  });

  const diyas = [
    { pos: [-2, -2.15, -1] },
    { pos: [2.5, -2.15, -2.5] },
    { pos: [-1.2, -2.15, -3] },
    { pos: [1.0, -2.15, -0.8] }
  ];

  return (
    <group>
      {/* Ganga water ripples */}
      {shader ? (
        <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.2, 0]}>
          <planeGeometry args={[100, 100, 128, 128]} />
          <shaderMaterial
            vertexShader={shader.vertexShader}
            fragmentShader={shader.fragmentShader}
            uniforms={uniforms.current}
            transparent
            depthWrite
          />
        </mesh>
      ) : (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
          <planeGeometry args={[100, 100]} />
          <meshStandardMaterial color="#0c0401" roughness={0.1} />
        </mesh>
      )}

      {/* Floating Diyas */}
      {diyas.map((d, i) => (
        <group key={i} ref={(el) => (diyasRef.current[i] = el)} position={d.pos}>
          <mesh castShadow>
            <cylinderGeometry args={[0.18, 0.1, 0.08, 12]} />
            <meshStandardMaterial color="#7c2d12" roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.05, 0]}>
            <sphereGeometry args={[0.06, 8, 8]} />
            <meshBasicMaterial color="#fca5a5" />
          </mesh>
          <pointLight position={[0, 0.15, 0]} color="#f97316" intensity={1.5} distance={3} />
        </group>
      ))}
    </group>
  );
};

export default HomeScene;
