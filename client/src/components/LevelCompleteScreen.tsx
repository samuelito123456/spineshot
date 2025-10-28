import { useKnifeHit } from "@/lib/stores/useKnifeHit";
import { useAudio } from "@/lib/stores/useAudio";
import { useEffect, useState } from "react";

export function LevelCompleteScreen() {
  const { nextLevel, currentStage, score, isBossStage } = useKnifeHit();
  const { playSuccess } = useAudio();
  const [scale, setScale] = useState(0);
  
  // Auto-advance after a longer delay
  useEffect(() => {
    // Play success sound when screen appears
    playSuccess();
    
    // Animate in
    setTimeout(() => setScale(1), 10);
    
    const timer = setTimeout(() => {
      setScale(0);
      setTimeout(nextLevel, 300);
    }, 2500);
    
    return () => clearTimeout(timer);
  }, [nextLevel, playSuccess]);
  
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
      background: 'rgba(2, 28, 50, 0.85)',
      color: 'white',
      fontFamily: 'Inter, sans-serif',
      zIndex: 50,
      pointerEvents: 'none'
    }}>
      <div style={{
        fontSize: '48px',
        fontWeight: 'bold',
        marginBottom: '15px',
        color: isBossStage ? '#FFD700' : '#4CAF50',
        transform: `scale(${scale})`,
        transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
        textShadow: '0 0 20px rgba(0, 0, 0, 0.8)'
      }}>
        {isBossStage ? '🎉 BOSS DEFEATED! 🎉' : `STAGE ${currentStage} COMPLETE!`}
      </div>
      
      <div style={{
        fontSize: '24px',
        opacity: scale * 0.9,
        transition: 'opacity 0.3s'
      }}>
        {isBossStage ? '⭐ Amazing! ⭐' : 'Nice!'}
      </div>
      
      <div style={{
        fontSize: '18px',
        marginTop: '10px',
        opacity: scale * 0.7,
        transition: 'opacity 0.3s'
      }}>
        Score: {score}
      </div>
    </div>
  );
}
