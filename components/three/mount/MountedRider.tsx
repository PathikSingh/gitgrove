"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { Group } from "three";
import { useMountMovement } from "./useMountMovement";
import { useMountStore } from "@/store/useMountStore";
import { getMountVisual } from "./MountSelector";

export function MountedRider() {
  const groupRef = useRef<Group>(null);
  const mountType = useMountStore((state) => state.mountType);
  const isVisible = useMountStore((state) => state.isVisible);
  const animationState = useMountStore((state) => state.animationState);
  const visual = useMemo(() => getMountVisual(mountType), [mountType]);

  useMountMovement();

  useFrame((state) => {
    if (!groupRef.current) return;
    const mount = useMountStore.getState();
    const bob = animationState === "walk" ? Math.sin(state.clock.elapsedTime * 6) * 0.06 : 0;
    groupRef.current.position.set(mount.position[0], 0.8 + bob, mount.position[2]);
    groupRef.current.rotation.y = mount.rotationY;
  });

  if (!isVisible) return null;

  return (
    <group ref={groupRef}>
      <mesh position={[0, 1.2, 0]}>
        <capsuleGeometry args={[0.85, 1.9, 6, 12]} />
        <meshStandardMaterial color={visual.body} />
      </mesh>
      <mesh position={[0, 1.55, 1.25]}>
        <sphereGeometry args={[0.48, 16, 16]} />
        <meshStandardMaterial color={visual.body} />
      </mesh>
      <mesh position={[0, 2.45, 0]}>
        <capsuleGeometry args={[0.32, 0.85, 4, 10]} />
        <meshStandardMaterial color="#d7dbe0" />
      </mesh>
      <mesh position={[0, 3.1, 0]}>
        <sphereGeometry args={[0.28, 12, 12]} />
        <meshStandardMaterial color="#efdfcf" />
      </mesh>
      {[-0.45, 0.45].map((offset) => (
        <mesh key={`leg-${offset}`} position={[offset, 0.35, 0.5]}>
          <capsuleGeometry args={[0.13, 1.1, 4, 8]} />
          <meshStandardMaterial color={visual.body} />
        </mesh>
      ))}
      {[-0.45, 0.45].map((offset) => (
        <mesh key={`hind-${offset}`} position={[offset, 0.35, -0.6]}>
          <capsuleGeometry args={[0.13, 1.1, 4, 8]} />
          <meshStandardMaterial color={visual.body} />
        </mesh>
      ))}
      {visual.ears ? (
        <>
          <mesh position={[-0.18, 2.07, 1.52]} rotation={[0.2, 0, 0.2]}>
            <coneGeometry args={[0.1, 0.35, 6]} />
            <meshStandardMaterial color={visual.accent} />
          </mesh>
          <mesh position={[0.18, 2.07, 1.52]} rotation={[0.2, 0, -0.2]}>
            <coneGeometry args={[0.1, 0.35, 6]} />
            <meshStandardMaterial color={visual.accent} />
          </mesh>
        </>
      ) : null}
      {visual.horns ? (
        <>
          <mesh position={[-0.22, 1.95, 1.3]} rotation={[0.7, 0, 0.15]}>
            <cylinderGeometry args={[0.03, 0.07, 0.75, 6]} />
            <meshStandardMaterial color={visual.accent} />
          </mesh>
          <mesh position={[0.22, 1.95, 1.3]} rotation={[0.7, 0, -0.15]}>
            <cylinderGeometry args={[0.03, 0.07, 0.75, 6]} />
            <meshStandardMaterial color={visual.accent} />
          </mesh>
        </>
      ) : null}
      <mesh position={[0, 1.45, -1.45]} rotation={[0.1, 0, 0]}>
        <cylinderGeometry args={[0.06, 0.12, 0.95 * visual.tailScale, 6]} />
        <meshStandardMaterial color={visual.accent} />
      </mesh>
      <mesh position={[0, 1.7, 0]}>
        <boxGeometry args={[0.9, 0.08, 1.4]} />
        <meshStandardMaterial color="#40342d" />
      </mesh>
    </group>
  );
}
