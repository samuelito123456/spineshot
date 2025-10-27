import { StuckKnife } from "@/lib/stores/useKnifeHit";
import { useKnives } from "@/lib/stores/useKnives";
import { Knife3D } from "./Knife3D";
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
            <Knife3D 
              bladeColor={currentKnife.bladeColor}
              handleColor={currentKnife.handleColor}
              knifeId={currentKnife.id}
            />
          </group>
        );
      })}
    </>
  );
}
