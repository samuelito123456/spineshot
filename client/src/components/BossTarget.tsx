import { useTexture } from "@react-three/drei";
import * as THREE from "three";

export function BossTarget() {
  const stoneTexture = useTexture("/textures/stone.jpg");
  
  // Configure stone texture
  stoneTexture.wrapS = stoneTexture.wrapT = THREE.RepeatWrapping;
  stoneTexture.repeat.set(2, 2);
  
  return (
    <group rotation={[Math.PI / 2, 0, 0]}>
      {/* Main stone circle */}
      <mesh>
        <cylinderGeometry args={[2.1, 2.1, 0.3, 64]} />
        <meshStandardMaterial 
          map={stoneTexture}
          roughness={0.9}
          metalness={0.1}
        />
      </mesh>
      
      {/* Dark edges for depth */}
      <mesh position={[0, 0, -0.02]}>
        <cylinderGeometry args={[2.15, 2.15, 0.05, 64]} />
        <meshStandardMaterial 
          map={stoneTexture}
          color="#4A4A4A"
          roughness={0.95}
        />
      </mesh>
      
      {/* Golden glow effect for boss */}
      <mesh>
        <cylinderGeometry args={[2.3, 2.3, 0.02, 32]} />
        <meshStandardMaterial 
          color="#FFD700"
          opacity={0.3}
          transparent
          emissive="#FFD700"
          emissiveIntensity={0.5}
        />
      </mesh>
    </group>
  );
}
