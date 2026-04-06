import { create } from "zustand";

interface UIState {
  focusedRepoId: number | null;
  hoveredRepoId: number | null;
  visibleLabelIds: number[];
  showControlsHint: boolean;
  setFocusedRepoId: (repoId: number | null) => void;
  setHoveredRepoId: (repoId: number | null) => void;
  setVisibleLabelIds: (ids: number[]) => void;
  dismissControlsHint: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  focusedRepoId: null,
  hoveredRepoId: null,
  visibleLabelIds: [],
  showControlsHint: true,
  setFocusedRepoId: (focusedRepoId) => set({ focusedRepoId }),
  setHoveredRepoId: (hoveredRepoId) => set({ hoveredRepoId }),
  setVisibleLabelIds: (visibleLabelIds) => set({ visibleLabelIds }),
  dismissControlsHint: () => set({ showControlsHint: false }),
}));
