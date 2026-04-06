"use client";

import { useEffect, useRef } from "react";
import { useGroveStore } from "@/store/useGroveStore";
import { useMountStore } from "@/store/useMountStore";

const MAP_SIZE = 180;
const WORLD_RADIUS = 110;

function worldToMap(value: number) {
  return ((value + WORLD_RADIUS) / (WORLD_RADIUS * 2)) * MAP_SIZE;
}

function mapToWorld(value: number) {
  return (value / MAP_SIZE) * WORLD_RADIUS * 2 - WORLD_RADIUS;
}

export function MiniMap() {
  const grove = useGroveStore((state) => state.grove);
  const teleportTo = useMountStore((state) => state.teleportTo);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    let frame = 0;

    function draw() {
      frame = requestAnimationFrame(draw);
      if (!canvasRef.current || !grove) return;

      const context = canvasRef.current.getContext("2d");
      if (!context) return;

      const mount = useMountStore.getState();
      context.clearRect(0, 0, MAP_SIZE, MAP_SIZE);
      context.fillStyle = "rgba(7, 18, 30, 0.85)";
      context.fillRect(0, 0, MAP_SIZE, MAP_SIZE);

      context.strokeStyle = "rgba(255,255,255,0.08)";
      context.strokeRect(0, 0, MAP_SIZE, MAP_SIZE);

      for (const tree of grove.forestTrees) {
        context.fillStyle = tree.canopyColor;
        context.beginPath();
        context.arc(worldToMap(tree.position[0]), worldToMap(tree.position[2]), 2.5, 0, Math.PI * 2);
        context.fill();
      }

      for (const stone of grove.graveyardStones) {
        context.fillStyle = stone.stoneColor;
        context.fillRect(worldToMap(stone.position[0]) - 1.5, worldToMap(stone.position[2]) - 1.5, 3, 3);
      }

      context.fillStyle = "#f5e8c5";
      context.beginPath();
      context.arc(worldToMap(mount.position[0]), worldToMap(mount.position[2]), 4, 0, Math.PI * 2);
      context.fill();
    }

    draw();
    return () => cancelAnimationFrame(frame);
  }, [grove]);

  if (!grove) return null;

  return (
    <div className="glass-panel absolute bottom-6 left-6 z-20 rounded-[1.4rem] p-3">
      <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.28em] text-forest-bright/70">Minimap</p>
      <canvas
        ref={canvasRef}
        width={MAP_SIZE}
        height={MAP_SIZE}
        className="cursor-crosshair rounded-xl"
        onClick={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          const x = event.clientX - rect.left;
          const y = event.clientY - rect.top;
          teleportTo([mapToWorld(x), 0, mapToWorld(y)]);
        }}
      />
    </div>
  );
}
