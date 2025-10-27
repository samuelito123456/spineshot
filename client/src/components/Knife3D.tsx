import * as THREE from "three";
import { useRef } from "react";

interface Knife3DProps {
  bladeColor: string;
  handleColor: string;
  knifeId: string;
}

export function Knife3D({ bladeColor, handleColor, knifeId }: Knife3DProps) {
  // Enhanced blade with better graphics
  const getBladeShape = () => {
    return (
      <group>
        {/* Main blade body with metallic effect */}
        <mesh position={[0, 0.4, 0]} castShadow>
          <boxGeometry args={[0.08, 0.8, 0.03]} />
          <meshStandardMaterial 
            color={bladeColor}
            metalness={0.95}
            roughness={0.1}
            envMapIntensity={1.5}
          />
        </mesh>
        
        {/* Blade shine/highlight strip */}
        <mesh position={[0.02, 0.4, 0.016]}>
          <boxGeometry args={[0.02, 0.75, 0.001]} />
          <meshBasicMaterial 
            color="#ffffff"
            transparent
            opacity={0.6}
          />
        </mesh>
        
        {/* Blade edge (darker) */}
        <mesh position={[-0.04, 0.4, 0]}>
          <boxGeometry args={[0.005, 0.8, 0.032]} />
          <meshStandardMaterial 
            color="#888888"
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>
        
        {/* Blade tip */}
        <mesh position={[0, 0.85, 0]} castShadow>
          <coneGeometry args={[0.04, 0.15, 8]} />
          <meshStandardMaterial 
            color={bladeColor}
            metalness={0.95}
            roughness={0.1}
            envMapIntensity={1.5}
          />
        </mesh>
        
        {/* Tip shine */}
        <mesh position={[0.015, 0.88, 0.016]}>
          <coneGeometry args={[0.015, 0.1, 4]} />
          <meshBasicMaterial 
            color="#ffffff"
            transparent
            opacity={0.5}
          />
        </mesh>
      </group>
    );
  };
  
  // Enhanced handle with better details
  const getHandleShape = () => {
    return (
      <group>
        {/* Main handle body with gradient effect */}
        <mesh position={[0, -0.15, 0]} castShadow>
          <cylinderGeometry args={[0.065, 0.065, 0.35, 16]} />
          <meshStandardMaterial 
            color={handleColor}
            roughness={0.5}
            metalness={0.1}
          />
        </mesh>
        
        {/* Handle grip grooves */}
        {[0, 1, 2].map((i) => (
          <mesh key={i} position={[0, -0.25 + i * 0.12, 0]}>
            <torusGeometry args={[0.068, 0.008, 8, 16]} />
            <meshStandardMaterial 
              color="#000000"
              roughness={0.8}
            />
          </mesh>
        ))}
        
        {/* Handle highlight */}
        <mesh position={[0.04, -0.15, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.3, 8]} />
          <meshBasicMaterial 
            color="#ffffff"
            transparent
            opacity={0.2}
          />
        </mesh>
        
        {/* Pommel (bottom cap) */}
        <mesh position={[0, -0.35, 0]} castShadow>
          <sphereGeometry args={[0.075, 12, 12]} />
          <meshStandardMaterial 
            color={handleColor}
            roughness={0.4}
            metalness={0.2}
          />
        </mesh>
        
        {/* Pommel highlight */}
        <mesh position={[0.03, -0.33, 0.03]}>
          <sphereGeometry args={[0.025, 8, 8]} />
          <meshBasicMaterial 
            color="#ffffff"
            transparent
            opacity={0.3}
          />
        </mesh>
      </group>
    );
  };
  
  return (
    <group>
      {/* Guard between blade and handle */}
      <mesh position={[0, 0.02, 0]} castShadow>
        <boxGeometry args={[0.16, 0.05, 0.06]} />
        <meshStandardMaterial 
          color="#707070"
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>
      
      {/* Guard shine */}
      <mesh position={[0, 0.02, 0.031]}>
        <boxGeometry args={[0.14, 0.03, 0.001]} />
        <meshBasicMaterial 
          color="#ffffff"
          transparent
          opacity={0.4}
        />
      </mesh>
      
      {getBladeShape()}
      {getHandleShape()}
      
      {/* Shadow underneath for depth */}
      <mesh position={[0, -0.4, -0.05]} rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.15, 16]} />
        <meshBasicMaterial 
          color="#000000"
          transparent
          opacity={0.2}
        />
      </mesh>
    </group>
  );
}
