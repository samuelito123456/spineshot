import { useKnifeHit } from "@/lib/stores/useKnifeHit";
import { useKnives } from "@/lib/stores/useKnives";

interface KnifeShopProps {
  onClose: () => void;
}

export function KnifeShop({ onClose }: KnifeShopProps) {
  const { totalApples, spendApples } = useKnifeHit();
  const { knives, currentKnifeId, unlockKnife, selectKnife } = useKnives();
  
  const handleUnlock = (id: string, cost: number) => {
    if (totalApples >= cost) {
      spendApples(cost);
      unlockKnife(id);
      selectKnife(id);
    }
  };
  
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
      background: 'rgba(2, 28, 50, 0.98)',
      color: 'white',
      fontFamily: 'Inter, sans-serif',
      zIndex: 200,
      pointerEvents: 'auto'
    }}>
      <h2 style={{ fontSize: '32px', marginBottom: '10px' }}>KNIFE COLLECTION</h2>
      <div style={{ fontSize: '18px', marginBottom: '30px', opacity: 0.8 }}>
        Apples: 🍎 {totalApples}
      </div>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
        gap: '15px',
        maxWidth: '600px',
        padding: '20px',
        maxHeight: '400px',
        overflowY: 'auto'
      }}>
        {knives.map((knife) => {
          const isSelected = knife.id === currentKnifeId;
          const canUnlock = !knife.unlocked && totalApples >= knife.cost;
          
          return (
            <div
              key={knife.id}
              onClick={() => {
                if (knife.unlocked) {
                  selectKnife(knife.id);
                } else if (canUnlock) {
                  handleUnlock(knife.id, knife.cost);
                }
              }}
              style={{
                padding: '15px',
                background: isSelected ? 'rgba(255, 255, 255, 0.2)' : 'rgba(255, 255, 255, 0.1)',
                borderRadius: '8px',
                cursor: knife.unlocked || canUnlock ? 'pointer' : 'not-allowed',
                border: isSelected ? '2px solid #FFD700' : '2px solid transparent',
                opacity: knife.unlocked || canUnlock ? 1 : 0.5,
                transition: 'all 0.2s'
              }}
            >
              <div style={{
                width: '100%',
                height: '120px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '10px',
                position: 'relative',
                filter: isSelected ? 'drop-shadow(0 0 10px rgba(255, 215, 0, 0.8))' : 'drop-shadow(0 0 5px rgba(255, 255, 255, 0.3))'
              }}>
                {/* Large Clear SVG Knife */}
                <svg width="70" height="110" viewBox="0 0 70 110">
                  <defs>
                    <linearGradient id={`blade-${knife.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor={knife.bladeColor} stopOpacity="0.7" />
                      <stop offset="50%" stopColor={knife.bladeColor} stopOpacity="1" />
                      <stop offset="100%" stopColor={knife.bladeColor} stopOpacity="0.7" />
                    </linearGradient>
                    <filter id={`glow-${knife.id}`}>
                      <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
                      <feMerge>
                        <feMergeNode in="coloredBlur"/>
                        <feMergeNode in="SourceGraphic"/>
                      </feMerge>
                    </filter>
                    <radialGradient id={`shine-${knife.id}`}>
                      <stop offset="0%" stopColor="white" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="white" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  
                  {/* Blade */}
                  <rect x="28" y="8" width="14" height="55" fill={`url(#blade-${knife.id})`} rx="2" filter={`url(#glow-${knife.id})`} />
                  <polygon points="35,0 28,8 42,8" fill={knife.bladeColor} filter={`url(#glow-${knife.id})`} />
                  
                  {/* Blade shine */}
                  <ellipse cx="33" cy="32" rx="4" ry="22" fill={`url(#shine-${knife.id})`} opacity="0.6" />
                  
                  {/* Sharp edge highlight */}
                  <rect x="40" y="10" width="1.5" height="50" fill="rgba(255,255,255,0.5)" rx="0.5" />
                  
                  {/* Guard */}
                  <rect x="23" y="63" width="24" height="4" fill="#707070" rx="2" />
                  <rect x="23" y="64" width="24" height="1.5" fill="#909090" rx="1" />
                  
                  {/* Handle */}
                  <rect x="27" y="67" width="16" height="35" fill={knife.handleColor} rx="3" />
                  
                  {/* Handle details */}
                  <line x1="27" y1="75" x2="43" y2="75" stroke="rgba(0,0,0,0.4)" strokeWidth="1.5" />
                  <line x1="27" y1="83" x2="43" y2="83" stroke="rgba(0,0,0,0.4)" strokeWidth="1.5" />
                  <line x1="27" y1="91" x2="43" y2="91" stroke="rgba(0,0,0,0.4)" strokeWidth="1.5" />
                  
                  {/* Handle highlight */}
                  <rect x="39" y="69" width="3" height="31" fill="rgba(255,255,255,0.15)" rx="1.5" />
                  
                  {/* Pommel */}
                  <ellipse cx="35" cy="102" rx="9" ry="6" fill={knife.handleColor} />
                  <ellipse cx="35" cy="101" rx="7" ry="5" fill="rgba(255,255,255,0.1)" />
                </svg>
              </div>
              
              <div style={{ fontSize: '14px', fontWeight: 'bold', textAlign: 'center', marginBottom: '5px' }}>
                {knife.name}
              </div>
              
              {!knife.unlocked && (
                <div style={{ fontSize: '12px', textAlign: 'center', color: canUnlock ? '#4CAF50' : '#FF4444' }}>
                  🍎 {knife.cost}
                </div>
              )}
              
              {isSelected && (
                <div style={{ fontSize: '12px', textAlign: 'center', color: '#FFD700', marginTop: '5px' }}>
                  ✓ EQUIPPED
                </div>
              )}
            </div>
          );
        })}
      </div>
      
      <button
        onClick={onClose}
        style={{
          marginTop: '30px',
          padding: '12px 40px',
          fontSize: '18px',
          fontWeight: 'bold',
          background: 'white',
          color: '#021C32',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          fontFamily: 'Inter, sans-serif'
        }}
      >
        CLOSE
      </button>
    </div>
  );
}
