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
      
      {/* Bottom Left - Remaining knives counter (mini knife icons) */}
      <div style={{
        position: 'absolute',
        bottom: '40px',
        left: '25px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
      }}>
        {Array.from({ length: knivesPerStage }).map((_, i) => {
          const isThrown = i < (knivesPerStage - knivesRemaining);
          return (
            <svg 
              key={i} 
              width="35" 
              height="45" 
              viewBox="0 0 35 45" 
              style={{ 
                opacity: isThrown ? 0.3 : 0.9,
                filter: isThrown ? 'grayscale(100%)' : 'drop-shadow(0 2px 4px rgba(0,0,0,0.4))',
                transition: 'all 0.3s ease'
              }}
            >
              {/* Blade with gradient */}
              <defs>
                <linearGradient id={`mini-blade-${i}`} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#B0B0B0" />
                  <stop offset="50%" stopColor="#E8E8E8" />
                  <stop offset="100%" stopColor="#B0B0B0" />
                </linearGradient>
              </defs>
              <rect x="14" y="6" width="7" height="22" fill={`url(#mini-blade-${i})`} rx="1" />
              <polygon points="17.5,0 14,6 21,6" fill="#D3D3D3" />
              
              {/* Handle */}
              <rect x="12" y="28" width="11" height="14" fill="#FF6B35" rx="2" />
              <line x1="12" y1="33" x2="23" y2="33" stroke="rgba(0,0,0,0.3)" strokeWidth="1" />
              <line x1="12" y1="37" x2="23" y2="37" stroke="rgba(0,0,0,0.3)" strokeWidth="1" />
            </svg>
          );
        })}
      </div>
    </div>
  );
}
