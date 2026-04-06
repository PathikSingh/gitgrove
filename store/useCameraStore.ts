import { create } from "zustand";

type CameraMode = "cinematic" | "follow";

interface CameraState {
  mode: CameraMode;
  cinematicStartedAt: number | null;
  setMode: (mode: CameraMode) => void;
  startCinematic: () => void;
}

export const useCameraStore = create<CameraState>((set) => ({
  mode: "cinematic",
  cinematicStartedAt: null,
  setMode: (mode) => set({ mode }),
  startCinematic: () => set({ cinematicStartedAt: Date.now(), mode: "cinematic" }),
}));
