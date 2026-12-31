import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Html, useTexture } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette, ChromaticAberration, DepthOfField } from '@react-three/postprocessing';
import { ACESFilmicToneMapping, Vector2 } from 'three';
import Flag from './Flag';
import Particles from './Particles';
import { usePrefersReducedMotion } from '../../hooks/useMisc';

function Castle() {
  const stone = '#3a332d';
  const dark = '#26211d';
  const towers: [number, number, number, number][] = [
    [-4.2, 2.2, -3, 1.1],
    [4.2, 2.2, -3, 1.1],
    [0, 3.2, -4.5, 1.6],
    [-6.5, 1.5, -5.5, 0.8],
    [6.5, 1.5, -5.5, 0.8],
  ];
  return (
    <group>
      {towers.map(([x, y, z, r], i) => (
        <group key={i} position={[x, y, z]}>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[r, r * 1.08, y * 2, 20]} />
            <meshStandardMaterial color={stone} roughness={0.92} metalness={0.05} />
          </mesh>
          <mesh position={[0, y + r * 0.7, 0]}>
            <coneGeometry args={[r * 1.35, r * 1.8, 20]} />
            <meshStandardMaterial color={dark} roughness={0.85} />
          </mesh>
          <mesh position={[0, y + r * 1.75, 0]}>
            <sphereGeometry args={[r * 0.16, 12, 12]} />
            <meshStandardMaterial color="#F3CE1B" emissive="#F3CE1B" emissiveIntensity={2.2} />
          </mesh>
        </group>
      ))}
      {/* curtain wall */}
      <mesh position={[0, 1.5, -2.5]}>
        <boxGeometry args={[9, 3, 0.7]} />
        <meshStandardMaterial color={dark} roughness={0.95} />
      </mesh>
      {/* gate */}
      <mesh position={[0, 1.3, -2.1]}>
        <boxGeometry args={[1.6, 2.6, 0.2]} />
        <meshStandardMaterial color="#120f0d" />
      </mesh>
      <pointLight position={[0, 1.4, -1.6]} color="#F3CE1B" intensity={6} distance={7} />
      <mesh position={[0, 4.6, -4.5]}>
        <cylinderGeometry args={[0.07, 0.07, 2.6, 8]} />
        <meshStandardMaterial color="#1a1613" />
      </mesh>
    </group>
  );
}

function Knight() {
  const tex = useTexture(`${import.meta.env.BASE_URL}assets/hero-knight.webp`);
  return (
    <Float speed={1.1} rotationIntensity={0.15} floatIntensity={0.4}>
      <mesh position={[-2.4, 1.5, 0.6]} rotation={[0, 0.35, 0]}>
        <planeGeometry args={[3.4, 4.4]} />
        <meshBasicMaterial map={tex} transparent toneMapped={false} />
      </mesh>
    </Float>
  );
}

function Rig() {
  useFrame(({ camera, pointer }) => {
    camera.position.x += (pointer.x * 0.9 - camera.position.x) * 0.04;
    camera.position.y += (1.9 + pointer.y * 0.45 - camera.position.y) * 0.04;
    camera.lookAt(0, 2.4, -2);
  });
  return null;
}

export default function HeroScene() {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  if (reduced) {
    return (
      <div className="absolute inset-0 bg-cover bg-center opacity-60" style={{ backgroundImage: `url(${import.meta.env.BASE_URL}assets/ref-wide-1.webp)` }} />
    );
  }
  return (
    <div ref={ref} className="absolute inset-0">
      <Canvas camera={{ position: [0, 1.9, 9.5], fov: 42 }} dpr={[1, 1.7]} shadows gl={{ antialias: true, toneMapping: ACESFilmicToneMapping, toneMappingExposure: 1.05 }}>
        <color attach="background" args={['#120d0a']} />
        <fog attach="fog" args={['#1b110c', 9, 26]} />
        <Suspense fallback={null}>
          <Environment preset="sunset" background={false} />
          <ambientLight intensity={0.35} color="#F8DEB8" />
          <directionalLight position={[7, 10, 5]} intensity={2.6} color="#FFC98A" castShadow shadow-mapSize={[1024, 1024]} />
          <directionalLight position={[-6, 4, 2]} intensity={0.8} color="#9FB4D8" />
          <Castle />
          <Knight />
          <Flag position={[0, 5.2, -4.4]} />
          <Particles />
          <Rig />
          <EffectComposer multisampling={0}>
            <DepthOfField focusDistance={0.012} focalLength={0.045} bokehScale={2.4} height={480} />
            <Bloom intensity={0.85} luminanceThreshold={0.55} luminanceSmoothing={0.3} mipmapBlur />
            <ChromaticAberration offset={new Vector2(0.0007, 0.0005)} radialModulation={false} modulationOffset={0} />
            <Vignette eskil={false} offset={0.22} darkness={0.82} />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  );
}
