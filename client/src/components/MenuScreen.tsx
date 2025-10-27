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
      background: 'linear-gradient(180deg, #0d4d4d 0%, #0a4040 50%, #073535 100%)',
      backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 50px, rgba(0,0,0,0.15) 50px, rgba(0,0,0,0.15) 100px)',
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
        marginBottom: '40px',
        filter: 'drop-shadow(0 0 20px rgba(255, 255, 255, 0.3))'
      }}>
        <svg width="80" height="200" viewBox="0 0 80 200">
          <defs>
            <linearGradient id="blade-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={currentKnife.bladeColor} stopOpacity="0.8" />
              <stop offset="50%" stopColor={currentKnife.bladeColor} stopOpacity="1" />
              <stop offset="100%" stopColor={currentKnife.bladeColor} stopOpacity="0.8" />
            </linearGradient>
            <radialGradient id="blade-shine">
              <stop offset="0%" stopColor="white" stopOpacity="0.6" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>
          </defs>
          
          {/* Blade */}
          <rect x="30" y="20" width="20" height="110" fill="url(#blade-gradient)" rx="2" />
          <polygon points="40,5 30,20 50,20" fill={currentKnife.bladeColor} />
          
          {/* Blade shine */}
          <ellipse cx="37" cy="60" rx="6" ry="30" fill="url(#blade-shine)" opacity="0.5" />
          
          {/* Guard */}
          <rect x="25" y="130" width="30" height="5" fill="#808080" rx="2" />
          
          {/* Handle */}
          <rect x="28" y="135" width="24" height="55" fill={currentKnife.handleColor} rx="4" />
          
          {/* Handle details */}
          <line x1="28" y1="150" x2="52" y2="150" stroke="rgba(0,0,0,0.3)" strokeWidth="2" />
          <line x1="28" y1="165" x2="52" y2="165" stroke="rgba(0,0,0,0.3)" strokeWidth="2" />
          <line x1="28" y1="180" x2="52" y2="180" stroke="rgba(0,0,0,0.3)" strokeWidth="2" />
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
          gap: '10px',
          marginBottom: '120px'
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
        bottom: '20px',
        left: '0',
        right: '0',
        display: 'flex',
        justifyContent: 'center',
        gap: '80px',
        alignItems: 'center'
      }}>
        <div 
          onClick={() => setShowShop(true)}
          style={{ 
            fontSize: '50px', 
            cursor: 'pointer', 
            opacity: 0.8,
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = '1';
            e.currentTarget.style.transform = 'scale(1.1)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = '0.8';
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          🎁
        </div>
        <div 
          style={{ 
            fontSize: '50px', 
            cursor: 'pointer', 
            opacity: 0.8,
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = '1';
            e.currentTarget.style.transform = 'scale(1.1)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = '0.8';
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          ⚙️
        </div>
      </div>
    </div>
  );
}
