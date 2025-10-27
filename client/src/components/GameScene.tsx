import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { RotatingTarget } from "./RotatingTarget";
import { FlyingKnife } from "./FlyingKnife";
import { StuckKnives } from "./StuckKnives";
import { Apples } from "./Apples";
import { useKnifeHit } from "@/lib/stores/useKnifeHit";
import { useAudio } from "@/lib/stores/useAudio";
import * as THREE from "three";

export function GameScene() {
  const targetRef = useRef<THREE.Group>(null);
  const [currentRotation, setCurrentRotation] = useState(0);
  const [flyingKnife, setFlyingKnife] = useState<{ startTime: number; targetAngle: number } | null>(null);
  
  const { phase, stuckKnives, apples, throwKnife, gameOver, hitApple, updateRotation } = useKnifeHit();
  const { playHit, playSuccess } = useAudio();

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
    setFlyingKnife({
      startTime: Date.now(),
      targetAngle: 0
    });
  };

  // Handle knife landing - pass current rotation to determine landing angle
  const handleKnifeLanded = () => {
    // The knife lands at the bottom (angle = -PI/2 in world space)
    // We need to calculate where that is relative to the current target rotation
    const landingAngleInWorld = -Math.PI / 2;
    const knifeAngleOnTarget = landingAngleInWorld - currentRotation;
    
    console.log("Knife landing - Target rotation:", (currentRotation * 180 / Math.PI).toFixed(1), "degrees, Knife angle on target:", (knifeAngleOnTarget * 180 / Math.PI).toFixed(1), "degrees");
    
    // Check collision with existing knives
    const minAngleDifference = 0.35; // About 20 degrees in radians
    
    const normalizedKnifeAngle = ((knifeAngleOnTarget % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    
    for (const knife of stuckKnives) {
      const normalizedExistingKnife = ((knife.angle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      
      let diff = Math.abs(normalizedKnifeAngle - normalizedExistingKnife);
      if (diff > Math.PI) {
        diff = Math.PI * 2 - diff;
      }
      
      if (diff < minAngleDifference) {
        console.log("COLLISION! Knife hit another knife! Diff:", (diff * 180 / Math.PI).toFixed(1), "degrees");
        setFlyingKnife(null);
        gameOver();
        return;
      }
    }
    
    // Check if hit an apple
    for (const apple of apples) {
      if (!apple.hit) {
        const normalizedAppleAngle = ((apple.angle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
        
        let diff = Math.abs(normalizedKnifeAngle - normalizedAppleAngle);
        if (diff > Math.PI) {
          diff = Math.PI * 2 - diff;
        }
        
        if (diff < 0.25) {
          console.log("Apple hit!");
          hitApple(apple.id);
          playSuccess();
        }
      }
    }
    
    // Knife successfully stuck - store angle relative to target rotation
    throwKnife(knifeAngleOnTarget);
    playHit();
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
      
      {flyingKnife && (
        <FlyingKnife
          onLanded={handleKnifeLanded}
        />
      )}
    </group>
  );
}
