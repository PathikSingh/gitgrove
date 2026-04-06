"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import { Euler, Vector3 } from "three";
import { useCameraStore } from "@/store/useCameraStore";
import { useMountStore } from "@/store/useMountStore";

const CAMERA_OFFSET = new Vector3(0, 5, -12);
const LOOK_OFFSET = new Vector3(0, 2.5, 1.8);

export function ThirdPersonCamera() {
  const { camera } = useThree();
  const currentLookAt = useRef(new Vector3());
  const currentPos = useRef(new Vector3());
  const mode = useCameraStore((state) => state.mode);

  useFrame(() => {
    if (mode !== "follow") return;

    const { position, rotationY } = useMountStore.getState();
    const offset = CAMERA_OFFSET.clone().applyEuler(new Euler(0, rotationY, 0));
    const targetCamPos = new Vector3(position[0] + offset.x, position[1] + offset.y, position[2] + offset.z);
    const targetLookAt = new Vector3(position[0] + LOOK_OFFSET.x, position[1] + LOOK_OFFSET.y, position[2] + LOOK_OFFSET.z);

    currentPos.current.lerp(targetCamPos, 0.06);
    currentLookAt.current.lerp(targetLookAt, 0.12);

    camera.position.copy(currentPos.current);
    camera.lookAt(currentLookAt.current);
  });

  return null;
}
