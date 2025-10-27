import { StuckKnife } from "@/lib/stores/useKnifeHit";
import * as THREE from "three";

interface StuckKnivesProps {
  knives: StuckKnife[];
}

export function StuckKnives({ knives }: StuckKnivesProps) {
  return (
    <>
      {knives.map((knife) => {
        const x = Math.cos(knife.angle) * 2.2;
        const y = Math.sin(knife.angle) * 2.2;
        
        return (
          <group key={knife.id} position={[x, y, 0.3]} rotation={[0, 0, knife.angle + Math.PI / 2]}>
            {/* Knife blade */}
            <mesh position={[0, 0.4, 0]}>
              <boxGeometry args={[0.08, 0.8, 0.02]} />
              <meshStandardMaterial color="#C0C0C0" metalness={0.8} roughness={0.2} />
            </mesh>
            
            {/* Knife handle */}
            <mesh position={[0, -0.15, 0]}>
              <boxGeometry args={[0.12, 0.3, 0.04]} />
              <meshStandardMaterial color="#2C1810" />
            </mesh>
            
            {/* Blade tip */}
            <mesh position={[0, 0.85, 0]}>
              <coneGeometry args={[0.04, 0.15, 4]} />
              <meshStandardMaterial color="#C0C0C0" metalness={0.8} roughness={0.2} />
            </mesh>
          </group>
        );
      })}
    </>
  );
}
