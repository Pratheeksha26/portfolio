import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Float,
  OrbitControls,
  PerspectiveCamera,
  useGLTF,
} from "@react-three/drei";
import * as THREE from "three";

const MODEL_URL = "/ai_robot.glb";

interface ModelProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  isFinePointer: boolean;
}

function RobotModel({ pointerRef, isFinePointer }: ModelProps) {
  const { scene } = useGLTF(MODEL_URL);
  const group = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!group.current) return;
    const t = state.clock.getElapsedTime();

    const targetY = isFinePointer ? pointerRef.current.x * 0.45 : Math.sin(t / 4) * 0.15;
    const targetX = isFinePointer ? -pointerRef.current.y * 0.2 : 0;

    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      targetY,
      Math.min(delta * 4, 1)
    );
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      targetX,
      Math.min(delta * 4, 1)
    );
    group.current.position.y = Math.sin(t / 2) * 0.08;
  });

  return (
    <group ref={group} dispose={null} scale={4}>
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload(MODEL_URL);

export default function Robot3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(true);
  const [isFinePointer, setIsFinePointer] = useState(false);

  useEffect(() => {
    const pointerMql = window.matchMedia("(pointer: fine)");
    setIsFinePointer(pointerMql.matches);

    const handleMouseMove = (e: MouseEvent) => {
      if (!pointerMql.matches) return;
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full min-h-[420px] relative cursor-grab active:cursor-grabbing"
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.5]}
        frameloop={isVisible ? "always" : "never"}
        camera={{ position: [0, 0, 5], fov: 45 }}
      >
        <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={45} />
        <ambientLight intensity={1.1} />
        <hemisphereLight args={["#22d3ee", "#0b1120", 1.1]} />
        <directionalLight position={[4, 6, 4]} intensity={1.8} color="#e0f2fe" />
        <pointLight position={[8, 6, 8]} intensity={1.8} color="#06b6d4" />
        <pointLight position={[-8, -6, -6]} intensity={1.1} color="#38bdf8" />

        <Suspense fallback={null}>
          <Float speed={1.2} rotationIntensity={0.35} floatIntensity={0.45}>
            <RobotModel pointerRef={pointerRef} isFinePointer={isFinePointer} />
          </Float>
          <ContactShadows
            position={[0, -2, 0]}
            opacity={0.45}
            scale={9}
            blur={2.4}
            far={4}
          />
        </Suspense>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={false}
          minPolarAngle={Math.PI / 2.4}
          maxPolarAngle={Math.PI / 1.6}
        />
      </Canvas>
    </div>
  );
}
