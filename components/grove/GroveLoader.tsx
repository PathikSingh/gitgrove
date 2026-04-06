"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useState } from "react";
import { useGitHubRepos } from "@/hooks/useGitHubRepos";
import { useMobileDetect } from "@/hooks/useMobileDetect";
import { buildOptimisticGrove } from "@/lib/grove/optimistic";
import { useCameraStore } from "@/store/useCameraStore";
import { useGroveStore } from "@/store/useGroveStore";
import { useMountStore } from "@/store/useMountStore";
import { ControlsHint } from "@/components/ui/panels/ControlsHint";
import { GroveStatsPanel } from "@/components/ui/panels/GroveStatsPanel";
import { LoadingSequence } from "@/components/ui/entry/LoadingSequence";
import { MobileFallback } from "@/components/ui/layout/MobileFallback";
import { RepoInfoCard } from "@/components/ui/panels/RepoInfoCard";

const GroveScene = dynamic(() => import("@/components/three/scenes/GroveScene").then((module) => module.GroveScene), {
  ssr: false,
});

interface GroveLoaderProps {
  username: string;
}

export function GroveLoader({ username }: GroveLoaderProps) {
  const { data, error, isLoading } = useGitHubRepos(username);
  const { isMobile, hasWebGL } = useMobileDetect();
  const optimistic = useMemo(() => buildOptimisticGrove(username), [username]);
  const grove = data ?? optimistic;
  const [isCinematicComplete, setIsCinematicComplete] = useState(false);
  const setGrove = useGroveStore((state) => state.setGrove);
  const setMode = useCameraStore((state) => state.setMode);
  const startCinematic = useCameraStore((state) => state.startCinematic);
  const setMountType = useMountStore((state) => state.setMountType);
  const showMount = useMountStore((state) => state.show);
  const setCanMove = useMountStore((state) => state.setCanMove);

  useEffect(() => {
    setGrove(grove);
    setMountType(grove.mountType);
  }, [grove, setGrove, setMountType]);

  useEffect(() => {
    startCinematic();
    setMode("cinematic");
    setCanMove(false);
    const timer = window.setTimeout(() => {
      showMount();
      setMode("follow");
      setCanMove(true);
      setIsCinematicComplete(true);
    }, 6200);

    return () => window.clearTimeout(timer);
  }, [setCanMove, setMode, showMount, startCinematic, username]);

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="glass-panel max-w-lg rounded-[2rem] p-8">
          <p className="font-mono text-xs uppercase tracking-[0.32em] text-danger/80">Grove unavailable</p>
          <h1 className="mt-4 text-3xl font-semibold">We couldn&apos;t grow this username.</h1>
          <p className="mt-3 text-sm text-foreground/70">{error.message}</p>
        </div>
      </div>
    );
  }

  if (isMobile || !hasWebGL) {
    return <MobileFallback grove={grove} />;
  }

  return (
    <div id="grove-capture-root" className="relative h-screen w-screen overflow-hidden bg-night">
      {(isLoading || !isCinematicComplete) && <LoadingSequence username={username} />}
      <GroveScene
        username={username}
        forestTrees={grove.forestTrees}
        graveyardStones={grove.graveyardStones}
        weatherData={grove.weather}
        isCinematicComplete={isCinematicComplete}
      />
      <GroveStatsPanel grove={grove} />
      <RepoInfoCard />
      <ControlsHint />
    </div>
  );
}
