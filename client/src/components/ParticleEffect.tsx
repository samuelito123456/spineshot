import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ParticleEffectProps {
  position: [number, number, number];
  color: string;
  count?: number;
  onComplete?: () => void;
}

export function ParticleEffect({ position, color, count = 10, onComplete }: ParticleEffectProps) {
  const particles = useRef<THREE.Group>(null);
  const startTime = useRef(Date.now());
  const duration = 0.8;
  
  const particleData = useMemo(() => {
    return Array.from({ length: count }, () => ({
      velocity: new THREE.Vector3(
        (Math.random() - 0.5) * 3,
        (Math.random() - 0.5) * 3,
        (Math.random() - 0.5) * 1
      ),
      size: 0.05 + Math.random() * 0.1
    }));
  }, [count]);

  useFrame(() => {
    if (!particles.current) return;
    
    const elapsed = (Date.now() - startTime.current) / 1000;
    const progress = elapsed / duration;
    
    if (progress >= 1) {
      if (onComplete) onComplete();
      return;
    }
    
    particles.current.children.forEach((particle, i) => {
      const vel = particleData[i].velocity;
      particle.position.x = position[0] + vel.x * elapsed;
      particle.position.y = position[1] + vel.y * elapsed - 4.9 * elapsed * elapsed; // gravity
      particle.position.z = position[2] + vel.z * elapsed;
      
      const scale = 1 - progress;
      particle.scale.setScalar(scale);
    });
  });

  return (
    <group ref={particles}>
      {particleData.map((data, i) => (
        <mesh key={i} position={[...position]}>
          <sphereGeometry args={[data.size, 8, 8]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} />
        </mesh>
      ))}
    </group>
  );
}
