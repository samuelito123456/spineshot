import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { GameScene } from "./GameScene";
import { GameUI } from "./GameUI";
import { MenuScreen } from "./MenuScreen";
import { GameOverScreen } from "./GameOverScreen";
import { LevelCompleteScreen } from "./LevelCompleteScreen";
import { useKnifeHit } from "@/lib/stores/useKnifeHit";

export function KnifeHitGame() {
  const phase = useKnifeHit((state) => state.phase);

  return (
    <div style={{ 
      width: '100vw', 
      height: '100vh', 
      position: 'relative', 
      overflow: 'hidden',
      background: '#021C32'
    }}>
      {phase === "menu" && <MenuScreen />}
      
      {(phase === "playing" || phase === "level_complete") && (
        <>
          <Canvas
            camera={{
              position: [0, 0, 10],
              fov: 50,
              near: 0.1,
              far: 1000
            }}
            gl={{
              antialias: true,
              alpha: false
            }}
          >
            <color attach="background" args={["#021C32"]} />
            
            <Suspense fallback={null}>
              <GameScene />
            </Suspense>
          </Canvas>
          
          <GameUI />
        </>
      )}
      
      {phase === "level_complete" && <LevelCompleteScreen />}
      {phase === "game_over" && <GameOverScreen />}
    </div>
  );
}
