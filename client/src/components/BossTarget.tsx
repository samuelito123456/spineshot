import { useKnifeHit } from "@/lib/stores/useKnifeHit";
import * as THREE from "three";

export function BossTarget() {
  const currentStage = useKnifeHit((state) => state.currentStage);
  const bossNumber = Math.floor(currentStage / 5);
  
  // Different boss targets based on stage
  const getBossType = () => {
    const types = [
      { color: "#FFD700", name: "Cheese Wheel", segments: 8 },
      { color: "#FF6347", name: "Tomato", segments: 16 },
      { color: "#FF69B4", name: "Donut", segments: 32 },
      { color: "#9370DB", name: "Purple Fruit", segments: 12 },
      { color: "#00CED1", name: "Blue Target", segments: 20 },
      { color: "#FFA500", name: "Orange", segments: 16 }
    ];
    return types[bossNumber % types.length];
  };
  
  const boss = getBossType();
  
  return (
    <group rotation={[Math.PI / 2, 0, 0]}>
      {/* Main disc */}
      <mesh>
        <cylinderGeometry args={[2, 2, 0.4, boss.segments]} />
        <meshStandardMaterial 
          color={boss.color}
          metalness={0.3}
          roughness={0.6}
        />
      </mesh>
      
      {/* Boss pattern - inner circle */}
      <mesh position={[0, 0, 0.21]}>
        <cylinderGeometry args={[0.8, 0.8, 0.02, 16]} />
        <meshStandardMaterial 
          color="#FFFFFF"
          opacity={0.3}
          transparent
        />
      </mesh>
      
      {/* Boss pattern - outer ring */}
      {Array.from({ length: boss.segments / 2 }).map((_, i) => {
        const angle = (i * Math.PI * 2) / (boss.segments / 2);
        const x = Math.cos(angle) * 1.5;
        const y = Math.sin(angle) * 1.5;
        return (
          <mesh key={i} position={[x, y, 0.21]}>
            <cylinderGeometry args={[0.15, 0.15, 0.02, 8]} />
            <meshStandardMaterial 
              color="#FFFFFF"
              opacity={0.4}
              transparent
            />
          </mesh>
        );
      })}
    </group>
  );
}
