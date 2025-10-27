import { useKnifeHit } from "@/lib/stores/useKnifeHit";

export function GameUI() {
  const { currentStage, knivesRemaining, knivesPerStage, score, highScore, isBossStage } = useKnifeHit();
  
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
      {/* Top UI - Stage and Score */}
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        textAlign: 'center'
      }}>
        <div style={{
          fontSize: '24px',
          fontWeight: 'bold',
          marginBottom: '10px',
          color: isBossStage ? '#FFD700' : 'white'
        }}>
          {isBossStage ? '⭐ BOSS STAGE ⭐' : `STAGE ${currentStage}`}
        </div>
        <div style={{
          fontSize: '18px',
          opacity: 0.9,
          marginBottom: '5px'
        }}>
          Score: {score}
        </div>
        {highScore > 0 && (
          <div style={{
            fontSize: '14px',
            opacity: 0.7
          }}>
            Best: {highScore}
          </div>
        )}
      </div>
      
      {/* Bottom UI - Knife Counter */}
      <div style={{
        position: 'absolute',
        bottom: '30px',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: '8px',
        flexDirection: 'column',
        alignItems: 'center'
      }}>
        <div style={{
          fontSize: '16px',
          marginBottom: '5px',
          opacity: 0.8
        }}>
          {knivesRemaining} / {knivesPerStage}
        </div>
        <div style={{
          display: 'flex',
          gap: '6px'
        }}>
          {Array.from({ length: knivesPerStage }).map((_, i) => (
            <div
              key={i}
              style={{
                width: '8px',
                height: '40px',
                background: i < knivesRemaining ? 'white' : 'rgba(255, 255, 255, 0.2)',
                borderRadius: '4px',
                transition: 'all 0.3s'
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
