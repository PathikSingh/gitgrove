import { MountType } from "@/types/mount";

export interface MountVisual {
  body: string;
  accent: string;
  ears: boolean;
  horns: boolean;
  tailScale: number;
}

const visuals: Record<MountType, MountVisual> = {
  fox: { body: "#c9773d", accent: "#f5e9d4", ears: true, horns: false, tailScale: 1.3 },
  wolf: { body: "#71767f", accent: "#d9dde3", ears: true, horns: false, tailScale: 0.95 },
  tortoise: { body: "#62875f", accent: "#afc58d", ears: false, horns: false, tailScale: 0.3 },
  elk: { body: "#7c613d", accent: "#d0bc8e", ears: true, horns: true, tailScale: 0.6 },
  "red-panda": { body: "#b85f43", accent: "#f0d4b0", ears: true, horns: false, tailScale: 1.1 },
  bear: { body: "#6d513f", accent: "#d1b697", ears: true, horns: false, tailScale: 0.55 },
  rabbit: { body: "#ddd8d0", accent: "#f7f4ec", ears: true, horns: false, tailScale: 0.45 },
  dragon: { body: "#587a63", accent: "#a2d3a8", ears: false, horns: true, tailScale: 1.65 },
  "ghost-horse": { body: "#93a1b5", accent: "#e0ebff", ears: true, horns: false, tailScale: 0.8 },
};

export function getMountVisual(type: MountType): MountVisual {
  return visuals[type];
}
