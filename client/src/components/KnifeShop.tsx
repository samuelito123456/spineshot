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
                height: '100px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '10px',
                position: 'relative',
                filter: isSelected ? 'drop-shadow(0 0 8px rgba(255, 215, 0, 0.6))' : 'none'
              }}>
                {/* Simple SVG Knife preview */}
                <svg width="50" height="80" viewBox="0 0 50 80">
                  <defs>
                    <linearGradient id={`blade-${knife.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor={knife.bladeColor} stopOpacity="0.8" />
                      <stop offset="50%" stopColor={knife.bladeColor} stopOpacity="1" />
                      <stop offset="100%" stopColor={knife.bladeColor} stopOpacity="0.8" />
                    </linearGradient>
                    <filter id={`glow-${knife.id}`}>
                      <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                      <feMerge>
                        <feMergeNode in="coloredBlur"/>
                        <feMergeNode in="SourceGraphic"/>
                      </feMerge>
                    </filter>
                  </defs>
                  <rect x="20" y="5" width="10" height="45" fill={`url(#blade-${knife.id})`} filter={`url(#glow-${knife.id})`} />
                  <polygon points="25,0 20,5 30,5" fill={knife.bladeColor} filter={`url(#glow-${knife.id})`} />
                  <ellipse cx="23" cy="25" rx="2" ry="15" fill="rgba(255,255,255,0.4)" />
                  
                  <rect x="17" y="50" width="16" height="3" fill="#808080" rx="1" />
                  
                  <rect x="19" y="53" width="12" height="22" fill={knife.handleColor} rx="2" />
                  <line x1="19" y1="60" x2="31" y2="60" stroke="rgba(0,0,0,0.3)" strokeWidth="1" />
                  <line x1="19" y1="67" x2="31" y2="67" stroke="rgba(0,0,0,0.3)" strokeWidth="1" />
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
