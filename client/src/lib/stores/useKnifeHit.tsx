import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

export type GamePhase = "menu" | "playing" | "level_complete" | "game_over";

export interface StuckKnife {
  id: string;
  angle: number;
  distance: number;
}

export interface Apple {
  id: string;
  angle: number;
  distance: number;
  hit: boolean;
}

export interface KnifeHitState {
  phase: GamePhase;
  currentStage: number;
  knivesPerStage: number;
  knivesRemaining: number;
  stuckKnives: StuckKnife[];
  apples: Apple[];
  score: number;
  highScore: number;
  rotationSpeed: number;
  rotationDirection: number;
  isBossStage: boolean;
  totalApples: number;
  rotationPattern: 'steady' | 'accelerating' | 'decelerating' | 'pause' | 'reverse';
  patternTimer: number;
  
  // Actions
  startGame: () => void;
  throwKnife: (angle: number) => void;
  hitApple: (appleId: string) => void;
  spendApples: (amount: number) => void;
  gameOver: () => void;
  nextLevel: () => void;
  restart: () => void;
  updateRotation: (delta: number) => number;
  loadHighScore: () => void;
  saveHighScore: () => void;
}

// Helper function to generate apples for a stage
const generateApples = (stage: number): Apple[] => {
  const isBoss = stage % 5 === 0;
  const appleCount = isBoss ? 3 : Math.min(Math.floor(stage / 3) + 1, 3);
  
  const apples: Apple[] = [];
  for (let i = 0; i < appleCount; i++) {
    apples.push({
      id: `apple-${stage}-${i}`,
      angle: (Math.PI * 2 / appleCount) * i + Math.random() * 0.5,
      distance: 1.2,
      hit: false
    });
  }
  return apples;
};

// Helper function to calculate knives per stage
const getKnivesForStage = (stage: number): number => {
  if (stage <= 2) return 7;
  if (stage <= 5) return 8;
  if (stage <= 10) return 9;
  if (stage <= 15) return 10;
  return Math.min(12, 10 + Math.floor((stage - 15) / 5));
};

// Helper function to get rotation speed with variation
const getRotationSpeed = (stage: number): number => {
  const isBoss = stage % 5 === 0;
  const baseSpeed = 0.8 + (stage * 0.05);
  // Add some randomness for variety
  const variation = 0.8 + Math.random() * 0.4;
  return isBoss ? baseSpeed * 1.8 * variation : baseSpeed * variation;
};

// Load high score from localStorage - guard against SSR
const loadHighScore = (): number => {
  if (typeof window === 'undefined') return 0;
  try {
    const saved = localStorage.getItem('knifeHitHighScore');
    return saved ? parseInt(saved, 10) : 0;
  } catch {
    return 0;
  }
};

// Save high score to localStorage - guard against SSR
const saveHighScore = (score: number): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem('knifeHitHighScore', score.toString());
  } catch {
    console.log('Failed to save high score');
  }
};

// Load totalApples from localStorage
const loadTotalApples = (): number => {
  if (typeof window === 'undefined') return 0;
  try {
    const saved = localStorage.getItem('knifeHitTotalApples');
    return saved ? parseInt(saved, 10) : 0;
  } catch {
    return 0;
  }
};

// Save totalApples to localStorage
const saveTotalApples = (apples: number): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem('knifeHitTotalApples', apples.toString());
  } catch {
    console.log('Failed to save total apples');
  }
};

