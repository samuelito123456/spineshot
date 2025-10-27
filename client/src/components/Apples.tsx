import { Apple } from "@/lib/stores/useKnifeHit";

interface ApplesProps {
  apples: Apple[];
}

export function Apples({ apples }: ApplesProps) {
  return (
    <>
      {apples.map((apple) => {
        if (apple.hit) return null;
        
        // Position apples on the target surface (near the edge)
        const radius = 1.95;
        const x = Math.cos(apple.angle) * radius;
        const y = Math.sin(apple.angle) * radius;
        
        return (
          <group key={apple.id} position={[x, y, 0.25]}>
            {/* Apple body */}
            <mesh>
              <sphereGeometry args={[0.2, 16, 16]} />
              <meshStandardMaterial color="#FF0000" />
            </mesh>
            
            {/* Apple stem */}
            <mesh position={[0, 0.18, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.02, 0.02, 0.08]} />
              <meshStandardMaterial color="#654321" />
            </mesh>
            
            {/* Apple leaf */}
            <mesh position={[0.08, 0.2, 0]} rotation={[0, 0, 0.5]}>
              <boxGeometry args={[0.15, 0.06, 0.01]} />
              <meshStandardMaterial color="#228B22" />
            </mesh>
          </group>
        );
      })}
    </>
  );
}
