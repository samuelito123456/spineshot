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
  { id: "classic", name: "Classic", cost: 0, unlocked: true, bladeColor: "#D3D3D3", handleColor: "#FF6B35" },
  { id: "shadow", name: "Shadow", cost: 50, unlocked: false, bladeColor: "#4A4A4A", handleColor: "#8B4513" },
  { id: "crimson", name: "Crimson", cost: 100, unlocked: false, bladeColor: "#C0C0C0", handleColor: "#DC143C" },
  { id: "royal", name: "Royal", cost: 150, unlocked: false, bladeColor: "#B8B8B8", handleColor: "#4169E1" },
  { id: "emerald", name: "Emerald", cost: 200, unlocked: false, bladeColor: "#A9A9A9", handleColor: "#2E8B57" },
  { id: "golden", name: "Golden", cost: 250, unlocked: false, bladeColor: "#FFD700", handleColor: "#DAA520" },
  { id: "amethyst", name: "Amethyst", cost: 300, unlocked: false, bladeColor: "#E6E6FA", handleColor: "#9370DB" },
  { id: "azure", name: "Azure", cost: 350, unlocked: false, bladeColor: "#87CEEB", handleColor: "#1E90FF" },
  { id: "jade", name: "Jade", cost: 400, unlocked: false, bladeColor: "#98FB98", handleColor: "#00A86B" },
  { id: "ruby", name: "Ruby", cost: 450, unlocked: false, bladeColor: "#FFB6C1", handleColor: "#E0115F" },
  { id: "obsidian", name: "Obsidian", cost: 500, unlocked: false, bladeColor: "#2F4F4F", handleColor: "#000000" },
  { id: "pearl", name: "Pearl", cost: 550, unlocked: false, bladeColor: "#F0F8FF", handleColor: "#FFE4E1" },
  { id: "copper", name: "Copper", cost: 600, unlocked: false, bladeColor: "#B87333", handleColor: "#CD7F32" },
  { id: "citrine", name: "Citrine", cost: 650, unlocked: false, bladeColor: "#FFF8DC", handleColor: "#FFD700" },
  { id: "turquoise", name: "Turquoise", cost: 700, unlocked: false, bladeColor: "#40E0D0", handleColor: "#00CED1" },
  { id: "onyx", name: "Onyx", cost: 750, unlocked: false, bladeColor: "#353839", handleColor: "#0F0F0F" },
  { id: "coral", name: "Coral", cost: 800, unlocked: false, bladeColor: "#FF7F50", handleColor: "#FF6347" },
  { id: "violet", name: "Violet", cost: 850, unlocked: false, bladeColor: "#EE82EE", handleColor: "#8A2BE2" },
  { id: "mint", name: "Mint", cost: 900, unlocked: false, bladeColor: "#98FF98", handleColor: "#3EB489" },
  { id: "diamond", name: "Diamond", cost: 1000, unlocked: false, bladeColor: "#B9F2FF", handleColor: "#E3F9FF" },
];

// Load from localStorage
const loadKnivesData = (): { knives: KnifeDesign[]; currentId: string } => {
  if (typeof window === 'undefined') return { knives: defaultKnives, currentId: "classic" };
  
  try {
    const saved = localStorage.getItem('knifeHitKnives');
    if (saved) {
      const data = JSON.parse(saved);
      // Merge with default knives to ensure new knives are added
      const savedKnives = data.knives || [];
      const mergedKnives = defaultKnives.map(defaultKnife => {
        const saved = savedKnives.find((k: KnifeDesign) => k.id === defaultKnife.id);
        return saved ? { ...defaultKnife, unlocked: saved.unlocked } : defaultKnife;
      });
      return { knives: mergedKnives, currentId: data.currentId || "classic" };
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
