import { useKnifeHit } from "@/lib/stores/useKnifeHit";
import { useKnives } from "@/lib/stores/useKnives";
import { Canvas } from "@react-three/fiber";
import { Knife3D } from "./Knife3D";

export function GameUI() {
  const { currentStage, knivesRemaining, knivesPerStage, score, totalApples, isBossStage, stuckKnives } = useKnifeHit();
  const currentKnife = useKnives((state) => state.getCurrentKnife());
  
  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      pointerEvents: 'none',
      color: 'white',
      fontFamily: 'Inter, sans-serif'
    }}>
      {/* Top Left - Score */}
      <div style={{
        position: 'absolute',
        top: '25px',
        left: '25px',
        fontSize: '42px',
        fontWeight: '900',
        color: '#FFD700',
        textShadow: '0 2px 8px rgba(0,0,0,0.5), 0 0 20px rgba(255,215,0,0.3)',
        letterSpacing: '1px'
      }}>
        {score}
      </div>
      
      {/* Top Center - Knives remaining (dots) and Stage */}
      <div style={{
        position: 'absolute',
        top: '25px',
        left: '50%',
        transform: 'translateX(-50%)',
        textAlign: 'center'
      }}>
        {/* Dots for remaining knives */}
        <div style={{
          display: 'flex',
          gap: '10px',
          justifyContent: 'center',
          marginBottom: '12px',
          alignItems: 'center'
        }}>
          {Array.from({ length: knivesPerStage }).map((_, i) => (
            <div
              key={i}
              style={{
                width: '14px',
                height: '14px',
                borderRadius: '50%',
                background: i < knivesRemaining 
                  ? 'white' 
                  : 'rgba(255,255,255,0.25)',
                boxShadow: i < knivesRemaining 
                  ? '0 0 12px rgba(255,255,255,0.8), 0 2px 4px rgba(0,0,0,0.3)' 
                  : 'inset 0 2px 4px rgba(0,0,0,0.3)',
                border: i < knivesRemaining ? '2px solid rgba(255,255,255,0.5)' : 'none',
                transition: 'all 0.3s ease'
              }}
            />
          ))}
          {/* X symbol after dots */}
          <div style={{
            fontSize: '20px',
            fontWeight: 'bold',
            opacity: 0.6,
            marginLeft: '6px',
            textShadow: '0 1px 3px rgba(0,0,0,0.5)'
          }}>
            ✕
          </div>
        </div>
        
        {/* Stage label */}
        <div style={{
          fontSize: '28px',
          fontWeight: '900',
          color: isBossStage ? '#FFD700' : '#7FFF00',
          letterSpacing: '2px',
          textShadow: '0 2px 8px rgba(0,0,0,0.5), 0 0 20px rgba(127,255,0,0.3)'
        }}>
          STAGE {currentStage}
        </div>
      </div>
      
      {/* Top Right - Apples */}
      <div style={{
        position: 'absolute',
        top: '25px',
        right: '25px',
        fontSize: '32px',
        fontWeight: '900',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        color: '#FFD700',
        textShadow: '0 2px 8px rgba(0,0,0,0.5), 0 0 20px rgba(255,215,0,0.3)'
      }}>
        <span>{totalApples}</span>
        <span style={{ 
          fontSize: '38px',
          filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.4))'
        }}>🍎</span>
      </div>
      
      {/* Bottom Left - Remaining knives counter (3D mini knife icons) */}
      <div style={{
        position: 'absolute',
        bottom: '30px',
        left: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '-5px',
        pointerEvents: 'none'
      }}>
        {Array.from({ length: knivesPerStage }).map((_, i) => {
          const isThrown = i < (knivesPerStage - knivesRemaining);
          return (
            <div
              key={i}
              style={{
                width: '90px',
                height: '45px',
                opacity: isThrown ? 0.25 : 1,
                filter: isThrown ? 'grayscale(100%) brightness(0.5)' : 'drop-shadow(0 3px 6px rgba(0,0,0,0.5))',
                transition: 'all 0.3s ease',
                marginBottom: '-10px'
              }}
            >
              <Canvas
                camera={{ position: [0, 0, 3], fov: 50 }}
                style={{ width: '100%', height: '100%' }}
              >
                <ambientLight intensity={0.8} />
                <directionalLight position={[2, 2, 2]} intensity={1} />
                <group scale={1.2}>
                  <Knife3D
                    bladeColor={currentKnife.bladeColor}
                    handleColor={currentKnife.handleColor}
                    knifeId={currentKnife.id}
                  />
                </group>
              </Canvas>
            </div>
          );
        })}
      </div>
    </div>
  );
}
