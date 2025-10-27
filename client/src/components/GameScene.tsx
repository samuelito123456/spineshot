import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { RotatingTarget } from "./RotatingTarget";
import { FlyingKnife } from "./FlyingKnife";
import { BouncingKnife } from "./BouncingKnife";
import { WaitingKnife } from "./WaitingKnife";
import { StuckKnives } from "./StuckKnives";
import { Apples } from "./Apples";
import { ParticleEffect } from "./ParticleEffect";
import { useKnifeHit } from "@/lib/stores/useKnifeHit";
import { useAudio } from "@/lib/stores/useAudio";
import * as THREE from "three";

interface Particle {
  id: string;
  position: [number, number, number];
  color: string;
}

export function GameScene() {
  const targetRef = useRef<THREE.Group>(null);
  const [currentRotation, setCurrentRotation] = useState(0);
  const [flyingKnife, setFlyingKnife] = useState<{ startTime: number; targetAngle: number } | null>(null);
  const [bouncingKnife, setBouncingKnife] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [waitingKnifeKey, setWaitingKnifeKey] = useState(0);
  
  const { phase, stuckKnives, apples, throwKnife, gameOver, hitApple, updateRotation } = useKnifeHit();
  const { playHit, playSuccess, playError } = useAudio();

  // Update rotation
  useFrame((state, delta) => {
    if (phase === "playing") {
      const rotationDelta = updateRotation(delta);
      setCurrentRotation((prev) => prev + rotationDelta);
      
      if (targetRef.current) {
        targetRef.current.rotation.z = currentRotation;
      }
    }
  });

  // Handle click to throw knife
  const handleClick = () => {
    if (phase !== "playing" || flyingKnife !== null) return;
    
    console.log("Knife throw initiated! Target rotation:", (currentRotation * 180 / Math.PI).toFixed(1), "degrees");
    
    // Play throw sound
    playHit();
    
    setFlyingKnife({
      startTime: Date.now(),
      targetAngle: 0
    });
    
    // Spawn new waiting knife
    setWaitingKnifeKey(prev => prev + 1);
  };

  // Handle knife landing - knife lands at bottom of screen pointing up
  const handleKnifeLanded = () => {
    // Bottom position in target's local space is at angle 270 degrees (-90 degrees or -PI/2)
    // Account for current rotation to find where the knife will stick
    const bottomAngle = -Math.PI / 2;
    const knifeAngleOnTarget = bottomAngle - currentRotation;
    
    console.log("Knife landing - Target rotation:", (currentRotation * 180 / Math.PI).toFixed(1), "degrees, Knife will stick at:", (knifeAngleOnTarget * 180 / Math.PI).toFixed(1), "degrees");
    
    // Check collision with existing knives (minimum degrees apart)
    const minAngleDifference = 0.15;
    
    for (const knife of stuckKnives) {
      let diff = Math.abs(knifeAngleOnTarget - knife.angle);
      // Handle wraparound
      if (diff > Math.PI) {
        diff = Math.PI * 2 - diff;
      }
      
      if (diff < minAngleDifference) {
        console.log("COLLISION! Knife too close to existing knife! Diff:", (diff * 180 / Math.PI).toFixed(1), "degrees");
        setFlyingKnife(null);
        setBouncingKnife(true);
        
        // Play error sound
        playError();
        
        // Delay game over to show bounce animation
        setTimeout(() => {
          gameOver();
        }, 300);
        return;
      }
    }
    
    // Check if hit an apple
    for (const apple of apples) {
      if (!apple.hit) {
        let diff = Math.abs(knifeAngleOnTarget - apple.angle);
        if (diff > Math.PI) {
          diff = Math.PI * 2 - diff;
        }
        
        if (diff < 0.3) {
          console.log("Apple hit!");
          hitApple(apple.id);
          playSuccess();
          
          // Add particle effect
          const radius = 1.6;
          const x = Math.cos(apple.angle) * radius;
          const y = Math.sin(apple.angle) * radius;
          const newParticle: Particle = {
            id: `particle-${Date.now()}-${Math.random()}`,
            position: [x, y, 0.25],
            color: "#FF0000"
          };
          setParticles(prev => [...prev, newParticle]);
        }
      }
    }
    
    // Knife successfully stuck
    throwKnife(knifeAngleOnTarget);
    setFlyingKnife(null);
  };

  return (
    <group onClick={handleClick}>
      <ambientLight intensity={0.8} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      
      <group ref={targetRef} position={[0, 0, 0]}>
        <RotatingTarget />
        <StuckKnives knives={stuckKnives} />
        <Apples apples={apples} />
      </group>
      
      {/* Waiting knife at bottom */}
      {!flyingKnife && !bouncingKnife && phase === "playing" && (
        <WaitingKnife key={waitingKnifeKey} />
      )}
      
      {/* Flying knife */}
      {flyingKnife && (
        <FlyingKnife
          onLanded={handleKnifeLanded}
        />
      )}
      
      {/* Bouncing knife on collision */}
      {bouncingKnife && (
        <BouncingKnife
          onComplete={() => setBouncingKnife(false)}
        />
      )}
      
      {particles.map((particle) => (
        <ParticleEffect
          key={particle.id}
          position={particle.position}
          color={particle.color}
          count={8}
          onComplete={() => {
            setParticles(prev => prev.filter(p => p.id !== particle.id));
          }}
        />
      ))}
    </group>
  );
}
