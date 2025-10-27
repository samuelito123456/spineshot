import { useKnifeHit } from "@/lib/stores/useKnifeHit";

export function GameUI() {
  const { currentStage, knivesRemaining, knivesPerStage, score, totalApples, isBossStage, stuckKnives } = useKnifeHit();
  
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
        top: '20px',
        left: '20px',
        fontSize: '36px',
        fontWeight: 'bold',
        color: '#FFD700'
      }}>
        {score}
      </div>
      
      {/* Top Center - Knives remaining (dots) and Stage */}
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        textAlign: 'center'
      }}>
        {/* Dots for remaining knives */}
        <div style={{
          display: 'flex',
          gap: '8px',
          justifyContent: 'center',
          marginBottom: '8px',
          alignItems: 'center'
        }}>
          {Array.from({ length: knivesPerStage }).map((_, i) => (
            <div
              key={i}
              style={{
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                background: i < knivesRemaining ? 'white' : 'rgba(255,255,255,0.3)',
                boxShadow: i < knivesRemaining ? '0 0 8px rgba(255,255,255,0.6)' : 'none'
              }}
            />
          ))}
          {/* X symbol after dots */}
          <div style={{
            fontSize: '18px',
            fontWeight: 'bold',
            opacity: 0.7,
            marginLeft: '4px'
          }}>
            ✕
          </div>
        </div>
        
        {/* Stage label */}
        <div style={{
          fontSize: '24px',
          fontWeight: 'bold',
          color: isBossStage ? '#FFD700' : 'white',
          letterSpacing: '1px'
        }}>
          STAGE {currentStage}
        </div>
      </div>
      
      {/* Top Right - Apples */}
      <div style={{
        position: 'absolute',
        top: '20px',
        right: '20px',
        fontSize: '28px',
        fontWeight: 'bold',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        color: '#FFD700'
      }}>
        <span>{totalApples}</span>
        <span style={{ fontSize: '32px' }}>🍎</span>
      </div>
      
      {/* Bottom Left - Stuck knives counter (mini knife icons) */}
      <div style={{
        position: 'absolute',
        bottom: '30px',
        left: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px'
      }}>
        {stuckKnives.slice(0, Math.min(6, stuckKnives.length)).map((knife, i) => (
          <svg key={knife.id} width="30" height="40" viewBox="0 0 30 40" style={{ opacity: 0.8 }}>
            <rect x="12" y="5" width="6" height="20" fill="#D3D3D3" />
            <polygon points="15,0 12,5 18,5" fill="#D3D3D3" />
            <rect x="10" y="25" width="10" height="12" fill="#FF6B35" rx="2" />
          </svg>
        ))}
      </div>
    </div>
  );
}
