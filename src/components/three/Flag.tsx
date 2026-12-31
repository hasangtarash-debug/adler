import { useMemo, useRef } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { TextureLoader, DoubleSide, ShaderMaterial } from 'three';
import { flagVertex, flagFragment } from '../../shaders/flag';

export default function Flag({ position = [0, 5.2, 0] as [number, number, number] }) {
  const tex = useLoader(TextureLoader, `${import.meta.env.BASE_URL}assets/flag-germany.jpg`);
  const mat = useRef<ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uAmp: { value: 1 }, uTex: { value: tex } }),
    [tex],
  );
  useFrame((_, dt) => {
    if (mat.current) mat.current.uniforms.uTime.value += dt;
  });
  return (
    <mesh position={position} rotation={[0, 0.25, 0]}>
      <planeGeometry args={[2.6, 1.5, 48, 24]} />
      <shaderMaterial
        ref={mat}
        vertexShader={flagVertex}
        fragmentShader={flagFragment}
        uniforms={uniforms}
        side={DoubleSide}
      />
    </mesh>
  );
}
