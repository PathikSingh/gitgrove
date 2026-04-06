import { create } from "zustand";
import { MountType } from "@/types/mount";

type AnimationState = "idle" | "walk" | "gallop";

interface MountState {
  position: [number, number, number];
  rotationY: number;
  animationState: AnimationState;
  mountType: MountType;
  isVisible: boolean;
  canMove: boolean;
  setPosition: (position: [number, number, number]) => void;
  setRotationY: (rotationY: number) => void;
  setAnimationState: (state: AnimationState) => void;
  setMountType: (type: MountType) => void;
  teleportTo: (position: [number, number, number]) => void;
  show: () => void;
  hide: () => void;
  setCanMove: (value: boolean) => void;
}

export const useMountStore = create<MountState>((set) => ({
  position: [0, 0, 48],
  rotationY: Math.PI,
  animationState: "idle",
  mountType: "fox",
  isVisible: false,
  canMove: false,
  setPosition: (position) => set({ position }),
  setRotationY: (rotationY) => set({ rotationY }),
  setAnimationState: (animationState) => set({ animationState }),
  setMountType: (mountType) => set({ mountType }),
  teleportTo: (position) => set({ position }),
  show: () => set({ isVisible: true }),
  hide: () => set({ isVisible: false }),
  setCanMove: (canMove) => set({ canMove }),
}));
