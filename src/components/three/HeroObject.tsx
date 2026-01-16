"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useScroll, useTransform, motion, MotionValue } from "framer-motion";
import * as THREE from "three";

// Abstract icosahedron that responds to scroll
function AbstractShape({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireframeRef = useRef<THREE.LineSegments>(null);
  
  // Create icosahedron geometry
  const geometry = useMemo(() => new THREE.IcosahedronGeometry(1.5, 1), []);
  const edges = useMemo(() => new THREE.EdgesGeometry(geometry), [geometry]);
  
  useFrame((state) => {
    if (!meshRef.current || !wireframeRef.current) return;
    
    const time = state.clock.getElapsedTime();
    const scroll = scrollProgress.get();
    
    // Gentle rotation based on time and scroll
    meshRef.current.rotation.x = time * 0.05 + scroll * 0.5;
    meshRef.current.rotation.y = time * 0.08 + scroll * 0.3;
    
    wireframeRef.current.rotation.x = meshRef.current.rotation.x;
    wireframeRef.current.rotation.y = meshRef.current.rotation.y;
    
    // Subtle scale breathing
    const scale = 1 + Math.sin(time * 0.5) * 0.02;
    meshRef.current.scale.setScalar(scale);
    wireframeRef.current.scale.setScalar(scale);
  });

  return (
    <Float
      speed={1.5}
      rotationIntensity={0.2}
      floatIntensity={0.3}
    >
      <group>
        {/* Solid inner shape with low opacity */}
        <mesh ref={meshRef} geometry={geometry}>
          <meshBasicMaterial
            color="#1a1625"
            transparent
            opacity={0.03}
          />
        </mesh>
        
        {/* Wireframe edges */}
        <lineSegments ref={wireframeRef} geometry={edges}>
          <lineBasicMaterial
            color="#b8a369"
            transparent
            opacity={0.4}
            linewidth={1}
          />
        </lineSegments>
      </group>
    </Float>
  );
}

export function HeroObject() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Transform scroll progress for the 3D object
  const objectY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const objectOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.6, 0.2]);

  return (
    <motion.div
      ref={containerRef}
      className="w-full h-full"
      style={{ opacity: objectOpacity }}
    >
      <motion.div
        className="w-full h-full"
        style={{ y: objectY }}
      >
        <Canvas
          camera={{ position: [0, 0, 5], fov: 45 }}
          dpr={[1, 2]}
          gl={{ 
            antialias: true,
            alpha: true,
          }}
        >
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={0.3} />
          <AbstractShape scrollProgress={scrollYProgress} />
        </Canvas>
      </motion.div>
    </motion.div>
  );
}
