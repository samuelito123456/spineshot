import { useState } from "react";
import { useKnifeHit } from "@/lib/stores/useKnifeHit";
import { useKnives } from "@/lib/stores/useKnives";
import { useAudio } from "@/lib/stores/useAudio";
import { KnifeShop } from "./KnifeShop";
import { SettingsDialog } from "./SettingsDialog";
import { Canvas } from "@react-three/fiber";
import { Knife3D } from "./Knife3D";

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
      
      {/* Knife Display - 3D Model */}
      <div style={{
        marginBottom: '40px',
        width: '200px',
        height: '250px',
        filter: 'drop-shadow(0 0 20px rgba(255, 255, 255, 0.5))'
      }}>
        <Canvas
          camera={{ position: [0, 0, 5], fov: 50 }}
          style={{ width: '100%', height: '100%' }}
        >
          <ambientLight intensity={0.7} />
          <directionalLight position={[3, 3, 3]} intensity={1.2} />
          <directionalLight position={[-2, -2, -2]} intensity={0.4} />
          <pointLight position={[0, 2, 2]} intensity={0.8} color="#ffffff" />
          
          <group rotation={[0, 0, 0]} position={[0, 0.5, 0]}>
            <Knife3D 
              bladeColor={currentKnife.bladeColor}
              handleColor={currentKnife.handleColor}
              knifeId={currentKnife.id}
            />
          </group>
        </Canvas>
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
