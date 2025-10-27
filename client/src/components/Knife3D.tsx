import * as THREE from "three";

interface Knife3DProps {
  bladeColor: string;
  handleColor: string;
  knifeId: string;
}

export function Knife3D({ bladeColor, handleColor, knifeId }: Knife3DProps) {
  // Different blade shapes based on knife ID
  const getBladeShape = () => {
    switch (knifeId) {
      case "classic":
        return (
          <>
            {/* Standard blade */}
            <mesh position={[0, 0.4, 0]}>
              <boxGeometry args={[0.08, 0.8, 0.02]} />
              <meshStandardMaterial color={bladeColor} metalness={0.9} roughness={0.1} />
            </mesh>
            <mesh position={[0, 0.85, 0]}>
              <coneGeometry args={[0.04, 0.15, 4]} />
              <meshStandardMaterial color={bladeColor} metalness={0.9} roughness={0.1} />
            </mesh>
          </>
        );
      
      case "shadow":
        return (
          <>
            {/* Curved blade */}
            <mesh position={[0, 0.4, 0]}>
              <boxGeometry args={[0.1, 0.75, 0.025]} />
              <meshStandardMaterial color={bladeColor} metalness={0.8} roughness={0.2} />
            </mesh>
            <mesh position={[0.02, 0.82, 0]}>
              <coneGeometry args={[0.05, 0.2, 3]} />
              <meshStandardMaterial color={bladeColor} metalness={0.8} roughness={0.2} />
            </mesh>
          </>
        );
      
      case "crimson":
        return (
          <>
            {/* Wide blade */}
            <mesh position={[0, 0.45, 0]}>
              <boxGeometry args={[0.12, 0.85, 0.02]} />
              <meshStandardMaterial color={bladeColor} metalness={0.85} roughness={0.15} />
            </mesh>
            <mesh position={[0, 0.9, 0]}>
              <coneGeometry args={[0.06, 0.12, 4]} />
              <meshStandardMaterial color={bladeColor} metalness={0.85} roughness={0.15} />
            </mesh>
          </>
        );
      
      case "royal":
        return (
          <>
            {/* Ornate blade */}
            <mesh position={[0, 0.4, 0]}>
              <boxGeometry args={[0.09, 0.8, 0.02]} />
              <meshStandardMaterial color={bladeColor} metalness={0.95} roughness={0.05} />
            </mesh>
            {/* Serrated edge */}
            {[0, 1, 2, 3].map((i) => (
              <mesh key={i} position={[0.05, 0.2 + i * 0.2, 0]}>
                <boxGeometry args={[0.02, 0.08, 0.02]} />
                <meshStandardMaterial color={bladeColor} metalness={0.95} roughness={0.05} />
              </mesh>
            ))}
            <mesh position={[0, 0.85, 0]}>
              <coneGeometry args={[0.045, 0.15, 4]} />
              <meshStandardMaterial color={bladeColor} metalness={0.95} roughness={0.05} />
            </mesh>
          </>
        );
      
      case "golden":
        return (
          <>
            {/* Golden blade with shine */}
            <mesh position={[0, 0.4, 0]}>
              <boxGeometry args={[0.08, 0.8, 0.03]} />
              <meshStandardMaterial 
                color={bladeColor} 
                metalness={1} 
                roughness={0.1}
                emissive={bladeColor}
                emissiveIntensity={0.2}
              />
            </mesh>
            <mesh position={[0, 0.85, 0]}>
              <coneGeometry args={[0.04, 0.15, 6]} />
              <meshStandardMaterial 
                color={bladeColor} 
                metalness={1} 
                roughness={0.1}
                emissive={bladeColor}
                emissiveIntensity={0.2}
              />
            </mesh>
          </>
        );
      
      case "obsidian":
        return (
          <>
            {/* Dark jagged blade */}
            <mesh position={[0, 0.4, 0]}>
              <boxGeometry args={[0.1, 0.8, 0.02]} />
              <meshStandardMaterial color={bladeColor} metalness={0.7} roughness={0.3} />
            </mesh>
            {/* Jagged edges */}
            {[-0.05, 0.05].map((x, idx) => (
              <mesh key={idx} position={[x, 0.6, 0]}>
                <coneGeometry args={[0.03, 0.1, 3]} />
                <meshStandardMaterial color={bladeColor} metalness={0.7} roughness={0.3} />
              </mesh>
            ))}
            <mesh position={[0, 0.85, 0]}>
              <coneGeometry args={[0.05, 0.15, 3]} />
              <meshStandardMaterial color={bladeColor} metalness={0.7} roughness={0.3} />
            </mesh>
          </>
        );
      
      case "diamond":
        return (
          <>
            {/* Crystal blade */}
            <mesh position={[0, 0.4, 0]}>
              <boxGeometry args={[0.07, 0.8, 0.025]} />
              <meshStandardMaterial 
                color={bladeColor} 
                metalness={1} 
                roughness={0}
                transparent
                opacity={0.9}
                emissive={bladeColor}
                emissiveIntensity={0.4}
              />
            </mesh>
            <mesh position={[0, 0.85, 0]}>
              <coneGeometry args={[0.035, 0.15, 8]} />
              <meshStandardMaterial 
                color={bladeColor} 
                metalness={1} 
                roughness={0}
                transparent
                opacity={0.9}
                emissive={bladeColor}
                emissiveIntensity={0.4}
              />
            </mesh>
          </>
        );
      
      default:
        // Default blade
        return (
          <>
            <mesh position={[0, 0.4, 0]}>
              <boxGeometry args={[0.08, 0.8, 0.02]} />
              <meshStandardMaterial color={bladeColor} metalness={0.85} roughness={0.15} />
            </mesh>
            <mesh position={[0, 0.85, 0]}>
              <coneGeometry args={[0.04, 0.15, 4]} />
              <meshStandardMaterial color={bladeColor} metalness={0.85} roughness={0.15} />
            </mesh>
          </>
        );
    }
  };
  
  // Different handle shapes
  const getHandleShape = () => {
    switch (knifeId) {
      case "classic":
        return (
          <>
            <mesh position={[0, -0.15, 0]}>
              <boxGeometry args={[0.12, 0.3, 0.04]} />
              <meshStandardMaterial color={handleColor} roughness={0.6} />
            </mesh>
            {/* Handle grip lines */}
            {[0, 1].map((i) => (
              <mesh key={i} position={[0, -0.25 + i * 0.15, 0.021]}>
                <boxGeometry args={[0.13, 0.02, 0.01]} />
                <meshStandardMaterial color="#000000" />
              </mesh>
            ))}
          </>
        );
      
      case "royal":
        return (
          <>
            {/* Ornate handle */}
            <mesh position={[0, -0.15, 0]}>
              <cylinderGeometry args={[0.07, 0.06, 0.3, 8]} />
              <meshStandardMaterial color={handleColor} roughness={0.5} metalness={0.3} />
            </mesh>
            {/* Pommel */}
            <mesh position={[0, -0.35, 0]}>
              <sphereGeometry args={[0.08, 8, 8]} />
              <meshStandardMaterial color={handleColor} roughness={0.5} metalness={0.3} />
            </mesh>
          </>
        );
      
      case "golden":
        return (
          <>
            <mesh position={[0, -0.15, 0]}>
              <cylinderGeometry args={[0.065, 0.065, 0.3, 12]} />
              <meshStandardMaterial 
                color={handleColor} 
                metalness={0.9} 
                roughness={0.2}
                emissive={handleColor}
                emissiveIntensity={0.1}
              />
            </mesh>
            <mesh position={[0, -0.32, 0]}>
              <sphereGeometry args={[0.075, 12, 12]} />
              <meshStandardMaterial 
                color={handleColor} 
                metalness={0.9} 
                roughness={0.2}
                emissive={handleColor}
                emissiveIntensity={0.1}
              />
            </mesh>
          </>
        );
      
      default:
        return (
          <>
            <mesh position={[0, -0.15, 0]}>
              <boxGeometry args={[0.12, 0.3, 0.04]} />
              <meshStandardMaterial color={handleColor} roughness={0.6} />
            </mesh>
          </>
        );
    }
  };
  
  return (
    <group>
      {getBladeShape()}
      {getHandleShape()}
      {/* Guard between blade and handle */}
      <mesh position={[0, 0.02, 0]}>
        <boxGeometry args={[0.15, 0.04, 0.05]} />
        <meshStandardMaterial color="#808080" metalness={0.8} roughness={0.3} />
      </mesh>
    </group>
  );
}
