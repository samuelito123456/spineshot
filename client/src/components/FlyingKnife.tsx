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
  const [impactProgress, setImpactProgress] = useState(0);

  useFrame(() => {
    if (!meshRef.current) return;
    
    const elapsed = (Date.now() - startTime.current) / 1000;
    const progress = Math.min(elapsed / duration, 1);
    
    // Realistic trajectory with slight arc
    const eased = 1 - Math.pow(1 - progress, 3);
    const y = startY + (endY - startY) * eased;
    
    // Slight forward arc motion (like real throw)
    const arc = Math.sin(progress * Math.PI) * 0.15;
    
    meshRef.current.position.y = y;
    meshRef.current.position.z = arc;
    
    // Realistic spinning - multiple rotations like thrown knife
    const spinSpeed = 3; // Number of full rotations
    meshRef.current.rotation.z = progress * Math.PI * 2 * spinSpeed;
    
    // Slight scale increase as knife approaches (gets closer)
    const scale = 0.85 + progress * 0.35;
    
    // Impact effect
    if (hasLanded && impactProgress < 1) {
      setImpactProgress(prev => Math.min(prev + 0.1, 1));
      
      // Quick vibration on impact
      const vibration = Math.sin(impactProgress * 100) * 0.05 * (1 - impactProgress);
      meshRef.current.rotation.z += vibration;
      
      // Slight bounce back effect
      const bounce = Math.sin(impactProgress * Math.PI) * 0.08 * (1 - impactProgress);
      meshRef.current.position.y += bounce;
    }
    
    meshRef.current.scale.set(scale, scale, scale);
    
    // When knife reaches target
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
