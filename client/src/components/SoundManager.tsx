import { useEffect } from "react";
import { useAudio } from "@/lib/stores/useAudio";

export function SoundManager() {
  const { setHitSound, setSuccessSound, setBackgroundMusic, setErrorSound } = useAudio();
  
  useEffect(() => {
    // Load sounds
    const hitAudio = new Audio("/sounds/fantasy-game-sword-cut-sound-effect-get-more-on-my-patreon-339824.mp3");
    const successAudio = new Audio("/sounds/success.mp3");
    const errorAudio = new Audio("/sounds/dagger-shield-slash-epic-stock-media-1-00-01.mp3");
    const bgMusic = new Audio("/sounds/background.mp3");
    
    hitAudio.preload = "auto";
    successAudio.preload = "auto";
    errorAudio.preload = "auto";
    bgMusic.preload = "auto";
    bgMusic.loop = true;
    bgMusic.volume = 0.3;
    
    setHitSound(hitAudio);
    setSuccessSound(successAudio);
    setErrorSound(errorAudio);
    setBackgroundMusic(bgMusic);
    
    console.log("Sound manager initialized");
    
    return () => {
      hitAudio.pause();
      successAudio.pause();
      errorAudio.pause();
      bgMusic.pause();
    };
  }, [setHitSound, setSuccessSound, setErrorSound, setBackgroundMusic]);
  
  return null;
}
