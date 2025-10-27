import { useState } from "react";
import { useKnifeHit } from "@/lib/stores/useKnifeHit";
import { KnifeShop } from "./KnifeShop";

export function MenuScreen() {
  const startGame = useKnifeHit((state) => state.startGame);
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
      background: '#021C32',
      color: 'white',
      fontFamily: 'Inter, sans-serif'
    }}>
      <h1 style={{
        fontSize: '64px',
        fontWeight: 'bold',
        marginBottom: '20px',
        textShadow: '0 4px 8px rgba(0,0,0,0.3)'
      }}>
        KNIFE HIT
      </h1>
      
      <p style={{
        fontSize: '18px',
        marginBottom: '40px',
        opacity: 0.8,
        textAlign: 'center',
        maxWidth: '400px'
      }}>
        Throw all knives into the rotating target.<br />
        Don't hit other knives!
      </p>
      
      <button
        onClick={startGame}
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
          fontFamily: 'Inter, sans-serif',
          marginBottom: '20px'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.05)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
        }}
      >
        START GAME
      </button>
      
      <button
        onClick={() => setShowShop(true)}
        style={{
          padding: '12px 36px',
          fontSize: '18px',
          fontWeight: 'bold',
          background: 'rgba(255, 255, 255, 0.2)',
          color: 'white',
          border: '2px solid white',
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
        KNIFE SHOP
      </button>
      
      <div style={{
        marginTop: '40px',
        fontSize: '14px',
        opacity: 0.6
      }}>
        Click or tap to throw knife
      </div>
    </div>
  );
}
