import { StuckKnife } from "@/lib/stores/useKnifeHit";
import { useKnives } from "@/lib/stores/useKnives";
import * as THREE from "three";

interface StuckKnivesProps {
  knives: StuckKnife[];
}

export function StuckKnives({ knives }: StuckKnivesProps) {
  const currentKnife = useKnives((state) => state.getCurrentKnife());
  
  return (
    <>
      {knives.map((knife) => {
        // Position knife at the edge of the target (radius 2.0)
        // The knife sticks out from the target
        const radius = 2.3;
        const x = Math.cos(knife.angle) * radius;
        const y = Math.sin(knife.angle) * radius;
        
        return (
          <group key={knife.id} position={[x, y, 0.25]} rotation={[0, 0, knife.angle + Math.PI / 2]}>
            {/* Knife blade - pointing inward */}
            <mesh position={[0, 0.4, 0]}>
              <boxGeometry args={[0.08, 0.8, 0.02]} />
              <meshStandardMaterial color={currentKnife.bladeColor} metalness={0.8} roughness={0.2} />
            </mesh>
            
            {/* Knife handle - visible outside */}
            <mesh position={[0, -0.15, 0]}>
              <boxGeometry args={[0.12, 0.3, 0.04]} />
              <meshStandardMaterial color={currentKnife.handleColor} />
            </mesh>
            
            {/* Blade tip - embedded in target */}
            <mesh position={[0, 0.85, 0]}>
              <coneGeometry args={[0.04, 0.15, 4]} />
              <meshStandardMaterial color={currentKnife.bladeColor} metalness={0.8} roughness={0.2} />
            </mesh>
          </group>
        );
      })}
    </>
  );
}
