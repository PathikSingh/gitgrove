"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useMemo } from "react";
import { Vector3 } from "three";
import { lerp } from "@/lib/utils/math";
import { useCameraStore } from "@/store/useCameraStore";
import { useMountStore } from "@/store/useMountStore";

export function CinematicCamera() {
  const { camera } = useThree();
  const startedAt = useCameraStore((state) => state.cinematicStartedAt);
  const start = useMemo(() => startedAt ?? Date.now(), [startedAt]);

  useFrame(() => {
    const progress = Math.min((Date.now() - start) / 6200, 1);
    const mount = useMountStore.getState();
    const from = new Vector3(0, 82, 10);
    const mid = new Vector3(0, 24, 36);
    const to = new Vector3(mount.position[0], 8, mount.position[2] - 16);
    const current = progress < 0.55 ? from.lerp(mid, progress / 0.55) : mid.lerp(to, (progress - 0.55) / 0.45);

    camera.position.set(current.x, current.y, current.z);
    camera.lookAt(0, lerp(0, 4, progress), 16);
  });

  return null;
}
