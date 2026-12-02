"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface SceneProps {
  isDark: boolean;
}

/**
 * Featherweight 3D Crescent-Solar Orbital Rings + Ambient Dawn Particles
 * strictly colored with The Real Islam 3-color 60-30-10 palette:
 *   - Midnight Navy: #011A33
 *   - Alabaster Ivory: #F8F7F4
 *   - Solar Amber (10% Accent): #FD9A01
 */
function CrescentSolarGeometry({ isDark }: SceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const secondaryColor = isDark ? "#F8F7F4" : "#011A33";
  const accentColor = "#FD9A01";

  const particlePositions = useMemo(() => {
    const count = 140;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 2.4 + ((i * 73) % 100) * 0.028;
      const angle = (i / count) * Math.PI * 2;
      const elevation = (((i * 37) % 100) / 100 - 0.5) * 2.2;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = Math.sin(angle) * radius * 0.72 + elevation * 0.35;
      positions[i * 3 + 2] = elevation * 0.8;
    }
    return positions;
  }, []);

  useFrame((state, delta) => {
    const elapsed = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.z = elapsed * 0.045;
      groupRef.current.rotation.x =
        THREE.MathUtils.lerp(
          groupRef.current.rotation.x,
          state.pointer.y * 0.14,
          delta * 2
        );
      groupRef.current.rotation.y =
        THREE.MathUtils.lerp(
          groupRef.current.rotation.y,
          state.pointer.x * 0.18,
          delta * 2
        );
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.z = -elapsed * 0.022;
    }
  });

  return (
    <>
      <group ref={groupRef} position={[1.45, 0.1, -0.5]}>
        {/* Crescent Arc Layers (30% Secondary Structure) */}
        <mesh rotation={[0.15, 0.25, 0.5]}>
          <torusGeometry args={[1.65, 0.018, 16, 120, Math.PI * 1.38]} />
          <meshBasicMaterial
            color={secondaryColor}
            transparent
            opacity={isDark ? 0.32 : 0.24}
          />
        </mesh>

        <mesh rotation={[-0.1, 0.15, 0.82]} scale={0.86}>
          <torusGeometry args={[1.65, 0.014, 16, 100, Math.PI * 1.25]} />
          <meshBasicMaterial
            color={secondaryColor}
            transparent
            opacity={isDark ? 0.24 : 0.18}
          />
        </mesh>

        <mesh rotation={[0.25, -0.2, 1.15]} scale={0.72}>
          <torusGeometry args={[1.65, 0.011, 16, 90, Math.PI * 1.15]} />
          <meshBasicMaterial
            color={secondaryColor}
            transparent
            opacity={isDark ? 0.18 : 0.14}
          />
        </mesh>

        {/* Solar Halo Ring (10% Accent) */}
        <mesh rotation={[0.05, 0.1, 0]}>
          <torusGeometry args={[2.05, 0.012, 16, 120]} />
          <meshBasicMaterial color={accentColor} transparent opacity={0.42} />
        </mesh>

        {/* Subtle Solar Focal Core (10% Accent) */}
        <mesh position={[0.42, 0.36, -0.4]}>
          <sphereGeometry args={[0.16, 24, 24]} />
          <meshBasicMaterial color={accentColor} transparent opacity={0.85} />
        </mesh>
      </group>

      {/* Atmospheric Dawn Particles */}
      <points ref={particlesRef} position={[0.8, 0, -1]}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color={accentColor}
          size={0.032}
          transparent
          opacity={isDark ? 0.65 : 0.55}
          sizeAttenuation
        />
      </points>
    </>
  );
}

export default function SolarHorizonScene({ isDark }: SceneProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5.2], fov: 42 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      className="h-full w-full"
    >
      <CrescentSolarGeometry isDark={isDark} />
    </Canvas>
  );
}
