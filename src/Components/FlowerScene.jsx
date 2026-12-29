import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function Flower() {
  const group = useRef();

  useFrame((state) => {
    group.current.rotation.y += 0.003;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
  });

  const petals = [];

  for (let i = 0; i < 8; i++) {
    petals.push(
      <mesh
        key={i}
        rotation={[0, 0, (i * Math.PI) / 4]}
        position={[Math.cos((i * Math.PI) / 4) * 1.2, Math.sin((i * Math.PI) / 4) * 1.2, 0]}
      >
        <sphereGeometry args={[1.2, 32, 32]} />
        <meshBasicMaterial
          color="#ffffff"
          wireframe
          transparent
          opacity={0.6}
        />
      </mesh>
    );
  }

  return (
    <group ref={group}>
      {petals}

      {/* center */}
      <mesh>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshBasicMaterial color="#ffffff" wireframe />
      </mesh>

      {/* stem */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 4, 32]} />
        <meshBasicMaterial color="#ffffff" wireframe />
      </mesh>
    </group>
  );
}

export default function FlowerScene() {
  return (
    <Canvas camera={{ position: [0, 0, 6] }}>
      <color attach="background" args={["black"]} />
      <ambientLight intensity={1} />
      <Flower />
      <OrbitControls enableZoom={false} />
    </Canvas>
  );
}