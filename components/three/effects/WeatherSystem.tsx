"use client";

import { Sparkles } from "@react-three/drei";
import { WeatherData } from "@/types/grove";

interface WeatherSystemProps {
  data: WeatherData;
}

export function WeatherSystem({ data }: WeatherSystemProps) {
  if (data.mood === "storm") {
    return (
      <group>
        <Sparkles count={80} scale={[90, 14, 140]} size={6} speed={1.2} color="#8ea6c3" />
        <fog attach="fog" args={["#081019", 40, 200]} />
      </group>
    );
  }

  if (data.mood === "mist") {
    return (
      <group>
        <Sparkles count={65} scale={[85, 10, 135]} size={8} speed={0.35} color="#b7c3ce" />
        <fog attach="fog" args={["#0b141d", 55, 180]} />
      </group>
    );
  }

  return <Sparkles count={data.fireflyCount} scale={[110, 18, 160]} size={4} speed={0.22} color="#ffe59c" />;
}
