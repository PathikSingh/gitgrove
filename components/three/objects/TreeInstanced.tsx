"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { Color, InstancedMesh, Object3D } from "three";
import { TreeProps } from "@/types/grove";

interface TreeInstancedProps {
  trees: TreeProps[];
}

export function TreeInstanced({ trees }: TreeInstancedProps) {
  const trunkRef = useRef<InstancedMesh>(null);
  const canopyRef = useRef<InstancedMesh>(null);
  const canopyTopRef = useRef<InstancedMesh>(null);
  const dummy = useMemo(() => new Object3D(), []);

  useLayoutEffect(() => {
    const trunkMesh = trunkRef.current;
    const canopyMesh = canopyRef.current;
    const canopyTopMesh = canopyTopRef.current;
    if (!trunkMesh || !canopyMesh || !canopyTopMesh) return;

    trees.forEach((tree, index) => {
      dummy.position.set(tree.position[0], tree.trunkHeight * 0.5, tree.position[2]);
      dummy.scale.set(tree.trunkRadius, tree.trunkHeight, tree.trunkRadius);
      dummy.updateMatrix();
      trunkMesh.setMatrixAt(index, dummy.matrix);
      trunkMesh.setColorAt(index, new Color("#5a3c26"));

      dummy.position.set(tree.position[0], tree.trunkHeight + tree.canopyRadius * 0.55, tree.position[2]);
      dummy.scale.set(tree.canopyRadius, tree.canopyRadius * 1.25, tree.canopyRadius);
      dummy.updateMatrix();
      canopyMesh.setMatrixAt(index, dummy.matrix);
      canopyMesh.setColorAt(index, new Color(tree.canopyColor));

      dummy.position.set(tree.position[0], tree.trunkHeight + tree.canopyRadius * 1.2, tree.position[2]);
      dummy.scale.set(tree.canopyRadius * 0.82, tree.canopyRadius * 0.9, tree.canopyRadius * 0.82);
      dummy.updateMatrix();
      canopyTopMesh.setMatrixAt(index, dummy.matrix);
      canopyTopMesh.setColorAt(index, new Color(tree.glowColor));
    });

    trunkMesh.instanceMatrix.needsUpdate = true;
    canopyMesh.instanceMatrix.needsUpdate = true;
    canopyTopMesh.instanceMatrix.needsUpdate = true;

    if (trunkMesh.instanceColor) trunkMesh.instanceColor.needsUpdate = true;
    if (canopyMesh.instanceColor) canopyMesh.instanceColor.needsUpdate = true;
    if (canopyTopMesh.instanceColor) canopyTopMesh.instanceColor.needsUpdate = true;
  }, [dummy, trees]);

  return (
    <group>
      <instancedMesh ref={trunkRef} args={[undefined, undefined, trees.length]} receiveShadow>
        <cylinderGeometry args={[1, 1, 1, 8]} />
        <meshStandardMaterial roughness={0.98} metalness={0.02} />
      </instancedMesh>
      <instancedMesh ref={canopyRef} args={[undefined, undefined, trees.length]} receiveShadow>
        <coneGeometry args={[1, 1, 8]} />
        <meshStandardMaterial roughness={0.9} metalness={0.02} />
      </instancedMesh>
      <instancedMesh ref={canopyTopRef} args={[undefined, undefined, trees.length]} receiveShadow>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial roughness={0.8} metalness={0.04} emissive="#16361f" emissiveIntensity={0.28} />
      </instancedMesh>
    </group>
  );
}