export const useKnifeHit = create<KnifeHitState>()(
  subscribeWithSelector((set, get) => ({
    phase: "menu",
    currentStage: 1,
    knivesPerStage: 7,
    knivesRemaining: 7,
    stuckKnives: [],
    apples: generateApples(1),
    score: 0,
    highScore: loadHighScore(),
    rotationSpeed: 0.8,
    rotationDirection: 1,
    isBossStage: false,
    totalApples: loadTotalApples(),
    rotationPattern: 'steady',
    patternTimer: 0,
    
    startGame: () => {
      const stage = 1;
      const knivesCount = getKnivesForStage(stage);
      
      set({
        phase: "playing",
        currentStage: stage,
        knivesPerStage: knivesCount,
        knivesRemaining: knivesCount,
        stuckKnives: [],
        apples: generateApples(stage),
        score: 0,
        rotationSpeed: getRotationSpeed(stage),
        rotationDirection: 1,
        isBossStage: false
      });
      
      console.log("Game started! Stage 1");
    },
    
    throwKnife: (angle: number) => {
      const state = get();
      
      if (state.phase !== "playing" || state.knivesRemaining <= 0) {
        return;
      }
      
      // Add knife to stuck knives
      const newKnife: StuckKnife = {
        id: `knife-${Date.now()}-${Math.random()}`,
        angle: angle,
        distance: 1.0
      };
      
      const newKnivesRemaining = state.knivesRemaining - 1;
      const newStuckKnives = [...state.stuckKnives, newKnife];
      
      console.log(`Knife thrown at angle ${(angle * 180 / Math.PI).toFixed(1)}°, ${newKnivesRemaining} remaining`);
      
      // Check if level is complete
      if (newKnivesRemaining === 0) {
        set({
          stuckKnives: newStuckKnives,
          knivesRemaining: newKnivesRemaining,
          phase: "level_complete"
        });
        console.log("Level complete!");
      } else {
        set({
          stuckKnives: newStuckKnives,
          knivesRemaining: newKnivesRemaining
        });
      }
    },
    
    hitApple: (appleId: string) => {
      const state = get();
      const updatedApples = state.apples.map(apple => 
        apple.id === appleId ? { ...apple, hit: true } : apple
      );
      
      const applePoints = state.isBossStage ? 15 : 10;
      const newScore = state.score + applePoints;
      const newTotalApples = state.totalApples + 1;
      
      set({
        apples: updatedApples,
        score: newScore,
        totalApples: newTotalApples
      });
      
      // Persist totalApples
      saveTotalApples(newTotalApples);
      
      console.log(`Apple hit! +${applePoints} points. Total score: ${newScore}, Total apples: ${newTotalApples}`);
    },
    
    spendApples: (amount: number) => {
      const state = get();
      const newTotalApples = Math.max(0, state.totalApples - amount);
      set({ totalApples: newTotalApples });
      
      // Persist totalApples
      saveTotalApples(newTotalApples);
      
      console.log(`Spent ${amount} apples. Remaining: ${newTotalApples}`);
    },
    
    gameOver: () => {
      const state = get();
      console.log("Game Over!");
      
      // Update high score if needed
      if (state.score > state.highScore) {
        saveHighScore(state.score);
        set({ highScore: state.score });
        console.log("New high score:", state.score);
      }
      
      set({ phase: "game_over" });
    },
    
    nextLevel: () => {
      const state = get();
      const nextStage = state.currentStage + 1;
      const knivesCount = getKnivesForStage(nextStage);
      const isBoss = nextStage % 5 === 0;
      
      console.log(`Advancing to stage ${nextStage}${isBoss ? " (BOSS)" : ""}`);
      
      set({
        phase: "playing",
        currentStage: nextStage,
        knivesPerStage: knivesCount,
        knivesRemaining: knivesCount,
        stuckKnives: [],
        apples: generateApples(nextStage),
        rotationSpeed: getRotationSpeed(nextStage),
        rotationDirection: Math.random() > 0.5 ? 1 : -1,
        isBossStage: isBoss
      });
    },
    
    restart: () => {
      console.log("Restarting game...");
      get().startGame();
    },
    
    updateRotation: (delta: number) => {
      const state = get();
      const newTimer = state.patternTimer + delta;
      
      // Pattern changes every 3-5 seconds for variety
      const patternDuration = 3 + (state.currentStage % 3);
      
      // Check if we need to switch pattern
      if (newTimer > patternDuration) {
        // Choose new pattern based on stage difficulty
        const patterns: Array<'steady' | 'accelerating' | 'decelerating' | 'pause' | 'reverse'> = 
          ['steady', 'accelerating', 'decelerating'];
        
        // Add more complex patterns for higher stages
        if (state.currentStage > 3) {
          patterns.push('pause', 'reverse');
        }
        
        const newPattern = patterns[Math.floor(Math.random() * patterns.length)];
        
        // Reverse direction sometimes (30% chance)
        const newDirection = Math.random() < 0.3 ? -state.rotationDirection : state.rotationDirection;
        
        set({ 
          rotationPattern: newPattern, 
          patternTimer: 0,
          rotationDirection: newDirection
        });
      } else {
        set({ patternTimer: newTimer });
      }
      
      // Apply pattern effects
      let speedMultiplier = 1;
      const progress = state.patternTimer / patternDuration;
      
      switch (state.rotationPattern) {
        case 'accelerating':
          speedMultiplier = 0.7 + progress * 0.8; // 0.7 to 1.5
          break;
        case 'decelerating':
          speedMultiplier = 1.5 - progress * 0.8; // 1.5 to 0.7
          break;
        case 'pause':
          // Pause for first 0.7s then resume faster
          speedMultiplier = progress < 0.3 ? 0.1 : 1.3;
          break;
        case 'reverse':
          // Quick direction reversals within the pattern
          speedMultiplier = Math.sin(state.patternTimer * 2.5) > 0 ? 1.2 : -0.8;
          break;
        case 'steady':
        default:
          speedMultiplier = 1;
          break;
      }
      
      return state.rotationSpeed * state.rotationDirection * speedMultiplier * delta;
    },
    
    loadHighScore: () => {
      set({ highScore: loadHighScore() });
    },
    
    saveHighScore: () => {
      const state = get();
      if (state.score > state.highScore) {
        saveHighScore(state.score);
        set({ highScore: state.score });
      }
    }
  }))
);
