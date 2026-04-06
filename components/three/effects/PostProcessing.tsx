"use client";

import { EffectComposer, Bloom, Noise, Vignette } from "@react-three/postprocessing";

export function PostProcessing() {
  return (
    <EffectComposer>
      <Bloom mipmapBlur intensity={0.45} luminanceThreshold={0.3} />
      <Noise premultiply opacity={0.02} />
      <Vignette darkness={0.35} offset={0.24} />
    </EffectComposer>
  );
}
