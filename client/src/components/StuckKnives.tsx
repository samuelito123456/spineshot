import { StuckKnife } from "@/lib/stores/useKnifeHit";
import { useKnives } from "@/lib/stores/useKnives";
import { useKnifeHit } from "@/lib/stores/useKnifeHit";
import { Knife3D } from "./Knife3D";
import { useFrame } from "@react-three/fiber";
import { useRef, useState, useEffect } from "react";
import * as THREE from "three";

interface StuckKnivesProps {
  knives: StuckKnife[];
}

export function StuckKnives({ knives }: StuckKnivesProps) {
  const currentKnife = useKnives((state) => state.getCurrentKnife());
  const phase = useKnifeHit((state) => state.phase);
  const [exploding, setExploding] = useState(false);
  const [explosionProgress, setExplosionProgress] = useState(0);
  
  // Trigger explosion when level completes
  useEffect(() => {
    if (phase === "level_complete") {
      setExploding(true);
      setExplosionProgress(0);
    } else {
      setExploding(false);
      setExplosionProgress(0);
    }
  }, [phase]);
  
  // Animate explosion
  useFrame((state, delta) => {
    if (exploding && explosionProgress < 1) {
      setExplosionProgress(prev => Math.min(prev + delta * 2.5, 1));
    }
  });
  
  return (
    <>
      {knives.map((knife) => {
        // Position knife at the edge of the target (radius 2.0)
        // The knife sticks out from the target
        const radius = 2.3;
        const baseX = Math.cos(knife.angle) * radius;
        const baseY = Math.sin(knife.angle) * radius;
        
        // If exploding, animate knives flying outward
        let x = baseX;
        let y = baseY;
        let z = 0.25;
        let rotation = knife.angle + Math.PI / 2;
        let scale = 1;
        let opacity = 1;
        
        if (exploding) {
          const moveDistance = explosionProgress * 12;
          x = baseX + Math.cos(knife.angle) * moveDistance;
          y = baseY + Math.sin(knife.angle) * moveDistance;
          z = 0.25 + explosionProgress * 4;
          rotation = knife.angle + Math.PI / 2 + explosionProgress * Math.PI * 4;
          scale = 1 + explosionProgress * 0.5;
          opacity = 1 - explosionProgress;
        }
        
        return (
          <group 
            key={knife.id} 
            position={[x, y, z]} 
            rotation={[0, 0, rotation]}
            scale={[scale, scale, scale]}
          >
            <Knife3D 
              bladeColor={currentKnife.bladeColor}
              handleColor={currentKnife.handleColor}
              knifeId={currentKnife.id}
              opacity={opacity}
            />
          </group>
        );
      })}
    </>
  );
}
