import * as THREE from "three";

interface Knife3DProps {
  bladeColor: string;
  handleColor: string;
  knifeId: string;
  opacity?: number;
}

export function Knife3D({ bladeColor, handleColor, knifeId, opacity = 1 }: Knife3DProps) {
  return (
    <group>
      {/* Blade - sharp and clear */}
      <mesh position={[0, 0.45, 0]} castShadow>
        <boxGeometry args={[0.15, 1.2, 0.08]} />
        <meshStandardMaterial 
          color={bladeColor}
          metalness={0.95}
          roughness={0.15}
          transparent={opacity < 1}
          opacity={opacity}
          emissive={bladeColor}
          emissiveIntensity={0.2}
        />
      </mesh>
      
      {/* Blade shine strip */}
      <mesh position={[0.04, 0.45, 0.041]}>
        <boxGeometry args={[0.04, 1.15, 0.002]} />
        <meshBasicMaterial 
          color="#ffffff"
          transparent
          opacity={0.7 * opacity}
        />
      </mesh>
      
      {/* Blade edge - darker */}
      <mesh position={[-0.075, 0.45, 0]}>
        <boxGeometry args={[0.01, 1.2, 0.085]} />
        <meshStandardMaterial 
          color="#666666"
          metalness={0.9}
          roughness={0.3}
          transparent={opacity < 1}
          opacity={opacity}
        />
      </mesh>
      
      {/* Blade tip */}
      <mesh position={[0, 1.1, 0]} rotation={[0, 0, 0]} castShadow>
        <coneGeometry args={[0.08, 0.25, 8]} />
        <meshStandardMaterial 
          color={bladeColor}
          metalness={0.95}
          roughness={0.15}
          transparent={opacity < 1}
          opacity={opacity}
          emissive={bladeColor}
          emissiveIntensity={0.2}
        />
      </mesh>
      
      {/* Guard between blade and handle */}
      <mesh position={[0, -0.18, 0]} castShadow>
        <boxGeometry args={[0.25, 0.08, 0.12]} />
        <meshStandardMaterial 
          color="#808080"
          metalness={0.9}
          roughness={0.2}
          transparent={opacity < 1}
          opacity={opacity}
        />
      </mesh>
      
      {/* Guard shine */}
      <mesh position={[0, -0.18, 0.061]}>
        <boxGeometry args={[0.23, 0.05, 0.002]} />
        <meshBasicMaterial 
          color="#ffffff"
          transparent
          opacity={0.5 * opacity}
        />
      </mesh>
      
      {/* Handle - main body */}
      <mesh position={[0, -0.45, 0]} castShadow>
        <cylinderGeometry args={[0.09, 0.09, 0.5, 16]} />
        <meshStandardMaterial 
          color={handleColor}
          roughness={0.6}
          metalness={0.15}
          transparent={opacity < 1}
          opacity={opacity}
        />
      </mesh>
      
      {/* Handle grip grooves */}
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[0, -0.55 + i * 0.15, 0]}>
          <torusGeometry args={[0.095, 0.012, 8, 16]} />
          <meshStandardMaterial 
            color="#000000"
            roughness={0.9}
            transparent={opacity < 1}
            opacity={opacity * 0.8}
          />
        </mesh>
      ))}
      
      {/* Handle highlight */}
      <mesh position={[0.06, -0.45, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.45, 8]} />
        <meshBasicMaterial 
          color="#ffffff"
          transparent
          opacity={0.25 * opacity}
        />
      </mesh>
      
      {/* Pommel (bottom cap) */}
      <mesh position={[0, -0.72, 0]} castShadow>
        <sphereGeometry args={[0.11, 12, 12]} />
        <meshStandardMaterial 
          color={handleColor}
          roughness={0.5}
          metalness={0.25}
          transparent={opacity < 1}
          opacity={opacity}
        />
      </mesh>
      
      {/* Pommel highlight */}
      <mesh position={[0.05, -0.68, 0.05]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshBasicMaterial 
          color="#ffffff"
          transparent
          opacity={0.35 * opacity}
        />
      </mesh>
    </group>
  );
}
