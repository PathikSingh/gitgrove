"use client";

import { GravestoneProps } from "@/types/grove";
import { GravestoneInstanced } from "../objects/GravestoneInstanced";

interface GraveyardSectionProps {
  stones: GravestoneProps[];
}

export function GraveyardSection({ stones }: GraveyardSectionProps) {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, 0, -42]}>
        <circleGeometry args={[102, 64]} />
        <meshStandardMaterial color="#111920" />
      </mesh>
      <GravestoneInstanced stones={stones} />
    </group>
  );
}
