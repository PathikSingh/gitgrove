"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { GravestoneProps, TreeProps } from "@/types/grove";
import { useMountStore } from "@/store/useMountStore";
import { useUIStore } from "@/store/useUIStore";
import { TreeLabel } from "./TreeLabel";
import { GravestoneLabel } from "./GravestoneLabel";

interface ProximityLabelSystemProps {
  trees: TreeProps[];
  stones: GravestoneProps[];
}

export function ProximityLabelSystem({ trees, stones }: ProximityLabelSystemProps) {
  const frameCounter = useRef(0);
  const visibleLabelIds = useUIStore((state) => state.visibleLabelIds);

  useFrame(() => {
    frameCounter.current += 1;
    if (frameCounter.current % 3 !== 0) return;

    const [x, , z] = useMountStore.getState().position;
    const nearby = [...trees, ...stones]
      .map((item) => ({
        repoId: item.repoId,
        distance: Math.hypot(item.position[0] - x, item.position[2] - z),
      }))
      .filter((item) => item.distance < 25)
      .sort((left, right) => left.distance - right.distance)
      .slice(0, 8)
      .map((item) => item.repoId);

    const current = useUIStore.getState().visibleLabelIds;
    if (nearby.length !== current.length || nearby.some((repoId, index) => repoId !== current[index])) {
      useUIStore.getState().setVisibleLabelIds(nearby);
    }
  });

  return (
    <>
      {trees.filter((tree) => visibleLabelIds.includes(tree.repoId)).map((tree) => (
        <TreeLabel key={tree.repoId} tree={tree} />
      ))}
      {stones.filter((stone) => visibleLabelIds.includes(stone.repoId)).map((stone) => (
        <GravestoneLabel key={stone.repoId} stone={stone} />
      ))}
    </>
  );
}
