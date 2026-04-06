import { create } from "zustand";
import { GroveData } from "@/types/grove";

interface GroveState {
  grove: GroveData | null;
  setGrove: (grove: GroveData) => void;
}

export const useGroveStore = create<GroveState>((set) => ({
  grove: null,
  setGrove: (grove) => set({ grove }),
}));
