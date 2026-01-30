
import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Points, PointMaterial, PerspectiveCamera, Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

const SentinelObject = ({ scrollY }: { scrollY: number }) => {
  const meshRef = useRef<THREE.Mesh>(null!);
  const groupRef = useRef<THREE.Group>(null!);
  const { mouse } = useThree();
  const scrollRatio = Math.min(scrollY / 5000, 1);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    
    // Parallax tracking
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, mouse.x * 0.4, 0.1);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -mouse.y * 0.2, 0.1);
    
    // Deconstruction logic based on scroll
    const targetZ = -2 + (scrollRatio * 10);
    const targetScale = 1.8 - (scrollRatio * 1.2);
    const targetX = scrollRatio * 5;
    
    groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, 0.05);
    groupRef.current.scale.setScalar(THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 0.05));
    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, 0.05);
    
    meshRef.current.rotation.z = t * 0.1;
  });

  return (
    <group ref={groupRef}>
      {/* Core Sentinel Sphere */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1, 15]} />
        <meshStandardMaterial color="#00ff41" wireframe />
      </mesh>
      
      {/* Aura Layers */}
      <mesh scale={1.1}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshBasicMaterial color="#00ff41" wireframe transparent opacity={0.05} />
      </mesh>

      {/* Rotating Logic Rings */}
      <Float speed={2} rotationIntensity={1} floatIntensity={1}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.5, 0.01, 16, 100]} />
          <meshBasicMaterial color="#00ff41" transparent opacity={0.3} />
        </mesh>
      </Float>
      
      <Float speed={4} rotationIntensity={2} floatIntensity={0.5}>
        <mesh rotation={[0, Math.PI / 4, 0]}>
          <torusGeometry args={[1.8, 0.005, 8, 50]} />
          <meshBasicMaterial color="#00ff41" transparent opacity={0.1} />
        </mesh>
      </Float>
    </group>
  );
};

const ParticleField = () => {
  const count = 2000;
  const positions = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 40;
      p[i * 3 + 1] = (Math.random() - 0.5) * 40;
      p[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return p;
  }, []);

  const ref = useRef<THREE.Points>(null!);
  useFrame((state) => {
    ref.current.rotation.y = state.clock.getElapsedTime() * 0.02;
  });

  return (
    <Points ref={ref} positions={positions} stride={3}>
      <PointMaterial transparent color="#00ff41" size={0.015} sizeAttenuation={true} depthWrite={false} opacity={0.2} />
    </Points>
  );
};

export const Background3D: React.FC<{ scrollY: number }> = ({ scrollY }) => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none bg-[#020202]">
      <Canvas dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={35} />
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#00ff41" />
        <SentinelObject scrollY={scrollY} />
        <ParticleField />
      </Canvas>
    </div>
  );
};
