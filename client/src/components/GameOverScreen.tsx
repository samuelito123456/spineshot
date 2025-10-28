import { useKnifeHit } from "@/lib/stores/useKnifeHit";
import { useAudio } from "@/lib/stores/useAudio";
import { useState, useEffect } from "react";
import { KnifeShop } from "./KnifeShop";
import { SettingsDialog } from "./SettingsDialog";

export function GameOverScreen() {
  const { restart, score, currentStage, totalApples } = useKnifeHit();
  const { playButton } = useAudio();
  const [opacity, setOpacity] = useState(0);
  const [scale, setScale] = useState(0.8);
  const [showShop, setShowShop] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  
  useEffect(() => {
    // Fade in animation
    setTimeout(() => {
      setOpacity(1);
      setScale(1);
    }, 100);
  }, []);
  
  const goToMenu = () => {
    playButton();
    useKnifeHit.setState({ phase: 'menu' });
  };
  
  if (showShop) {
    return <KnifeShop onClose={() => setShowShop(false)} />;
  }
  
  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'rgba(0, 0, 0, 0.85)',
      color: 'white',
      fontFamily: 'Inter, sans-serif',
      zIndex: 100,
      opacity: opacity,
      transition: 'opacity 0.5s ease-out'
    }}>
      {/* Top Bar */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '60px',
        background: 'linear-gradient(180deg, rgba(0,40,80,0.9) 0%, rgba(0,30,60,0.7) 100%)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0 20px'
      }}>
        {/* HOME Button */}
        <button
          onClick={goToMenu}
          style={{
            background: 'none',
            border: 'none',
            color: '#FFD700',
            fontSize: '18px',
            fontWeight: 'bold',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontFamily: 'Inter, sans-serif'
          }}
        >
          <span style={{ fontSize: '24px' }}>◄</span>
          HOME
        </button>
        
        {/* Apples */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '24px',
          fontWeight: 'bold',
          color: '#FFD700'
        }}>
          <span>{totalApples}</span>
          <span style={{ fontSize: '28px' }}>🍎</span>
        </div>
      </div>
      
      {/* Blue 3D Banner */}
      <div style={{
        position: 'relative',
        marginBottom: '50px',
        filter: 'drop-shadow(0 10px 30px rgba(0,0,0,0.5))',
        transform: `scale(${scale})`,
        transition: 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)'
      }}>
        {/* Back layer (darker blue) */}
        <div style={{
          position: 'absolute',
          top: '10px',
          left: '-15px',
          right: '-15px',
          height: '200px',
          background: 'linear-gradient(135deg, #1a4d9f 0%, #0d3d8f 100%)',
          transform: 'skewY(-2deg) rotate(-1deg)',
          borderRadius: '15px',
          zIndex: 1
        }} />
        
        {/* Middle layer */}
        <div style={{
          position: 'absolute',
          top: '5px',
          left: '-10px',
          right: '-10px',
          height: '200px',
          background: 'linear-gradient(135deg, #2563d9 0%, #1a4d9f 100%)',
          transform: 'skewY(-1deg)',
          borderRadius: '15px',
          zIndex: 2
        }} />
        
        {/* Front layer */}
        <div style={{
          position: 'relative',
          width: '400px',
          height: '200px',
          background: 'linear-gradient(135deg, #3b82f6 0%, #2563d9 100%)',
          borderRadius: '15px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px',
          zIndex: 3,
          boxShadow: 'inset 0 2px 20px rgba(255,255,255,0.2)'
        }}>
          {/* Score */}
          <div style={{
            fontSize: '80px',
            fontWeight: '900',
            color: 'white',
            textShadow: '0 4px 10px rgba(0,0,0,0.3)',
            lineHeight: '1',
            marginBottom: '10px'
          }}>
            {score}
          </div>
          
          {/* Stage */}
          <div style={{
            fontSize: '32px',
            fontWeight: '900',
            color: '#FFD700',
            textShadow: '0 2px 8px rgba(0,0,0,0.4)',
            letterSpacing: '2px'
          }}>
            STAGE {currentStage}
          </div>
        </div>
      </div>
      
      {/* RESTART Button */}
      <button
        onClick={() => {
          playButton();
          restart();
        }}
        style={{
          padding: '20px 70px',
          fontSize: '28px',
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
          marginBottom: '40px'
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
        RESTART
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
