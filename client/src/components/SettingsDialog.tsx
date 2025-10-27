import { useAudio } from "@/lib/stores/useAudio";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

interface SettingsDialogProps {
  open: boolean;
  onClose: () => void;
}

export function SettingsDialog({ open, onClose }: SettingsDialogProps) {
  const { isMuted, toggleMute } = useAudio();

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent 
        className="sm:max-w-[425px]"
        style={{
          backgroundColor: '#1a1a1a',
          border: '2px solid #3a3a3a',
          color: 'white'
        }}
      >
        <DialogHeader>
          <DialogTitle 
            style={{
              fontSize: '32px',
              fontWeight: '900',
              color: '#7FFF00',
              textAlign: 'center',
              marginBottom: '20px'
            }}
          >
            ⚙️ NASTAVENIA
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          {/* Sound Toggle */}
          <div 
            className="flex items-center justify-between p-4 rounded-lg"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}
          >
            <div className="flex items-center gap-3">
              <span style={{ fontSize: '28px' }}>
                {isMuted ? '🔇' : '🔊'}
              </span>
              <Label 
                htmlFor="sound-toggle"
                style={{
                  fontSize: '18px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Zvuk
              </Label>
            </div>
            <Switch
              id="sound-toggle"
              checked={!isMuted}
              onCheckedChange={toggleMute}
              style={{
                backgroundColor: isMuted ? '#666' : '#7FFF00'
              }}
            />
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            style={{
              width: '100%',
              padding: '14px',
              fontSize: '20px',
              fontWeight: '700',
              background: 'linear-gradient(180deg, #5FFF5F 0%, #3FD03F 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              cursor: 'pointer',
              boxShadow: '0 4px 0 #2D8F2D',
              transition: 'transform 0.1s',
              marginTop: '10px'
            }}
            onMouseDown={(e) => {
              e.currentTarget.style.transform = 'translateY(2px)';
              e.currentTarget.style.boxShadow = '0 2px 0 #2D8F2D';
            }}
            onMouseUp={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 0 #2D8F2D';
            }}
          >
            ZAVRIEŤ
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
