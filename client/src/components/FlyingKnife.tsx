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
  const [impactProgress, setImpactProgress] = useState(0);

  useFrame(() => {
    if (!meshRef.current) return;
    
    const elapsed = (Date.now() - startTime.current) / 1000;
    const progress = Math.min(elapsed / duration, 1);
    
    // Fast acceleration with sharp stop
    const eased = progress < 0.9 ? 
      1 - Math.pow(1 - progress / 0.9, 2.5) : 
      1;
    const y = startY + (endY - startY) * eased;
    
    meshRef.current.position.y = y;
    
    // Sharp rotation spin during flight
    meshRef.current.rotation.z = progress * Math.PI * 0.25;
    
    // Dynamic scale - compress on impact
    let scale = 1 + progress * 0.2;
    if (hasLanded && impactProgress < 1) {
      // Impact compression and bounce
      const impactPhase = impactProgress * Math.PI * 2;
      scale = 1 + Math.sin(impactPhase) * 0.3 * (1 - impactProgress);
    }
    meshRef.current.scale.set(scale, scale, scale);
    
    // Dramatic wobble effect when approaching target
    if (progress > 0.8 && !hasLanded) {
      const wobbleIntensity = (progress - 0.8) * 5;
      const wobble = Math.sin((progress - 0.8) * 60) * 0.12 * wobbleIntensity;
      meshRef.current.rotation.z += wobble;
    }
    
    // Impact vibration after landing
    if (hasLanded && impactProgress < 1) {
      setImpactProgress(prev => Math.min(prev + 0.08, 1));
      const vibration = Math.sin(impactProgress * 80) * 0.08 * (1 - impactProgress);
      meshRef.current.rotation.z += vibration;
      meshRef.current.position.x = Math.sin(impactProgress * 100) * 0.02 * (1 - impactProgress);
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
