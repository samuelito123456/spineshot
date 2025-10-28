import { Apple, useKnifeHit } from "@/lib/stores/useKnifeHit";
import { useFrame } from "@react-three/fiber";
import { useState, useRef } from "react";
import * as THREE from "three";

interface ApplesProps {
  apples: Apple[];
}

function AppleComponent({ apple }: { apple: Apple }) {
  const [exploding, setExploding] = useState(false);
  const [explosionProgress, setExplosionProgress] = useState(0);
  const groupRef = useRef<THREE.Group>(null);
  const phase = useKnifeHit((state) => state.phase);
  
  // Position apples on the target surface (at the edge)
  const radius = 2.1;
  const x = Math.cos(apple.angle) * radius;
  const y = Math.sin(apple.angle) * radius;
  
  // Start explosion when apple is hit OR when level completes
  if ((apple.hit || phase === "level_complete") && !exploding) {
    setExploding(true);
  }
  
  // Animate explosion
  useFrame((state, delta) => {
    if (exploding && explosionProgress < 1) {
      setExplosionProgress(prev => Math.min(prev + delta * 4, 1));
    }
  });
  
  // Don't render if fully exploded
  if (exploding && explosionProgress >= 1) {
    return null;
  }
  
  // Normal apple rendering
  if (!exploding) {
    return (
      <group position={[x, y, 0.25]}>
        {/* Apple body - shiny red with gradient */}
        <mesh>
          <sphereGeometry args={[0.22, 24, 24]} />
          <meshStandardMaterial 
            color="#DC143C"
            roughness={0.3}
            metalness={0.1}
          />
        </mesh>
        
        {/* Apple highlight - glossy spot */}
        <mesh position={[-0.08, 0.08, 0.15]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshBasicMaterial 
            color="#FFB6C1"
            transparent
            opacity={0.6}
          />
        </mesh>
        
        {/* Apple stem - brown */}
        <mesh position={[0, 0.2, 0]} rotation={[Math.PI / 2, 0, 0.2]}>
          <cylinderGeometry args={[0.015, 0.025, 0.1]} />
          <meshStandardMaterial color="#654321" roughness={0.8} />
        </mesh>
        
        {/* Apple leaf - green with curve */}
        <mesh position={[0.09, 0.22, 0]} rotation={[0.3, 0, 0.6]}>
          <boxGeometry args={[0.16, 0.08, 0.01]} />
          <meshStandardMaterial color="#228B22" roughness={0.5} />
        </mesh>
        
        {/* Leaf vein detail */}
        <mesh position={[0.09, 0.22, 0.01]} rotation={[0.3, 0, 0.6]}>
          <boxGeometry args={[0.01, 0.08, 0.001]} />
          <meshStandardMaterial color="#1a6b1a" />
        </mesh>
      </group>
    );
  }
  
  // Exploding animation - apple splits into pieces
  return (
    <group ref={groupRef} position={[x, y, 0.25]}>
      {/* Split apple into 6 pieces flying outward */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const angle = (i * Math.PI * 2) / 6;
        const distance = explosionProgress * 2;
        const pieceX = Math.cos(angle) * distance;
        const pieceY = Math.sin(angle) * distance;
        const pieceZ = explosionProgress * 1.5;
        const rotation = explosionProgress * Math.PI * 3;
        const scale = 1 - explosionProgress * 0.5;
        const opacity = 1 - explosionProgress;
        
        return (
          <group
            key={i}
            position={[pieceX, pieceY, pieceZ]}
            rotation={[rotation, rotation * 0.7, rotation * 0.5]}
            scale={[scale, scale, scale]}
          >
            {/* Apple piece */}
            <mesh>
              <sphereGeometry args={[0.12, 12, 12]} />
              <meshStandardMaterial 
                color="#DC143C"
                transparent
                opacity={opacity}
                roughness={0.3}
              />
            </mesh>
          </group>
        );
      })}
      
      {/* Stem flying up */}
      <group
        position={[0, explosionProgress * 2, explosionProgress * 2]}
        rotation={[explosionProgress * Math.PI * 2, 0, explosionProgress * Math.PI]}
        scale={[1 - explosionProgress * 0.3, 1 - explosionProgress * 0.3, 1 - explosionProgress * 0.3]}
      >
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.015, 0.025, 0.1]} />
          <meshStandardMaterial 
            color="#654321"
            transparent
            opacity={1 - explosionProgress}
          />
        </mesh>
      </group>
      
      {/* Leaf flying away */}
      <group
        position={[explosionProgress * 1.5, explosionProgress * 1.8, explosionProgress * 1.5]}
        rotation={[explosionProgress * Math.PI * 3, 0, explosionProgress * Math.PI * 2]}
        scale={[1 - explosionProgress * 0.2, 1 - explosionProgress * 0.2, 1 - explosionProgress * 0.2]}
      >
        <mesh>
          <boxGeometry args={[0.16, 0.08, 0.01]} />
          <meshStandardMaterial 
            color="#228B22"
            transparent
            opacity={1 - explosionProgress}
          />
        </mesh>
      </group>
    </group>
  );
}

export function Apples({ apples }: ApplesProps) {
  return (
    <>
      {apples.map((apple) => (
        <AppleComponent key={apple.id} apple={apple} />
      ))}
    </>
  );
}
