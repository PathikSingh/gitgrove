"use client";

import { Billboard, Html } from "@react-three/drei";
import { TreeProps } from "@/types/grove";

interface TreeLabelProps {
  tree: TreeProps;
}

export function TreeLabel({ tree }: TreeLabelProps) {
  return (
    <Billboard position={[tree.position[0], tree.trunkHeight + tree.canopyRadius * 1.9, tree.position[2]]}>
      <Html transform sprite distanceFactor={16}>
        <div className="rounded-full border border-white/10 bg-black/50 px-3 py-2 text-center font-mono text-[11px] text-white shadow-lg backdrop-blur-md">
          <div>{tree.repoName}</div>
          <div className="mt-1 text-[10px] text-white/65">
            {tree.stars} stars · {tree.language ?? "Unknown"}
          </div>
        </div>
      </Html>
    </Billboard>
  );
}
