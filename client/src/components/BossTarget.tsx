import { useMemo } from "react";
import { useKnifeHit } from "@/lib/stores/useKnifeHit";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

export function BossTarget() {
  const currentStage = useKnifeHit((state) => state.currentStage);
  const bossNumber = Math.floor(currentStage / 5);
  
  // Load textures
  const lemonTexture = useTexture("/textures/lemon.jpg");
  const tomatoTexture = useTexture("/textures/tomato.jpg");
  const orangeTexture = useTexture("/textures/orange.jpg");
  
  // Configure textures
  [lemonTexture, tomatoTexture, orangeTexture].forEach(texture => {
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(1, 1);
  });
  
  // Pre-calculate random values for sprinkles/textures - use bossNumber not currentStage
  const randomElements = useMemo(() => {
    return Array.from({ length: 30 }, () => ({
      angle: Math.random() * Math.PI * 2,
      radius: 0.5 + Math.random() * 1.3,
      size: 0.08,
      color: ["#FF0000", "#00FF00", "#0000FF", "#FFFF00", "#FF00FF"][Math.floor(Math.random() * 5)]
    }));
  }, [bossNumber]);
  
  // Different boss targets based on stage
  const getBossType = () => {
    const bosses = [
      { 
        type: "cheese", 
        color1: "#FFD700", 
        color2: "#FFA500",
        name: "Cheese Wheel"
      },
      { 
        type: "tomato", 
        color1: "#FF6347", 
        color2: "#DC143C",
        name: "Tomato"
      },
      { 
        type: "donut", 
        color1: "#FF69B4", 
        color2: "#FFB6C1",
        name: "Donut"
      },
      { 
        type: "watermelon", 
        color1: "#3FFF00", 
        color2: "#228B22",
        name: "Watermelon"
      },
      { 
        type: "pineapple", 
        color1: "#FFD700", 
        color2: "#DAA520",
        name: "Pineapple"
      },
      { 
        type: "orange", 
        color1: "#FFA500", 
        color2: "#FF8C00",
        name: "Orange"
      }
    ];
    return bosses[bossNumber % bosses.length];
  };
  
  const boss = getBossType();
  
  // Render different boss shapes
  return (
    <group rotation={[Math.PI / 2, 0, 0]}>
      {boss.type === "cheese" && (
        <>
          {/* Cheese wheel with holes */}
          <mesh>
            <cylinderGeometry args={[2, 2, 0.5, 32]} />
            <meshStandardMaterial map={lemonTexture} metalness={0.2} roughness={0.7} />
          </mesh>
          {/* Cheese holes */}
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const angle = (i * Math.PI * 2) / 6;
            const radius = 0.8 + (i % 2) * 0.4;
            return (
              <mesh key={i} position={[Math.cos(angle) * radius, Math.sin(angle) * radius, 0.26]}>
                <cylinderGeometry args={[0.15 + (i % 2) * 0.1, 0.15 + (i % 2) * 0.1, 0.05, 16]} />
                <meshStandardMaterial color={boss.color2} />
              </mesh>
            );
          })}
        </>
      )}
      
      {boss.type === "tomato" && (
        <>
          {/* Tomato body */}
          <mesh>
            <cylinderGeometry args={[2, 2, 0.4, 32]} />
            <meshStandardMaterial map={tomatoTexture} metalness={0.4} roughness={0.5} />
          </mesh>
          {/* Tomato stem pattern */}
          <mesh position={[0, 0, 0.21]}>
            <cylinderGeometry args={[0.3, 0.3, 0.02, 5]} />
            <meshStandardMaterial color="#228B22" />
          </mesh>
          {/* Shine spots */}
          {[0, 1, 2].map((i) => {
            const angle = (i * Math.PI * 2) / 3 + Math.PI / 6;
            return (
              <mesh key={i} position={[Math.cos(angle) * 1.2, Math.sin(angle) * 1.2, 0.21]}>
                <cylinderGeometry args={[0.2, 0.2, 0.02, 16]} />
                <meshStandardMaterial color="#FFFFFF" opacity={0.5} transparent />
              </mesh>
            );
          })}
        </>
      )}
      
      {boss.type === "donut" && (
        <>
          {/* Donut base */}
          <mesh>
            <cylinderGeometry args={[2, 2, 0.5, 32]} />
            <meshStandardMaterial color={boss.color1} metalness={0.1} roughness={0.8} />
          </mesh>
          {/* Donut hole */}
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.8, 0.8, 0.52, 32]} />
            <meshStandardMaterial color="#021C32" />
          </mesh>
          {/* Sprinkles */}
          {randomElements.slice(0, 20).map((elem, i) => (
            <mesh 
              key={i} 
              position={[Math.cos(elem.angle) * (1.2 + elem.radius * 0.3), Math.sin(elem.angle) * (1.2 + elem.radius * 0.3), 0.26]}
              rotation={[0, 0, elem.angle]}
            >
              <boxGeometry args={[0.15, 0.05, 0.02]} />
              <meshStandardMaterial color={elem.color} />
            </mesh>
          ))}
        </>
      )}
      
      {boss.type === "watermelon" && (
        <>
          {/* Watermelon body */}
          <mesh>
            <cylinderGeometry args={[2, 2, 0.4, 32]} />
            <meshStandardMaterial color={boss.color1} metalness={0.3} roughness={0.6} />
          </mesh>
          {/* Watermelon stripes */}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const angle = (i * Math.PI * 2) / 8;
            return (
              <mesh 
                key={i} 
                position={[Math.cos(angle) * 1.5, Math.sin(angle) * 1.5, 0.21]}
                rotation={[0, 0, angle + Math.PI / 2]}
              >
                <boxGeometry args={[0.15, 1.2, 0.02]} />
                <meshStandardMaterial color={boss.color2} />
              </mesh>
            );
          })}
        </>
      )}
      
      {boss.type === "pineapple" && (
        <>
          {/* Pineapple body */}
          <mesh>
            <cylinderGeometry args={[2, 2, 0.4, 8]} />
            <meshStandardMaterial color={boss.color1} metalness={0.2} roughness={0.8} />
          </mesh>
          {/* Pineapple pattern - diamond grid */}
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * Math.PI * 2) / 12;
            const radius = 1.4;
            return (
              <mesh key={i} position={[Math.cos(angle) * radius, Math.sin(angle) * radius, 0.21]}>
                <boxGeometry args={[0.3, 0.3, 0.02]} />
                <meshStandardMaterial color={boss.color2} />
              </mesh>
            );
          })}
          {/* Crown */}
          <mesh position={[0, 0, 0.21]}>
            <cylinderGeometry args={[0.4, 0.4, 0.02, 6]} />
            <meshStandardMaterial color="#228B22" />
          </mesh>
        </>
      )}
      
      {boss.type === "orange" && (
        <>
          {/* Orange body */}
          <mesh>
            <cylinderGeometry args={[2, 2, 0.4, 32]} />
            <meshStandardMaterial map={orangeTexture} metalness={0.3} roughness={0.7} />
          </mesh>
          {/* Orange texture - bumpy surface */}
          {randomElements.map((elem, i) => (
            <mesh key={i} position={[Math.cos(elem.angle) * elem.radius, Math.sin(elem.angle) * elem.radius, 0.21]}>
              <sphereGeometry args={[elem.size, 8, 8]} />
              <meshStandardMaterial color={boss.color2} />
            </mesh>
          ))}
        </>
      )}
      
      {/* Glow effect for all bosses */}
      <mesh>
        <cylinderGeometry args={[2.2, 2.2, 0.02, 32]} />
        <meshStandardMaterial 
          color={boss.color1}
          opacity={0.3}
          transparent
          emissive={boss.color1}
          emissiveIntensity={0.5}
        />
      </mesh>
    </group>
  );
}
