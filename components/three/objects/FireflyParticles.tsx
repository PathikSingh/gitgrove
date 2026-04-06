"use client";

import { Sparkles } from "@react-three/drei";

interface FireflyParticlesProps {
  count: number;
}

export function FireflyParticles({ count }: FireflyParticlesProps) {
  return <Sparkles count={count} scale={[125, 18, 165]} size={3} speed={0.18} color="#fff3a1" />;
}
