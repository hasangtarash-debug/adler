import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Points, BufferGeometry, Float32BufferAttribute, Color } from 'three';

export default function Particles({ count = 260 }: { count?: number }) {
  const ref = useRef<Points>(null);
  const geo = useMemo(() => {
    const g = new BufferGeometry();
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 26;
      pos[i * 3 + 1] = Math.random() * 12 - 1;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 18 - 2;
    }
    g.setAttribute('position', new Float32BufferAttribute(pos, 3));
    return g;
  }, [count]);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.elapsedTime * 0.02;
    ref.current.position.y = Math.sin(clock.elapsedTime * 0.3) * 0.15;
  });
  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial color={new Color('#F3CE1B')} size={0.035} transparent opacity={0.75} sizeAttenuation depthWrite={false} />
    </points>
  );
}
