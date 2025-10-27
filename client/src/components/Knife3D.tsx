import * as THREE from "three";
import { useRef } from "react";

interface Knife3DProps {
  bladeColor: string;
  handleColor: string;
  knifeId: string;
  opacity?: number;
}

export function Knife3D({ bladeColor, handleColor, knifeId, opacity = 1 }: Knife3DProps) {
  // Enhanced blade with better graphics
  const getBladeShape = () => {
    return (
      <group>
        {/* Main blade body with metallic effect */}
        <mesh position={[0, 0.4, 0]} castShadow>
          <boxGeometry args={[0.12, 1.0, 0.05]} />
          <meshStandardMaterial 
            color={bladeColor}
            metalness={0.95}
            roughness={0.1}
            envMapIntensity={1.5}
            transparent={opacity < 1}
            opacity={opacity}
          />
        </mesh>
        
        {/* Blade shine/highlight strip */}
        <mesh position={[0.03, 0.4, 0.026]}>
          <boxGeometry args={[0.03, 0.95, 0.001]} />
          <meshBasicMaterial 
            color="#ffffff"
            transparent
            opacity={0.6 * opacity}
          />
        </mesh>
        
        {/* Blade edge (darker) */}
        <mesh position={[-0.06, 0.4, 0]}>
          <boxGeometry args={[0.008, 1.0, 0.052]} />
          <meshStandardMaterial 
            color="#888888"
            metalness={0.9}
            roughness={0.2}
            transparent={opacity < 1}
            opacity={opacity}
          />
        </mesh>
        
        {/* Blade tip */}
        <mesh position={[0, 0.95, 0]} castShadow>
          <coneGeometry args={[0.06, 0.2, 8]} />
          <meshStandardMaterial 
            color={bladeColor}
            metalness={0.95}
            roughness={0.1}
            envMapIntensity={1.5}
            transparent={opacity < 1}
            opacity={opacity}
          />
        </mesh>
        
        {/* Tip shine */}
        <mesh position={[0.02, 0.98, 0.026]}>
          <coneGeometry args={[0.02, 0.12, 4]} />
          <meshBasicMaterial 
            color="#ffffff"
            transparent
            opacity={0.5 * opacity}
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
        <mesh position={[0, -0.2, 0]} castShadow>
          <cylinderGeometry args={[0.08, 0.08, 0.45, 16]} />
          <meshStandardMaterial 
            color={handleColor}
            roughness={0.5}
            metalness={0.1}
            transparent={opacity < 1}
            opacity={opacity}
          />
        </mesh>
        
        {/* Handle grip grooves */}
        {[0, 1, 2].map((i) => (
          <mesh key={i} position={[0, -0.32 + i * 0.15, 0]}>
            <torusGeometry args={[0.083, 0.01, 8, 16]} />
            <meshStandardMaterial 
              color="#000000"
              roughness={0.8}
              transparent={opacity < 1}
              opacity={opacity}
            />
          </mesh>
        ))}
        
        {/* Handle highlight */}
        <mesh position={[0.05, -0.2, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 0.4, 8]} />
          <meshBasicMaterial 
            color="#ffffff"
            transparent
            opacity={0.2 * opacity}
          />
        </mesh>
        
        {/* Pommel (bottom cap) */}
        <mesh position={[0, -0.45, 0]} castShadow>
          <sphereGeometry args={[0.09, 12, 12]} />
          <meshStandardMaterial 
            color={handleColor}
            roughness={0.4}
            metalness={0.2}
            transparent={opacity < 1}
            opacity={opacity}
          />
        </mesh>
        
        {/* Pommel highlight */}
        <mesh position={[0.04, -0.42, 0.04]}>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshBasicMaterial 
            color="#ffffff"
            transparent
            opacity={0.3 * opacity}
          />
        </mesh>
      </group>
    );
  };
  
  return (
    <group>
      {/* Guard between blade and handle */}
      <mesh position={[0, 0.02, 0]} castShadow>
        <boxGeometry args={[0.2, 0.06, 0.08]} />
        <meshStandardMaterial 
          color="#707070"
          metalness={0.9}
          roughness={0.2}
          transparent={opacity < 1}
          opacity={opacity}
        />
      </mesh>
      
      {/* Guard shine */}
      <mesh position={[0, 0.02, 0.041]}>
        <boxGeometry args={[0.18, 0.04, 0.001]} />
        <meshBasicMaterial 
          color="#ffffff"
          transparent
          opacity={0.4 * opacity}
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
          opacity={0.2 * opacity}
        />
      </mesh>
    </group>
  );
}
