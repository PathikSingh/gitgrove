"use client";

import { TreeProps } from "@/types/grove";
import { TreeInstanced } from "../objects/TreeInstanced";

interface ForestSectionProps {
  trees: TreeProps[];
}

export function ForestSection({ trees }: ForestSectionProps) {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, 0, 42]}>
        <circleGeometry args={[105, 64]} />
        <meshStandardMaterial color="#0f2a1d" />
      </mesh>
      <TreeInstanced trees={trees} />
    </group>
  );
}
