import { Html } from "@react-three/drei";

interface Knife3DProps {
  bladeColor: string;
  handleColor: string;
  knifeId: string;
  opacity?: number;
}

export function Knife3D({ bladeColor, handleColor, knifeId, opacity = 1 }: Knife3DProps) {
  return (
    <group>
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[0.4, 1.0]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>
      
      {/* Using HTML overlay for SVG knife */}
      <Html
        transform
        sprite
        center
        style={{
          pointerEvents: 'none',
          userSelect: 'none'
        }}
      >
        <svg width="35" height="55" viewBox="0 0 70 110" style={{ opacity }}>
          <defs>
            <linearGradient id={`blade-3d-${knifeId}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={bladeColor} stopOpacity="0.7" />
              <stop offset="50%" stopColor={bladeColor} stopOpacity="1" />
              <stop offset="100%" stopColor={bladeColor} stopOpacity="0.7" />
            </linearGradient>
            <filter id={`glow-3d-${knifeId}`}>
              <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
            <radialGradient id={`shine-3d-${knifeId}`}>
              <stop offset="0%" stopColor="white" stopOpacity="0.8" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>
          </defs>
          
          {/* Blade */}
          <rect x="28" y="8" width="14" height="55" fill={`url(#blade-3d-${knifeId})`} rx="2" filter={`url(#glow-3d-${knifeId})`} />
          <polygon points="35,0 28,8 42,8" fill={bladeColor} filter={`url(#glow-3d-${knifeId})`} />
          
          {/* Blade shine */}
          <ellipse cx="33" cy="32" rx="4" ry="22" fill={`url(#shine-3d-${knifeId})`} opacity="0.6" />
          
          {/* Sharp edge highlight */}
          <rect x="40" y="10" width="1.5" height="50" fill="rgba(255,255,255,0.5)" rx="0.5" />
          
          {/* Guard */}
          <rect x="23" y="63" width="24" height="4" fill="#707070" rx="2" />
          <rect x="23" y="64" width="24" height="1.5" fill="#909090" rx="1" />
          
          {/* Handle */}
          <rect x="27" y="67" width="16" height="35" fill={handleColor} rx="3" />
          
          {/* Handle details */}
          <line x1="27" y1="75" x2="43" y2="75" stroke="rgba(0,0,0,0.4)" strokeWidth="1.5" />
          <line x1="27" y1="83" x2="43" y2="83" stroke="rgba(0,0,0,0.4)" strokeWidth="1.5" />
          <line x1="27" y1="91" x2="43" y2="91" stroke="rgba(0,0,0,0.4)" strokeWidth="1.5" />
          
          {/* Handle highlight */}
          <rect x="39" y="69" width="3" height="31" fill="rgba(255,255,255,0.15)" rx="1.5" />
          
          {/* Pommel */}
          <ellipse cx="35" cy="102" rx="9" ry="6" fill={handleColor} />
          <ellipse cx="35" cy="101" rx="7" ry="5" fill="rgba(255,255,255,0.1)" />
        </svg>
      </Html>
    </group>
  );
}
