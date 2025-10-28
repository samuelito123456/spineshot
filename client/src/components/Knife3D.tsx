import * as THREE from "three";

interface Knife3DProps {
  bladeColor: string;
  handleColor: string;
  knifeId: string;
  opacity?: number;
}

export function Knife3D({ bladeColor, handleColor, knifeId, opacity = 1 }: Knife3DProps) {
  return (
    <group scale={[1.8, 1.8, 1.8]}>
      {/* Blade - simple rectangle like in shop */}
      <mesh position={[0, 0.3, 0]}>
        <boxGeometry args={[0.1, 0.55, 0.03]} />
        <meshBasicMaterial 
          color={bladeColor}
          transparent={opacity < 1}
          opacity={opacity}
        />
      </mesh>
      
      {/* Blade shine - bright strip */}
      <mesh position={[0.02, 0.3, 0.016]}>
        <boxGeometry args={[0.03, 0.5, 0.001]} />
        <meshBasicMaterial 
          color="#ffffff"
          transparent
          opacity={0.6 * opacity}
        />
      </mesh>
      
      {/* Blade tip - triangle */}
      <mesh position={[0, 0.6, 0]}>
        <coneGeometry args={[0.055, 0.15, 3]} />
        <meshBasicMaterial 
          color={bladeColor}
          transparent={opacity < 1}
          opacity={opacity}
        />
      </mesh>
      
      {/* Guard - small bar */}
      <mesh position={[0, 0.02, 0]}>
        <boxGeometry args={[0.16, 0.03, 0.04]} />
        <meshBasicMaterial 
          color="#808080"
          transparent={opacity < 1}
          opacity={opacity}
        />
      </mesh>
      
      {/* Guard highlight */}
      <mesh position={[0, 0.025, 0.021]}>
        <boxGeometry args={[0.14, 0.015, 0.001]} />
        <meshBasicMaterial 
          color="#a0a0a0"
          transparent
          opacity={0.8 * opacity}
        />
      </mesh>
      
      {/* Handle - simple rectangle */}
      <mesh position={[0, -0.15, 0]}>
        <boxGeometry args={[0.11, 0.35, 0.045]} />
        <meshBasicMaterial 
          color={handleColor}
          transparent={opacity < 1}
          opacity={opacity}
        />
      </mesh>
      
      {/* Handle grip lines */}
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[0, -0.25 + i * 0.12, 0.023]}>
          <boxGeometry args={[0.11, 0.015, 0.001]} />
          <meshBasicMaterial 
            color="#000000"
            transparent
            opacity={0.4 * opacity}
          />
        </mesh>
      ))}
      
      {/* Handle highlight */}
      <mesh position={[0.04, -0.15, 0.023]}>
        <boxGeometry args={[0.025, 0.3, 0.001]} />
        <meshBasicMaterial 
          color="#ffffff"
          transparent
          opacity={0.15 * opacity}
        />
      </mesh>
      
      {/* Pommel - small circle at bottom */}
      <mesh position={[0, -0.34, 0]}>
        <cylinderGeometry args={[0.065, 0.065, 0.05, 16]} />
        <meshBasicMaterial 
          color={handleColor}
          transparent={opacity < 1}
          opacity={opacity}
        />
      </mesh>
      
      {/* Pommel highlight */}
      <mesh position={[0.02, -0.33, 0.026]}>
        <cylinderGeometry args={[0.025, 0.025, 0.04, 8]} />
        <meshBasicMaterial 
          color="#ffffff"
          transparent
          opacity={0.2 * opacity}
        />
      </mesh>
    </group>
  );
}
