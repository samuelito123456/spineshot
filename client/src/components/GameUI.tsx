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
              width="40" 
              height="50" 
              viewBox="0 0 40 50" 
              style={{ 
                opacity: isThrown ? 0.25 : 1,
                filter: isThrown 
                  ? 'grayscale(100%) brightness(0.5)' 
                  : 'drop-shadow(0 3px 6px rgba(0,0,0,0.5))',
                transition: 'all 0.3s ease'
              }}
            >
              <defs>
                {/* Metallic blade gradient */}
                <linearGradient id={`blade-main-${i}`} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#a8a8a8" />
                  <stop offset="30%" stopColor="#f0f0f0" />
                  <stop offset="50%" stopColor="#ffffff" />
                  <stop offset="70%" stopColor="#e8e8e8" />
                  <stop offset="100%" stopColor="#b0b0b0" />
                </linearGradient>
                
                {/* Blade shine */}
                <linearGradient id={`blade-shine-${i}`} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="rgba(255,255,255,0.8)" />
                  <stop offset="50%" stopColor="rgba(255,255,255,0.3)" />
                  <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                </linearGradient>
                
                {/* Handle gradient */}
                <linearGradient id={`handle-${i}`} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#c44020" />
                  <stop offset="50%" stopColor="#FF6B35" />
                  <stop offset="100%" stopColor="#c44020" />
                </linearGradient>
              </defs>
              
              {/* Blade shadow */}
              <rect x="16" y="8" width="8" height="24" fill="rgba(0,0,0,0.2)" rx="1" />
              
              {/* Main blade */}
              <rect x="15" y="7" width="8" height="24" fill={`url(#blade-main-${i})`} rx="1" />
              
              {/* Blade tip */}
              <polygon points="19,0 15,7 23,7" fill="#e0e0e0" />
              <polygon points="19,1 16,7 22,7" fill={`url(#blade-main-${i})`} />
              
              {/* Blade shine effect */}
              <rect x="16.5" y="7" width="3" height="24" fill={`url(#blade-shine-${i})`} opacity="0.6" rx="0.5" />
              
              {/* Guard */}
              <ellipse cx="19" cy="31" rx="8" ry="2.5" fill="#404040" />
              <ellipse cx="19" cy="30.5" rx="7.5" ry="2" fill="#606060" />
              
              {/* Handle shadow */}
              <rect x="14" y="32" width="11" height="16" fill="rgba(0,0,0,0.2)" rx="3" />
              
              {/* Main handle */}
              <rect x="13" y="31" width="11" height="16" fill={`url(#handle-${i})`} rx="3" />
              
              {/* Handle grip lines */}
              <line x1="13" y1="35" x2="24" y2="35" stroke="rgba(0,0,0,0.4)" strokeWidth="1.5" />
              <line x1="13" y1="39" x2="24" y2="39" stroke="rgba(0,0,0,0.4)" strokeWidth="1.5" />
              <line x1="13" y1="43" x2="24" y2="43" stroke="rgba(0,0,0,0.4)" strokeWidth="1.5" />
              
              {/* Handle highlight */}
              <rect x="14" y="32" width="2" height="14" fill="rgba(255,255,255,0.2)" rx="1" />
              
              {/* Pommel */}
              <ellipse cx="18.5" cy="47.5" rx="4" ry="2" fill="#404040" />
              <ellipse cx="18.5" cy="47" rx="3.5" ry="1.5" fill="#606060" />
            </svg>
          );
        })}
      </div>
    </div>
  );
}
