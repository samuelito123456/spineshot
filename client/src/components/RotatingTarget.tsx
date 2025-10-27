import { useKnifeHit } from "@/lib/stores/useKnifeHit";
import { BossTarget } from "./BossTarget";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

export function RotatingTarget() {
  const isBossStage = useKnifeHit((state) => state.isBossStage);
  const woodTexture = useTexture("/textures/wood_target.jpg");
  
  // Configure wood texture for better appearance
  woodTexture.wrapS = woodTexture.wrapT = THREE.RepeatWrapping;
  woodTexture.repeat.set(3, 3);
  
  // Show boss target for boss stages
  if (isBossStage) {
    return <BossTarget />;
  }
  
  return (
    <group>
      {/* Main wooden circle */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <cylinderGeometry args={[2.1, 2.1, 0.3, 64]} />
        <meshStandardMaterial 
          map={woodTexture}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>
      
      {/* Concentric circles - yellow rings */}
      {[
        { radius: 1.9, color: '#FFD700' },
        { radius: 1.5, color: '#FFA500' },
        { radius: 1.1, color: '#FFD700' },
        { radius: 0.7, color: '#FFA500' },
        { radius: 0.3, color: '#FFD700' }
      ].map((ring, i) => (
        <mesh key={i} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.16]}>
          <ringGeometry args={[ring.radius, ring.radius + 0.35, 64]} />
          <meshBasicMaterial 
            color={ring.color}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
      
      {/* Center circle */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.17]}>
        <circleGeometry args={[0.3, 32]} />
        <meshBasicMaterial color="#FF6B35" />
      </mesh>
      
      {/* Dark wooden edge for depth */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.02]}>
        <cylinderGeometry args={[2.15, 2.15, 0.05, 64]} />
        <meshStandardMaterial 
          map={woodTexture}
          color="#5D3A1A"
          roughness={0.9}
        />
      </mesh>
    </group>
  );
}
