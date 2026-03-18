import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Float, ContactShadows, Environment, useGLTF, Html } from '@react-three/drei';
import * as THREE from 'three';

function Model({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (group.current) {
      group.current.rotation.y = Math.sin(t / 4) / 4;
      group.current.position.y = Math.sin(t / 2) / 10;
    }
  });

  return (
    <group ref={group} dispose={null} scale={2}>
      <primitive object={scene} />
    </group>
  );
}

const LoadingState = () => (
  <Html center>
    <div className="flex flex-col items-center gap-3">
      <div className="w-10 h-10 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
      <span className="font-mono text-[10px] text-primary uppercase tracking-widest">Compiling_Entity...</span>
    </div>
  </Html>
);

const Scene = () => {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={45} />
      <ambientLight intensity={1} />
      <pointLight position={[10, 10, 10]} intensity={2} color="#06b6d4" />
      <pointLight position={[-10, -10, -10]} intensity={1.5} color="#a855f7" />
      <spotLight position={[0, 5, 0]} angle={0.4} penumbra={1} intensity={3} color="#fbbf24" castShadow />
      
      <Suspense fallback={<LoadingState />}>
        <Float speed={1.5} rotationIntensity={0.8} floatIntensity={0.8}>
          <Model url="/robot.glb" />
        </Float>
        <Environment preset="night" />
        <ContactShadows position={[0, -2, 0]} opacity={0.6} scale={10} blur={2.5} far={4} />
      </Suspense>

      <OrbitControls 
        enableZoom={false} 
        enablePan={false} 
        autoRotate 
        autoRotateSpeed={0.8}
        minPolarAngle={Math.PI / 2.5}
        maxPolarAngle={Math.PI / 1.5}
      />
    </>
  );
}
;

export function Robot3D() {
  return (
    <div className="w-full h-full min-h-[400px] relative cursor-grab active:cursor-grabbing">
      <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 0, 5], fov: 50 }}>
        <Scene />
      </Canvas>
    </div>
  );
}
