import { useEffect } from "react";
import { useAudio } from "@/lib/stores/useAudio";

export function SoundManager() {
  const { setHitSound, setSuccessSound, setBackgroundMusic, setButtonSound } = useAudio();
  
  useEffect(() => {
    // Load sounds
    const hitAudio = new Audio("/sounds/fantasy-game-sword-cut-sound-effect-get-more-on-my-patreon-339824.mp3");
    const successAudio = new Audio("/sounds/1-efek-sound-3-220030.mp3");
    const buttonAudio = new Audio("/sounds/select-button-ui-395763.mp3");
    const bgMusic = new Audio("/sounds/background.mp3");
    
    hitAudio.preload = "auto";
    successAudio.preload = "auto";
    buttonAudio.preload = "auto";
    bgMusic.preload = "auto";
    bgMusic.loop = true;
    bgMusic.volume = 0.3;
    
    setHitSound(hitAudio);
    setSuccessSound(successAudio);
    setButtonSound(buttonAudio);
    setBackgroundMusic(bgMusic);
    
    console.log("Sound manager initialized");
    
    return () => {
      hitAudio.pause();
      successAudio.pause();
      buttonAudio.pause();
      bgMusic.pause();
    };
  }, [setHitSound, setSuccessSound, setButtonSound, setBackgroundMusic]);
  
  return null;
}
