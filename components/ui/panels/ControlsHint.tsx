"use client";

import { useUIStore } from "@/store/useUIStore";

export function ControlsHint() {
  const showControlsHint = useUIStore((state) => state.showControlsHint);
  const dismissControlsHint = useUIStore((state) => state.dismissControlsHint);

  if (!showControlsHint) return null;

  return (
    <button
      type="button"
      onClick={dismissControlsHint}
      className="glass-panel absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-4 rounded-full px-4 py-3 text-left text-xs text-foreground/75"
    >
      <span className="font-mono uppercase tracking-[0.24em] text-forest-bright/80">Ride</span>
      <span>WASD to move, drag to look, click the minimap to teleport.</span>
    </button>
  );
}
