import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { useKnives } from "@/lib/stores/useKnives";
import { Knife3D } from "./Knife3D";
import * as THREE from "three";

interface BouncingKnifeProps {
  onComplete: () => void;
}

export function BouncingKnife({ onComplete }: BouncingKnifeProps) {
  const meshRef = useRef<THREE.Group>(null);
  const currentKnife = useKnives((state) => state.getCurrentKnife());
  const startY = -2.2;
  const endY = -5;
  const duration = 0.6;
  const startTime = useRef(Date.now());
  const [hasCompleted, setHasCompleted] = useState(false);
  const [opacity, setOpacity] = useState(1);

  useFrame(() => {
    if (!meshRef.current) return;
    
    const elapsed = (Date.now() - startTime.current) / 1000;
    const progress = Math.min(elapsed / duration, 1);
    
    // Bounce back with gravity effect
    const bounceHeight = Math.sin(progress * Math.PI) * 2;
    const y = startY - bounceHeight + (endY - startY) * progress;
    
    meshRef.current.position.y = y;
    
    // Spinning rotation during bounce
    meshRef.current.rotation.z = progress * Math.PI * 4;
    
    // Update opacity
    setOpacity(1 - progress * 0.8);
    
    // When animation complete
    if (progress >= 1 && !hasCompleted) {
      setHasCompleted(true);
      onComplete();
    }
  });

  return (
    <group ref={meshRef} position={[0, startY, 0]}>
      <Knife3D 
        bladeColor={currentKnife.bladeColor}
        handleColor={currentKnife.handleColor}
        knifeId={currentKnife.id}
        opacity={opacity}
      />
    </group>
  );
}
