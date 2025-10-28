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
  const duration = 0.12;
  const startTime = useRef(Date.now());
  const [hasLanded, setHasLanded] = useState(false);

  useFrame(() => {
    if (!meshRef.current) return;
    
    const elapsed = (Date.now() - startTime.current) / 1000;
    const progress = Math.min(elapsed / duration, 1);
    
    // Simple straight movement up
    const y = startY + (endY - startY) * progress;
    meshRef.current.position.y = y;
    
    // Simple "stick" effect on impact
    if (progress >= 1 && !hasLanded) {
      setHasLanded(true);
      onLanded();
    }
  });

  return (
    <group ref={meshRef} position={[0, startY, 0]}>
      <Knife3D 
        bladeColor={currentKnife.bladeColor}
        handleColor={currentKnife.handleColor}
        knifeId={currentKnife.id}
      />
    </group>
  );
}
