import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useKnives } from "@/lib/stores/useKnives";
import * as THREE from "three";

interface FlyingKnifeProps {
  onLanded: () => void;
}

export function FlyingKnife({ onLanded }: FlyingKnifeProps) {
  const meshRef = useRef<THREE.Group>(null);
  const currentKnife = useKnives((state) => state.getCurrentKnife());
  const startY = -6;
  const endY = -2.2;
  const duration = 0.3;
  const startTime = useRef(Date.now());

  useFrame(() => {
    if (!meshRef.current) return;
    
    const elapsed = (Date.now() - startTime.current) / 1000;
    const progress = Math.min(elapsed / duration, 1);
    
    // Smooth easing
    const eased = 1 - Math.pow(1 - progress, 3);
    const y = startY + (endY - startY) * eased;
    
    meshRef.current.position.y = y;
    
    // When knife reaches target
    if (progress >= 1) {
      onLanded();
    }
  });

  return (
    <group ref={meshRef} position={[0, startY, 0]}>
      <mesh rotation={[0, 0, 0]}>
        <group>
          {/* Knife blade */}
          <mesh position={[0, 0.4, 0]}>
            <boxGeometry args={[0.08, 0.8, 0.02]} />
            <meshStandardMaterial color={currentKnife.bladeColor} metalness={0.8} roughness={0.2} />
          </mesh>
          
          {/* Knife handle */}
          <mesh position={[0, -0.15, 0]}>
            <boxGeometry args={[0.12, 0.3, 0.04]} />
            <meshStandardMaterial color={currentKnife.handleColor} />
          </mesh>
          
          {/* Blade tip */}
          <mesh position={[0, 0.85, 0]}>
            <coneGeometry args={[0.04, 0.15, 4]} />
            <meshStandardMaterial color={currentKnife.bladeColor} metalness={0.8} roughness={0.2} />
          </mesh>
        </group>
      </mesh>
    </group>
  );
}
