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
      background: 'linear-gradient(180deg, #1a1a2e 0%, #16213e 30%, #0f3460 70%, #533483 100%)',
      backgroundImage: 'radial-gradient(circle at 20% 30%, rgba(255,255,255,0.05) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(83,52,131,0.2) 0%, transparent 50%)'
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
              alpha: true,
              premultipliedAlpha: false
            }}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              pointerEvents: 'auto'
            }}
          >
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
