"use client";

import { Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { AdaptiveDpr, AdaptiveEvents, Environment, PerformanceMonitor, Stars } from "@react-three/drei";
import { TreeProps, GravestoneProps, WeatherData } from "@/types/grove";
import { ForestSection } from "./ForestSection";
import { GraveyardSection } from "./GraveyardSection";
import { PathConnector } from "../objects/PathConnector";
import { MountedRider } from "../mount/MountedRider";
import { ThirdPersonCamera } from "../camera/CameraController";
import { CinematicCamera } from "../camera/CinematicCamera";
import { PostProcessing } from "../effects/PostProcessing";
import { ProximityLabelSystem } from "../labels/ProximityLabelSystem";
import { GazeDetector } from "../labels/GazeDetector";
import { FireflyParticles } from "../objects/FireflyParticles";
import { WeatherSystem } from "../effects/WeatherSystem";
import { MiniMap } from "@/components/ui/panels/MiniMap";

interface GroveSceneProps {
  username: string;
  forestTrees: TreeProps[];
  graveyardStones: GravestoneProps[];
  weatherData: WeatherData;
  isCinematicComplete: boolean;
}

export function GroveScene({
  forestTrees,
  graveyardStones,
  weatherData,
  isCinematicComplete,
}: GroveSceneProps) {
  const [dpr, setDpr] = useState(1.25);

  return (
    <div className="relative h-screen w-screen">
      <Canvas
        dpr={dpr}
        camera={{ position: [0, 100, 0], fov: 65, near: 0.1, far: 600 }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          alpha: false,
          preserveDrawingBuffer: true,
        }}
      >
        <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(Math.min(1.5, window.devicePixelRatio))} />
        <AdaptiveDpr pixelated />
        <AdaptiveEvents />

        <color attach="background" args={["#061018"]} />
        <ambientLight intensity={0.55} color="#fdf4e3" />
        <directionalLight
          position={[55, 80, 25]}
          intensity={1.45}
        />
        <pointLight position={[0, 6, -6]} intensity={0.35} color="#ffbc7d" />

        <Environment preset="forest" />
        <Stars radius={280} depth={80} count={2400} factor={4} fade />

        <Suspense fallback={null}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <planeGeometry args={[260, 260]} />
            <meshStandardMaterial color="#08131d" />
          </mesh>
          <ForestSection trees={forestTrees} />
          <GraveyardSection stones={graveyardStones} />
          <PathConnector />
          <MountedRider />
          <FireflyParticles count={Math.max(80, weatherData.fireflyCount)} />
          <WeatherSystem data={weatherData} />
        </Suspense>

        <ProximityLabelSystem trees={forestTrees} stones={graveyardStones} />
        <GazeDetector />
        {!isCinematicComplete ? <CinematicCamera /> : <ThirdPersonCamera />}
        <PostProcessing />
      </Canvas>
      {isCinematicComplete ? <MiniMap /> : null}
    </div>
  );
}
