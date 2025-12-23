"use client";

import { Canvas, ThreeElements, useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import * as THREE from "three";

const Box = (
  props: ThreeElements["mesh"] & {
    idleMove?: "x" | "y";
    size: number;
  }
) => {
  const meshRef = useRef<THREE.Mesh>(null!);
  const [hovered, setHover] = useState(false);
  const [active, setActive] = useState(false);

  useFrame((state, delta) => {
    if (props.idleMove == "x") {
      meshRef.current.rotation.x += delta;
    } else {
      meshRef.current.rotation.y += delta;
    }
  });

  return (
    <mesh
      {...props}
      ref={meshRef}
      scale={active ? 1.5 : 1}
      onClick={(event) => setActive(!active)}
      onPointerOver={(event) => setHover(true)}
      onPointerOut={(event) => setHover(false)}
    >
      <boxGeometry args={[props.size, props.size, props.size]} />
      <meshStandardMaterial color={hovered ? "#d23232" : "#2f74c0"} />
    </mesh>
  );
};

export default function Home() {
  const [boxs] = useState([{ size: 2 }]);
  return (
    <div>
      <Canvas style={{ height: "100vh" }}>
        <ambientLight intensity={Math.PI / 2} />
        <spotLight
          position={[10, 10, 10]}
          angle={0.15}
          penumbra={1}
          decay={0}
          intensity={Math.PI}
        />
        <pointLight position={[-10, -10, -10]} decay={0} intensity={Math.PI} />
        {boxs.map((v, i) => (
          <Box key={i} size={v.size} position={[i * v.size * 2, 0, 0]} />
        ))}
      </Canvas>
    </div>
  );
}
