import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Sparkles } from '@react-three/drei';
import { motion } from 'framer-motion';

const RotatingCube = () => {
  const meshRef = useRef();
  useFrame((state, delta) => {
    meshRef.current.rotation.x += delta * 0.2;
    meshRef.current.rotation.y += delta * 0.2;
  });
  return (
    <mesh ref={meshRef}>
      <octahedronGeometry args={[2, 0]} />
      <meshStandardMaterial color="#d4af37" wireframe />
    </mesh>
  );
};

const Hero3D = () => {
  return (
    <section style={{ height: '100vh', width: '100vw', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
            <RotatingCube />
          </Float>
          <Sparkles count={100} scale={10} size={4} speed={0.4} opacity={0.5} color="#d4af37" />
          <Environment preset="city" />
        </Canvas>
      </div>
      
      <div style={{ position: 'relative', zIndex: 10, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', pointerEvents: 'none', padding: '0 2rem' }}>
        <motion.h1 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          style={{ fontSize: 'clamp(3rem, 5vw, 6rem)', fontWeight: 700, margin: 0 }}
          className="gold-gradient"
        >
          EMPIRE RESTAURANT
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          style={{ fontSize: 'clamp(1rem, 2vw, 1.5rem)', color: 'var(--text-secondary)', marginTop: '1rem', maxWidth: '600px' }}
        >
          The Legendary Late-Night Highway Experience
        </motion.p>
      </div>
    </section>
  );
};

export default Hero3D;
