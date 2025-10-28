import { useState } from "react";
import { useKnifeHit } from "@/lib/stores/useKnifeHit";
import { useKnives } from "@/lib/stores/useKnives";
import { useAudio } from "@/lib/stores/useAudio";
import { KnifeShop } from "./KnifeShop";
import { SettingsDialog } from "./SettingsDialog";

export function MenuScreen() {
  const { startGame, currentStage, score, totalApples } = useKnifeHit();
  const currentKnife = useKnives((state) => state.getCurrentKnife());
  const { playButton } = useAudio();
  const [showShop, setShowShop] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  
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
      color: 'white',
      fontFamily: 'Inter, sans-serif',
      position: 'relative'
    }}>
      {/* Top Icons */}
      <div style={{
        position: 'absolute',
        top: '20px',
        right: '20px',
        display: 'flex',
        alignItems: 'center',
        zIndex: 10
      }}>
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
          SPIN
        </div>
        <div style={{
          fontSize: '80px',
          fontWeight: '900',
          color: '#FFD700',
          textShadow: '4px 4px 0px rgba(0,0,0,0.3)',
          letterSpacing: '8px',
          lineHeight: '0.9'
        }}>
          SHOT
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
      
      {/* Knife Display - Large & Clear */}
      <div style={{
        marginBottom: '40px',
        filter: 'drop-shadow(0 0 30px rgba(255, 255, 255, 0.6))'
      }}>
        <svg width="120" height="300" viewBox="0 0 120 300">
          <defs>
            <linearGradient id="main-blade-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={currentKnife.bladeColor} stopOpacity="0.7" />
              <stop offset="40%" stopColor={currentKnife.bladeColor} stopOpacity="1" />
              <stop offset="100%" stopColor={currentKnife.bladeColor} stopOpacity="0.7" />
            </linearGradient>
            <radialGradient id="main-blade-shine">
              <stop offset="0%" stopColor="white" stopOpacity="0.9" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>
            <filter id="main-glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          
          {/* Blade Shadow for depth */}
          <rect x="47" y="27" width="32" height="165" fill="rgba(0,0,0,0.2)" rx="4" />
          
          {/* Main Blade */}
          <rect x="45" y="25" width="30" height="165" fill="url(#main-blade-gradient)" rx="3" filter="url(#main-glow)" />
          
          {/* Blade tip */}
          <polygon points="60,5 45,25 75,25" fill={currentKnife.bladeColor} filter="url(#main-glow)" />
          
          {/* Blade edge - darker line */}
          <rect x="42" y="25" width="3" height="165" fill="rgba(0,0,0,0.3)" rx="1" />
          
          {/* Blade shine - large highlight */}
          <ellipse cx="55" cy="100" rx="8" ry="60" fill="url(#main-blade-shine)" opacity="0.6" />
          
          {/* Sharp edge highlight */}
          <rect x="72" y="30" width="2" height="155" fill="rgba(255,255,255,0.4)" rx="1" />
          
          {/* Guard */}
          <rect x="35" y="190" width="50" height="8" fill="#707070" rx="3" />
          <rect x="35" y="191" width="50" height="3" fill="#909090" rx="2" />
          
          {/* Handle */}
          <rect x="42" y="198" width="36" height="85" fill={currentKnife.handleColor} rx="6" />
          
          {/* Handle wrap details */}
          <line x1="42" y1="215" x2="78" y2="215" stroke="rgba(0,0,0,0.4)" strokeWidth="3" />
          <line x1="42" y1="230" x2="78" y2="230" stroke="rgba(0,0,0,0.4)" strokeWidth="3" />
          <line x1="42" y1="245" x2="78" y2="245" stroke="rgba(0,0,0,0.4)" strokeWidth="3" />
          <line x1="42" y1="260" x2="78" y2="260" stroke="rgba(0,0,0,0.4)" strokeWidth="3" />
          
          {/* Handle highlight */}
          <rect x="70" y="203" width="6" height="75" fill="rgba(255,255,255,0.15)" rx="3" />
          
          {/* Pommel */}
          <ellipse cx="60" cy="283" rx="20" ry="12" fill={currentKnife.handleColor} />
          <ellipse cx="60" cy="281" rx="18" ry="10" fill="rgba(255,255,255,0.1)" />
        </svg>
      </div>
      
      {/* Play Button */}
      <button
        onClick={() => {
          playButton();
          startGame();
        }}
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
          onClick={() => {
            playButton();
            setShowShop(true);
          }}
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
          onClick={() => {
            playButton();
            setShowSettings(true);
          }}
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
      
      {/* Settings Dialog */}
      <SettingsDialog 
        open={showSettings} 
        onClose={() => setShowSettings(false)} 
      />
    </div>
  );
}
