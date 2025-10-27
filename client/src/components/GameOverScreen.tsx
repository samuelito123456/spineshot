import { useKnifeHit } from "@/lib/stores/useKnifeHit";

export function GameOverScreen() {
  const { restart, score, currentStage, highScore } = useKnifeHit();
  const isNewHighScore = score === highScore && score > 0;
  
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
      background: 'rgba(2, 28, 50, 0.95)',
      color: 'white',
      fontFamily: 'Inter, sans-serif',
      zIndex: 100
    }}>
      <div style={{
        fontSize: '48px',
        fontWeight: 'bold',
        marginBottom: '20px',
        color: '#FF4444'
      }}>
        GAME OVER
      </div>
      
      {isNewHighScore && (
        <div style={{
          fontSize: '20px',
          marginBottom: '15px',
          color: '#FFD700',
          fontWeight: 'bold'
        }}>
          🎉 NEW HIGH SCORE! 🎉
        </div>
      )}
      
      <div style={{
        fontSize: '24px',
        marginBottom: '10px',
        opacity: 0.9
      }}>
        Reached Stage {currentStage}
      </div>
      
      <div style={{
        fontSize: '32px',
        fontWeight: 'bold',
        marginBottom: '10px'
      }}>
        Score: {score}
      </div>
      
      {highScore > 0 && !isNewHighScore && (
        <div style={{
          fontSize: '18px',
          marginBottom: '30px',
          opacity: 0.7
        }}>
          Best: {highScore}
        </div>
      )}
      
      {isNewHighScore && (
        <div style={{
          marginBottom: '30px'
        }} />
      )}
      
      <button
        onClick={restart}
        style={{
          padding: '16px 48px',
          fontSize: '24px',
          fontWeight: 'bold',
          background: 'white',
          color: '#021C32',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
          transition: 'transform 0.2s',
          fontFamily: 'Inter, sans-serif'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.05)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
        }}
      >
        TRY AGAIN
      </button>
    </div>
  );
}
