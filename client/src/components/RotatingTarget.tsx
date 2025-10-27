import { useTexture } from "@react-three/drei";
import { useKnifeHit } from "@/lib/stores/useKnifeHit";
import { BossTarget } from "./BossTarget";
import * as THREE from "three";

export function RotatingTarget() {
  const woodTexture = useTexture("/textures/wood.jpg");
  const isBossStage = useKnifeHit((state) => state.isBossStage);
  
  // Configure texture
  woodTexture.wrapS = woodTexture.wrapT = THREE.RepeatWrapping;
  woodTexture.repeat.set(2, 2);
  
  // Show boss target for boss stages
  if (isBossStage) {
    return <BossTarget />;
  }
  
  return (
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[2, 2, 0.4, 32]} />
      <meshStandardMaterial 
        map={woodTexture}
        color="#8B4513"
      />
    </mesh>
  );
}
