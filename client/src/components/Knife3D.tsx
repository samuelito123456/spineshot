import * as THREE from "three";
import { useEffect, useState, useMemo } from "react";

interface Knife3DProps {
  bladeColor: string;
  handleColor: string;
  knifeId: string;
  opacity?: number;
}

export function Knife3D({ bladeColor, handleColor, knifeId, opacity = 1 }: Knife3DProps) {
  const [texture, setTexture] = useState<THREE.CanvasTexture | null>(null);
  
  useEffect(() => {
    // Create canvas matching SVG dimensions
    const canvas = document.createElement('canvas');
    canvas.width = 140;  // 2x for better quality
    canvas.height = 220; // 2x for better quality
    const ctx = canvas.getContext('2d')!;
    ctx.scale(2, 2); // Scale for retina
    
    // Clear canvas
    ctx.clearRect(0, 0, 70, 110);
    
    // Blade gradient
    const bladeGrad = ctx.createLinearGradient(28, 0, 42, 0);
    bladeGrad.addColorStop(0, bladeColor + 'b3'); // 0.7 opacity
    bladeGrad.addColorStop(0.5, bladeColor);
    bladeGrad.addColorStop(1, bladeColor + 'b3');
    
    // Draw blade
    ctx.fillStyle = bladeGrad;
    ctx.beginPath();
    ctx.roundRect(28, 8, 14, 55, 2);
    ctx.fill();
    
    // Blade tip (triangle)
    ctx.fillStyle = bladeColor;
    ctx.beginPath();
    ctx.moveTo(35, 0);
    ctx.lineTo(28, 8);
    ctx.lineTo(42, 8);
    ctx.closePath();
    ctx.fill();
    
    // Blade shine (ellipse)
    const shineGrad = ctx.createRadialGradient(33, 32, 0, 33, 32, 22);
    shineGrad.addColorStop(0, 'rgba(255,255,255,0.48)'); // 0.8 * 0.6
    shineGrad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = shineGrad;
    ctx.beginPath();
    ctx.ellipse(33, 32, 4, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Sharp edge highlight
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.beginPath();
    ctx.roundRect(40, 10, 1.5, 50, 0.5);
    ctx.fill();
    
    // Guard - dark part
    ctx.fillStyle = '#707070';
    ctx.beginPath();
    ctx.roundRect(23, 63, 24, 4, 2);
    ctx.fill();
    
    // Guard - light part
    ctx.fillStyle = '#909090';
    ctx.beginPath();
    ctx.roundRect(23, 64, 24, 1.5, 1);
    ctx.fill();
    
    // Handle
    ctx.fillStyle = handleColor;
    ctx.beginPath();
    ctx.roundRect(27, 67, 16, 35, 3);
    ctx.fill();
    
    // Handle details (lines)
    ctx.strokeStyle = 'rgba(0,0,0,0.4)';
    ctx.lineWidth = 1.5;
    [75, 83, 91].forEach(y => {
      ctx.beginPath();
      ctx.moveTo(27, y);
      ctx.lineTo(43, y);
      ctx.stroke();
    });
    
    // Handle highlight
    ctx.fillStyle = 'rgba(255,255,255,0.15)';
    ctx.beginPath();
    ctx.roundRect(39, 69, 3, 31, 1.5);
    ctx.fill();
    
    // Pommel - main
    ctx.fillStyle = handleColor;
    ctx.beginPath();
    ctx.ellipse(35, 102, 9, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Pommel - highlight
    ctx.fillStyle = 'rgba(255,255,255,0.1)';
    ctx.beginPath();
    ctx.ellipse(35, 101, 7, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Create texture
    const newTexture = new THREE.CanvasTexture(canvas);
    newTexture.needsUpdate = true;
    setTexture(newTexture);
    
    return () => {
      newTexture.dispose();
    };
  }, [bladeColor, handleColor]);
  
  // Don't render until texture is ready
  if (!texture) {
    return null;
  }
  
  return (
    <mesh>
      <planeGeometry args={[0.7, 1.1]} />
      <meshBasicMaterial 
        map={texture} 
        transparent 
        opacity={opacity}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}
