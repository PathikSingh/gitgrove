"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { Vector3 } from "three";
import { useGroveStore } from "@/store/useGroveStore";
import { useUIStore } from "@/store/useUIStore";

export function GazeDetector() {
  const { camera } = useThree();
  const direction = new Vector3();
  const toItem = new Vector3();

  useFrame(() => {
    const grove = useGroveStore.getState().grove;
    if (!grove) return;

    camera.getWorldDirection(direction);
    let bestMatch: { repoId: number; score: number } | null = null;

    for (const item of [...grove.forestTrees, ...grove.graveyardStones]) {
      toItem.set(
        item.position[0] - camera.position.x,
        1.5 - camera.position.y,
        item.position[2] - camera.position.z,
      );
      const distance = toItem.length();
      if (distance > 32) continue;

      const alignment = direction.dot(toItem.normalize());
      if (alignment > 0.992 && (!bestMatch || alignment > bestMatch.score)) {
        bestMatch = { repoId: item.repoId, score: alignment };
      }
    }

    useUIStore.getState().setFocusedRepoId(bestMatch?.repoId ?? null);
  });

  return null;
}
