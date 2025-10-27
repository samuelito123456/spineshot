import { useTexture } from "@react-three/drei";
import { useKnifeHit } from "@/lib/stores/useKnifeHit";
import * as THREE from "three";

export function RotatingTarget() {
  const woodTexture = useTexture("/textures/wood.jpg");
  const isBossStage = useKnifeHit((state) => state.isBossStage);
  const currentStage = useKnifeHit((state) => state.currentStage);
  
  // Configure texture
  woodTexture.wrapS = woodTexture.wrapT = THREE.RepeatWrapping;
  woodTexture.repeat.set(2, 2);
  
  // Different colors for boss stages
  const getBossColor = (stage: number) => {
    const bossNumber = Math.floor(stage / 5);
    const colors = ["#D2691E", "#FF6347", "#FFD700", "#FF69B4", "#9370DB", "#00CED1"];
    return colors[bossNumber % colors.length];
  };
  
  const targetColor = isBossStage ? getBossColor(currentStage) : "#8B4513";
  
  return (
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[2, 2, 0.4, 32]} />
      <meshStandardMaterial 
        map={woodTexture}
        color={targetColor}
      />
    </mesh>
  );
}
