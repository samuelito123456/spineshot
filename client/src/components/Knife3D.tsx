import * as THREE from "three";
import { useGLTF } from "@react-three/drei";
import { useMemo } from "react";

interface Knife3DProps {
  bladeColor: string;
  handleColor: string;
  knifeId: string;
  opacity?: number;
}

export function Knife3D({ bladeColor, handleColor, knifeId, opacity = 1 }: Knife3DProps) {
  const { scene } = useGLTF("/models/knife.glb");
  
  // Clone the scene to allow multiple instances with different materials
  const clonedScene = useMemo(() => {
    const cloned = scene.clone(true);
    
    // Apply colors and opacity to all meshes in the model
    cloned.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        
        // Create new material based on the original
        if (mesh.material) {
          const originalMaterial = mesh.material as THREE.MeshStandardMaterial;
          
          // Determine if this is blade or handle based on original color
          let colorLuminance = 0.5;
          if (originalMaterial.color) {
            const hsl = { h: 0, s: 0, l: 0 };
            originalMaterial.color.getHSL(hsl);
            colorLuminance = hsl.l;
          }
          
          const isBlade = colorLuminance > 0.5 || mesh.name.toLowerCase().includes('blade');
          
          // Create appropriate material
          mesh.material = new THREE.MeshStandardMaterial({
            color: isBlade ? bladeColor : handleColor,
            metalness: isBlade ? 0.95 : 0.2,
            roughness: isBlade ? 0.1 : 0.6,
            transparent: opacity < 1,
            opacity: opacity,
          });
        }
      }
    });
    
    return cloned;
  }, [scene, bladeColor, handleColor, opacity]);
  
  return (
    <group scale={[0.8, 0.8, 0.8]}>
      <primitive object={clonedScene} />
    </group>
  );
}

// Preload the model
useGLTF.preload("/models/knife.glb");
