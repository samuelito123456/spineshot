import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { useKnives } from "@/lib/stores/useKnives";
import { Knife3D } from "./Knife3D";
import * as THREE from "three";

interface FlyingKnifeProps {
  onLanded: () => void;
}

export function FlyingKnife({ onLanded }: FlyingKnifeProps) {
  const meshRef = useRef<THREE.Group>(null);
  const currentKnife = useKnives((state) => state.getCurrentKnife());
  const startY = -4;
  const endY = -2.2;
  const duration = 0.15;
  const startTime = useRef(Date.now());
  const [hasLanded, setHasLanded] = useState(false);

  useFrame(() => {
    if (!meshRef.current) return;
    
    const elapsed = (Date.now() - startTime.current) / 1000;
    const progress = Math.min(elapsed / duration, 1);
    
    // Smooth easing with bounce effect
    const eased = 1 - Math.pow(1 - progress, 3);
    const y = startY + (endY - startY) * eased;
    
    meshRef.current.position.y = y;
    
    // Rotation spin during flight
    meshRef.current.rotation.z = progress * Math.PI * 0.15;
    
    // Scale effect - slight grow during flight
    const scale = 1 + progress * 0.15;
    meshRef.current.scale.set(scale, scale, scale);
    
    // Wobble effect when landing
    if (progress > 0.85 && !hasLanded) {
      const wobble = Math.sin((progress - 0.85) * 40) * 0.05;
      meshRef.current.rotation.z += wobble;
    }
    
    // When knife reaches target
    if (progress >= 1 && !hasLanded) {
      setHasLanded(true);
      onLanded();
    }
  });

  return (
    <group ref={meshRef} position={[0, startY, 0]}>
      <mesh rotation={[0, 0, 0]}>
        <Knife3D 
          bladeColor={currentKnife.bladeColor}
          handleColor={currentKnife.handleColor}
          knifeId={currentKnife.id}
        />
      </mesh>
    </group>
  );
}
