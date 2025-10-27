import { create } from "zustand";

export interface KnifeDesign {
  id: string;
  name: string;
  cost: number;
  unlocked: boolean;
  bladeColor: string;
  handleColor: string;
}

interface KnivesState {
  knives: KnifeDesign[];
  currentKnifeId: string;
  unlockKnife: (id: string) => void;
  selectKnife: (id: string) => void;
  getCurrentKnife: () => KnifeDesign;
  loadKnives: () => void;
  saveKnives: () => void;
}

const defaultKnives: KnifeDesign[] = [
  { id: "classic", name: "Classic", cost: 0, unlocked: true, bladeColor: "#C0C0C0", handleColor: "#2C1810" },
  { id: "golden", name: "Golden", cost: 50, unlocked: false, bladeColor: "#FFD700", handleColor: "#8B4513" },
  { id: "ruby", name: "Ruby", cost: 100, unlocked: false, bladeColor: "#FF0000", handleColor: "#4B0000" },
  { id: "emerald", name: "Emerald", cost: 150, unlocked: false, bladeColor: "#50C878", handleColor: "#0B4F00" },
  { id: "sapphire", name: "Sapphire", cost: 200, unlocked: false, bladeColor: "#0F52BA", handleColor: "#000080" },
  { id: "amethyst", name: "Amethyst", cost: 250, unlocked: false, bladeColor: "#9966CC", handleColor: "#4B0082" },
  { id: "obsidian", name: "Obsidian", cost: 300, unlocked: false, bladeColor: "#1C1C1C", handleColor: "#000000" },
  { id: "crystal", name: "Crystal", cost: 350, unlocked: false, bladeColor: "#E0FFFF", handleColor: "#B0E0E6" },
];

// Load from localStorage
const loadKnivesData = (): { knives: KnifeDesign[]; currentId: string } => {
  try {
    const saved = localStorage.getItem('knifeHitKnives');
    if (saved) {
      const data = JSON.parse(saved);
      return { knives: data.knives || defaultKnives, currentId: data.currentId || "classic" };
    }
  } catch {}
  return { knives: defaultKnives, currentId: "classic" };
};

// Save to localStorage
const saveKnivesData = (knives: KnifeDesign[], currentId: string): void => {
  try {
    localStorage.setItem('knifeHitKnives', JSON.stringify({ knives, currentId }));
  } catch {
    console.log('Failed to save knives data');
  }
};

export const useKnives = create<KnivesState>((set, get) => {
  const initial = loadKnivesData();
  
  return {
    knives: initial.knives,
    currentKnifeId: initial.currentId,
    
    unlockKnife: (id: string) => {
      const state = get();
      const updatedKnives = state.knives.map(knife =>
        knife.id === id ? { ...knife, unlocked: true } : knife
      );
      set({ knives: updatedKnives });
      saveKnivesData(updatedKnives, state.currentKnifeId);
    },
    
    selectKnife: (id: string) => {
      const state = get();
      const knife = state.knives.find(k => k.id === id);
      if (knife && knife.unlocked) {
        set({ currentKnifeId: id });
        saveKnivesData(state.knives, id);
      }
    },
    
    getCurrentKnife: () => {
      const state = get();
      return state.knives.find(k => k.id === state.currentKnifeId) || state.knives[0];
    },
    
    loadKnives: () => {
      const data = loadKnivesData();
      set({ knives: data.knives, currentKnifeId: data.currentId });
    },
    
    saveKnives: () => {
      const state = get();
      saveKnivesData(state.knives, state.currentKnifeId);
    }
  };
});
