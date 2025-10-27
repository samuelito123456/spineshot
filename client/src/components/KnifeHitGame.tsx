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
      background: phase === 'menu' 
        ? 'linear-gradient(180deg, #1a4d4d 0%, #0d3333 50%, #0a2626 100%)' 
        : 'linear-gradient(180deg, #1a4d4d 0%, #0d3333 50%, #0a2626 100%)',
      backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 50px, rgba(0,0,0,0.1) 50px, rgba(0,0,0,0.1) 100px)'
    }}>
      {phase === "menu" && <MenuScreen />}
      
      {(phase === "playing" || phase === "level_complete") && (
        <>
          <div style={{ 
            position: 'absolute', 
            top: 0, 
            left: 0, 
            width: '100%', 
            height: '100%' 
          }}>
            <Canvas
              camera={{
                position: [0, 0, 10],
                fov: 50,
                near: 0.1,
                far: 1000
              }}
              gl={{
                antialias: true,
                alpha: true
              }}
              onCreated={({ gl }) => {
                gl.setClearColor(0x000000, 0);
              }}
              style={{ 
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'transparent',
                pointerEvents: 'auto'
              }}
            >
              <Suspense fallback={null}>
                <GameScene />
              </Suspense>
            </Canvas>
          </div>
          
          <GameUI />
        </>
      )}
      
      {phase === "level_complete" && <LevelCompleteScreen />}
      {phase === "game_over" && <GameOverScreen />}
    </div>
  );
}
