"use client";

import { Billboard, Html } from "@react-three/drei";
import { GravestoneProps } from "@/types/grove";

interface GravestoneLabelProps {
  stone: GravestoneProps;
}

export function GravestoneLabel({ stone }: GravestoneLabelProps) {
  return (
    <Billboard position={[stone.position[0], 4.4 * stone.scale, stone.position[2]]}>
      <Html transform sprite distanceFactor={16}>
        <div className="rounded-2xl border border-white/10 bg-black/55 px-3 py-2 text-center font-mono text-[11px] text-white shadow-lg backdrop-blur-md">
          <div>{stone.repoName}</div>
          <div className="mt-1 text-[10px] text-white/60">{stone.epitaph}</div>
        </div>
      </Html>
    </Billboard>
  );
}
