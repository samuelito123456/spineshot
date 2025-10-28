import { useKnifeHit } from "@/lib/stores/useKnifeHit";
import { useKnives } from "@/lib/stores/useKnives";
import { Canvas } from "@react-three/fiber";
import { Knife3D } from "./Knife3D";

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
                {/* 3D Knife preview */}
                <Canvas
                  style={{ 
                    width: '100%', 
                    height: '100%',
                    pointerEvents: 'none'
                  }}
                  camera={{ position: [0, 0, 4], fov: 50 }}
                >
                  <ambientLight intensity={0.6} />
                  <directionalLight position={[2, 2, 2]} intensity={0.8} />
                  <directionalLight position={[-2, -2, -2]} intensity={0.3} />
                  
                  <group rotation={[0, 0, 0]}>
                    <Knife3D 
                      bladeColor={knife.bladeColor}
                      handleColor={knife.handleColor}
                      knifeId={knife.id}
                    />
                  </group>
                </Canvas>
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
