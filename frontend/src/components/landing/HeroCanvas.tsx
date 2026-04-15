import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const WaveformBars = () => {
  const groupRef = useRef<THREE.Group>(null);
  const barsCount = 40;

  const bars = useMemo(() => {
    return Array.from({ length: barsCount }, (_, i) => ({
      x: (i - barsCount / 2) * 0.22,
      phase: i * 0.3,
      speed: 0.8 + Math.random() * 0.4,
      maxHeight: 0.5 + Math.random() * 1.5,
    }));
  }, []);

  return (
    <group ref={groupRef}>
      {bars.map((bar, i) => (
        <WaveBar key={i} {...bar} index={i} total={barsCount} />
      ))}
    </group>
  );
};

const WaveBar = ({
  x,
  phase,
  speed,
  maxHeight,
  index,
  total,
}: {
  x: number;
  phase: number;
  speed: number;
  maxHeight: number;
  index: number;
  total: number;
}) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    const centerDist = Math.abs(index - total / 2) / (total / 2);
    const height = maxHeight * (1 - centerDist * 0.5) * (0.3 + 0.7 * Math.abs(Math.sin(t * speed + phase)));
    meshRef.current.scale.y = Math.max(0.05, height);
    meshRef.current.position.y = height / 2;
  });

  const opacity = 1 - Math.abs(index - total / 2) / (total / 2) * 0.6;

  return (
    <mesh ref={meshRef} position={[x, 0, 0]}>
      <boxGeometry args={[0.12, 1, 0.12]} />
      <meshStandardMaterial
        color="#13DEBC"
        transparent
        opacity={opacity}
        emissive="#13DEBC"
        emissiveIntensity={0.3}
      />
    </mesh>
  );
};

const HeroCanvas = () => {
  return (
    <div className="w-full h-full absolute inset-0 opacity-60">
      <Canvas
        camera={{ position: [0, 1, 6], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[5, 5, 5]} intensity={0.8} color="#13DEBC" />
        <pointLight position={[-5, 3, 3]} intensity={0.4} color="#ffffff" />
        <WaveformBars />
      </Canvas>
    </div>
  );
};

export default HeroCanvas;
