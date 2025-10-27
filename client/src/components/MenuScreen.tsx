import { useState } from "react";
import { useKnifeHit } from "@/lib/stores/useKnifeHit";
import { useKnives } from "@/lib/stores/useKnives";
import { KnifeShop } from "./KnifeShop";

export function MenuScreen() {
  const { startGame, currentStage, score, totalApples } = useKnifeHit();
  const currentKnife = useKnives((state) => state.getCurrentKnife());
  const [showShop, setShowShop] = useState(false);
  
  if (showShop) {
    return <KnifeShop onClose={() => setShowShop(false)} />;
  }
  
  return (
    <div style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(180deg, #1a4d4d 0%, #0d3333 50%, #0a2626 100%)',
      backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 50px, rgba(0,0,0,0.1) 50px, rgba(0,0,0,0.1) 100px)',
      color: 'white',
      fontFamily: 'Inter, sans-serif',
      position: 'relative'
    }}>
      {/* Top Icons */}
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '20px',
        right: '20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 10
      }}>
        {/* Settings Icon */}
        <div style={{
          width: '50px',
          height: '50px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          fontSize: '32px'
        }}>
          ⚙️
        </div>
        
        {/* Apple Counter */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '24px',
          fontWeight: 'bold'
        }}>
          <span style={{ fontSize: '28px' }}>🍎</span>
          <span>{totalApples}</span>
        </div>
      </div>
      
      {/* Logo */}
      <div style={{
        marginBottom: '30px',
        textAlign: 'center',
        position: 'relative'
      }}>
        <div style={{
          fontSize: '80px',
          fontWeight: '900',
          color: '#7FFF00',
          textShadow: '4px 4px 0px rgba(0,0,0,0.3)',
          letterSpacing: '8px',
          lineHeight: '0.9',
          marginBottom: '-10px'
        }}>
          KNIFE
        </div>
        <div style={{
          fontSize: '80px',
          fontWeight: '900',
          color: '#FFD700',
          textShadow: '4px 4px 0px rgba(0,0,0,0.3)',
          letterSpacing: '8px',
          lineHeight: '0.9'
        }}>
          HIT
        </div>
        
        {/* Knife decoration between text */}
        <svg 
          width="200" 
          height="40" 
          viewBox="0 0 200 40" 
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.3))'
          }}
        >
          <path 
            d="M 30 20 Q 100 15, 170 20" 
            stroke="white" 
            strokeWidth="6" 
            fill="none" 
            strokeLinecap="round"
          />
          <rect x="165" y="15" width="15" height="10" fill="#FF6B35" rx="2" />
          <polygon points="180,20 190,17 190,23" fill="#C0C0C0" />
        </svg>
      </div>
      
      {/* Stage and Score */}
      <div style={{
        fontSize: '18px',
        fontWeight: 'bold',
        marginBottom: '30px',
        display: 'flex',
        alignItems: 'center',
        gap: '15px'
      }}>
        <span>STAGE {currentStage}</span>
        <span style={{ fontSize: '20px' }}>◆</span>
        <span>SCORE {score}</span>
      </div>
      
      {/* Knife Display */}
      <div style={{
        marginBottom: '40px'
      }}>
        <svg width="60" height="180" viewBox="0 0 60 180">
          {/* Blade */}
          <rect x="22" y="20" width="16" height="100" fill={currentKnife.bladeColor} />
          <polygon points="30,10 22,20 38,20" fill={currentKnife.bladeColor} />
          
          {/* Handle */}
          <rect x="18" y="120" width="24" height="50" fill={currentKnife.handleColor} rx="4" />
          
          {/* Handle details */}
          <line x1="18" y1="135" x2="42" y2="135" stroke="rgba(0,0,0,0.3)" strokeWidth="2" />
          <line x1="18" y1="150" x2="42" y2="150" stroke="rgba(0,0,0,0.3)" strokeWidth="2" />
        </svg>
      </div>
      
      {/* Play Button */}
      <button
        onClick={startGame}
        style={{
          padding: '18px 60px',
          fontSize: '32px',
          fontWeight: '900',
          background: 'linear-gradient(180deg, #5FFF5F 0%, #3FD03F 100%)',
          color: 'white',
          border: 'none',
          borderRadius: '50px',
          cursor: 'pointer',
          boxShadow: '0 6px 0 #2D8F2D, 0 8px 20px rgba(0,0,0,0.4)',
          transition: 'transform 0.1s, box-shadow 0.1s',
          fontFamily: 'Inter, sans-serif',
          letterSpacing: '2px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px'
        }}
        onMouseDown={(e) => {
          e.currentTarget.style.transform = 'translateY(4px)';
          e.currentTarget.style.boxShadow = '0 2px 0 #2D8F2D, 0 4px 10px rgba(0,0,0,0.4)';
        }}
        onMouseUp={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 6px 0 #2D8F2D, 0 8px 20px rgba(0,0,0,0.4)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 6px 0 #2D8F2D, 0 8px 20px rgba(0,0,0,0.4)';
        }}
      >
        PLAY
        <span style={{ fontSize: '28px' }}>▶</span>
      </button>
      
      {/* Bottom Icons */}
      <div style={{
        position: 'absolute',
        bottom: '30px',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: '30px',
        alignItems: 'center'
      }}>
        <div style={{ fontSize: '40px', cursor: 'pointer', opacity: 0.7, color: '#4267B2' }}>f</div>
        <div style={{ fontSize: '40px', cursor: 'pointer', opacity: 0.7 }}>⭐</div>
        <div 
          onClick={() => setShowShop(true)}
          style={{ fontSize: '40px', cursor: 'pointer', opacity: 0.7 }}
        >
          🎁
        </div>
        <div style={{ fontSize: '40px', cursor: 'pointer', opacity: 0.7 }}>🔧</div>
      </div>
    </div>
  );
}
