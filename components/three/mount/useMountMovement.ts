"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { Euler, Vector3 } from "three";
import { useMountStore } from "@/store/useMountStore";

const TURN_SPEED = 0.03;
const MOVE_SPEED = 0.22;

export function useMountMovement() {
  const keys = useRef<Record<string, boolean>>({});
  const dragActive = useRef(false);
  const turnDelta = useRef(0);
  const velocity = useRef(new Vector3());
  const { gl } = useThree();

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      keys.current[event.key.toLowerCase()] = true;
    }

    function onKeyUp(event: KeyboardEvent) {
      keys.current[event.key.toLowerCase()] = false;
    }

    function onMouseDown() {
      dragActive.current = true;
    }

    function onMouseUp() {
      dragActive.current = false;
    }

    function onMouseMove(event: MouseEvent) {
      if (!dragActive.current) return;
      turnDelta.current += event.movementX * 0.0024;
    }

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    gl.domElement.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("mousemove", onMouseMove);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      gl.domElement.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, [gl.domElement]);

  useFrame(() => {
    const mount = useMountStore.getState();
    if (!mount.canMove) return;

    let rotationY = mount.rotationY - turnDelta.current;
    turnDelta.current *= 0.65;

    if (keys.current.a) rotationY += TURN_SPEED;
    if (keys.current.d) rotationY -= TURN_SPEED;

    const direction = new Vector3(0, 0, 0);
    if (keys.current.w) direction.z += 1;
    if (keys.current.s) direction.z -= 1;

    if (direction.lengthSq() > 0) {
      direction.normalize().applyEuler(new Euler(0, rotationY, 0));
      velocity.current.lerp(direction.multiplyScalar(MOVE_SPEED), 0.2);
    } else {
      velocity.current.multiplyScalar(0.82);
    }

    const nextX = Math.max(-110, Math.min(110, mount.position[0] + velocity.current.x));
    const nextZ = Math.max(-110, Math.min(110, mount.position[2] + velocity.current.z));
    useMountStore.setState({
      position: [nextX, mount.position[1], nextZ],
      rotationY,
      animationState: velocity.current.lengthSq() > 0.003 ? "walk" : "idle",
    });
  });
}
