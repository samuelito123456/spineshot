import { useKnifeHit } from "@/lib/stores/useKnifeHit";
import { BossTarget } from "./BossTarget";
import { useTexture } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef, useState, useEffect, useMemo } from "react";
import * as THREE from "three";

export function RotatingTarget() {
  const isBossStage = useKnifeHit((state) => state.isBossStage);
  const phase = useKnifeHit((state) => state.phase);
  const woodTexture = useTexture("/textures/wood_target.jpg");
  const [exploding, setExploding] = useState(false);
  const [explosionProgress, setExplosionProgress] = useState(0);
  
  // Configure wood texture for better appearance
  woodTexture.wrapS = woodTexture.wrapT = THREE.RepeatWrapping;
  woodTexture.repeat.set(3, 3);
  
  // Trigger explosion when level completes
  useEffect(() => {
    if (phase === "level_complete") {
      setExploding(true);
      setExplosionProgress(0);
    } else {
      setExploding(false);
      setExplosionProgress(0);
    }
  }, [phase]);
  
  // Animate explosion
  useFrame((state, delta) => {
    if (exploding && explosionProgress < 1) {
      setExplosionProgress(prev => Math.min(prev + delta * 2, 1));
    }
  });
  
  // Pre-calculate random directions for segments
  const segmentData = useMemo(() => {
    return Array.from({ length: 8 }, (_, i) => ({
      angle: (i * Math.PI * 2) / 8,
      randomOffset: Math.random() * 0.5 - 0.25,
      randomSpin: (Math.random() - 0.5) * 10
    }));
  }, []);
  
  // Show boss target for boss stages
  if (isBossStage) {
    return <BossTarget />;
  }
  
  // If exploding, render segments flying apart
  if (exploding) {
    return (
      <group>
        {segmentData.map((segment, i) => {
          const moveDistance = explosionProgress * 8;
          const x = Math.cos(segment.angle + segment.randomOffset) * moveDistance;
          const y = Math.sin(segment.angle + segment.randomOffset) * moveDistance;
          const z = explosionProgress * 3 - 1.5;
          const rotation = explosionProgress * segment.randomSpin;
          const opacity = 1 - explosionProgress;
          
          return (
            <group 
              key={i} 
              position={[x, y, z]}
              rotation={[rotation, rotation * 0.5, rotation * 0.3]}
            >
              {/* Segment piece */}
              <mesh rotation={[Math.PI / 2, 0, segment.angle]}>
                <cylinderGeometry args={[2.1, 2.1, 0.3, 8, 1, false, segment.angle - Math.PI / 8, Math.PI / 4]} />
                <meshStandardMaterial 
                  map={woodTexture}
                  roughness={0.8}
                  metalness={0.1}
                  transparent
                  opacity={opacity}
                />
              </mesh>
            </group>
          );
        })}
      </group>
    );
  }
  
  // Normal target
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
