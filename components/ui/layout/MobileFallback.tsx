"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { GroveData } from "@/types/grove";

interface MobileFallbackProps {
  grove: GroveData;
}

export function MobileFallback({ grove }: MobileFallbackProps) {
  const [selectedId, setSelectedId] = useState<number | null>(grove.forestTrees[0]?.repoId ?? null);

  const selected = useMemo(
    () =>
      grove.forestTrees.find((tree) => tree.repoId === selectedId)?.repo ??
      grove.graveyardStones.find((stone) => stone.repoId === selectedId)?.repo ??
      grove.repos[0],
    [grove, selectedId],
  );

  return (
    <div className="min-h-screen bg-night px-4 py-6 text-foreground">
      <div className="mx-auto flex max-w-5xl flex-col gap-6">
        <div className="glass-panel rounded-[2rem] p-6">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-amber/70">Mobile grove</p>
          <h1 className="mt-3 font-display text-5xl italic">{grove.username}</h1>
          <p className="mt-3 max-w-2xl text-sm text-foreground/70">
            This device gets the lightweight map view. Open the same URL on desktop for the full 3D ride-through.
          </p>
          <div className="mt-6 overflow-hidden rounded-[1.5rem] border border-white/10 bg-night-muted p-3">
            <svg viewBox="-120 -120 240 240" className="aspect-[4/3] w-full">
              {grove.forestTrees.map((tree) => (
                <g key={tree.repoId} onClick={() => setSelectedId(tree.repoId)} className="cursor-pointer">
                  <rect x={tree.position[0] - 1.2} y={tree.position[2] * -0.7} width="2.4" height="10" fill="#5b3f26" />
                  <circle cx={tree.position[0]} cy={tree.position[2] * -0.7} r={tree.canopyRadius * 2.2} fill={tree.canopyColor} />
                </g>
              ))}
              {grove.graveyardStones.map((stone) => (
                <g key={stone.repoId} onClick={() => setSelectedId(stone.repoId)} className="cursor-pointer">
                  <rect x={stone.position[0] - 1.8} y={stone.position[2] * -0.7 - 6} width="3.6" height="10" rx="1.5" fill={stone.stoneColor} />
                </g>
              ))}
            </svg>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-[1.3fr_0.7fr]">
          <div className="glass-panel rounded-[2rem] p-6">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-forest-bright/70">Selected repo</p>
            <h2 className="mt-3 text-2xl font-semibold">{selected?.name}</h2>
            <p className="mt-2 text-sm text-foreground/70">{selected?.description ?? "No description available."}</p>
            <div className="mt-5 flex flex-wrap gap-2 text-xs text-foreground/70">
              <span className="rounded-full border border-white/10 px-3 py-1">{selected?.language ?? "Unknown"}</span>
              <span className="rounded-full border border-white/10 px-3 py-1">{selected?.stargazersCount ?? 0} stars</span>
              <span className="rounded-full border border-white/10 px-3 py-1">{selected?.forksCount ?? 0} forks</span>
            </div>
            {selected?.htmlUrl ? (
              <Link href={selected.htmlUrl} target="_blank" className="mt-6 inline-flex rounded-full bg-foreground px-4 py-2 text-sm font-medium text-night transition hover:bg-forest-bright">
                Open on GitHub
              </Link>
            ) : null}
          </div>

          <div className="glass-panel rounded-[2rem] p-6">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-amber/70">Stats</p>
            <div className="mt-4 grid gap-4 text-sm">
              <div>
                <div className="text-2xl font-semibold">{grove.stats.totalRepos}</div>
                <div className="text-foreground/60">Total repos</div>
              </div>
              <div>
                <div className="text-2xl font-semibold">{grove.stats.thrivingRepos}</div>
                <div className="text-foreground/60">Thriving trees</div>
              </div>
              <div>
                <div className="text-2xl font-semibold">{grove.stats.deadRepos}</div>
                <div className="text-foreground/60">Graveyard count</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
