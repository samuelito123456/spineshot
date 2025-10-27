import { useKnifeHit } from "@/lib/stores/useKnifeHit";
import { useEffect } from "react";

export function LevelCompleteScreen() {
  const { nextLevel, currentStage, score } = useKnifeHit();
  
  // Auto-advance after a short delay
  useEffect(() => {
    const timer = setTimeout(() => {
      nextLevel();
    }, 1500);
    
    return () => clearTimeout(timer);
  }, [nextLevel]);
  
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
      background: 'rgba(2, 28, 50, 0.8)',
      color: 'white',
      fontFamily: 'Inter, sans-serif',
      zIndex: 50,
      pointerEvents: 'none'
    }}>
      <div style={{
        fontSize: '48px',
        fontWeight: 'bold',
        marginBottom: '20px',
        color: '#4CAF50',
        animation: 'fadeIn 0.3s'
      }}>
        STAGE {currentStage} COMPLETE!
      </div>
      
      <div style={{
        fontSize: '24px',
        opacity: 0.9
      }}>
        Score: {score}
      </div>
    </div>
  );
}
