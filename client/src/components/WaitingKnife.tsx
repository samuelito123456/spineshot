import { useRef } from "react";
import { useKnives } from "@/lib/stores/useKnives";
import { Knife3D } from "./Knife3D";
import * as THREE from "three";

export function WaitingKnife() {
  const meshRef = useRef<THREE.Group>(null);
  const currentKnife = useKnives((state) => state.getCurrentKnife());

  return (
    <group ref={meshRef} position={[0, -4, 0]}>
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
