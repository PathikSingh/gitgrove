"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { Color, InstancedMesh, Object3D } from "three";
import { GravestoneProps } from "@/types/grove";

interface GravestoneInstancedProps {
  stones: GravestoneProps[];
}

export function GravestoneInstanced({ stones }: GravestoneInstancedProps) {
  const bodyRef = useRef<InstancedMesh>(null);
  const headRef = useRef<InstancedMesh>(null);
  const dummy = useMemo(() => new Object3D(), []);

  useLayoutEffect(() => {
    const bodyMesh = bodyRef.current;
    const headMesh = headRef.current;
    if (!bodyMesh || !headMesh) return;

    stones.forEach((stone, index) => {
      dummy.position.set(stone.position[0], 1.25 * stone.scale, stone.position[2]);
      dummy.scale.set(1.2 * stone.scale, 2.5 * stone.scale, 0.5 * stone.scale);
      dummy.updateMatrix();
      bodyMesh.setMatrixAt(index, dummy.matrix);
      bodyMesh.setColorAt(index, new Color(stone.stoneColor));

      dummy.position.set(stone.position[0], 2.7 * stone.scale, stone.position[2]);
      dummy.scale.set(1.2 * stone.scale, 1.2 * stone.scale, 0.5 * stone.scale);
      dummy.updateMatrix();
      headMesh.setMatrixAt(index, dummy.matrix);
      headMesh.setColorAt(index, new Color(stone.stoneColor));
    });

    bodyMesh.instanceMatrix.needsUpdate = true;
    headMesh.instanceMatrix.needsUpdate = true;
    if (bodyMesh.instanceColor) bodyMesh.instanceColor.needsUpdate = true;
    if (headMesh.instanceColor) headMesh.instanceColor.needsUpdate = true;
  }, [dummy, stones]);

  return (
    <group>
      <instancedMesh ref={bodyRef} args={[undefined, undefined, stones.length]} receiveShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial roughness={1} metalness={0.05} />
      </instancedMesh>
      <instancedMesh ref={headRef} args={[undefined, undefined, stones.length]} receiveShadow>
        <capsuleGeometry args={[0.5, 0.4, 4, 8]} />
        <meshStandardMaterial roughness={1} metalness={0.05} />
      </instancedMesh>
    </group>
  );
}
