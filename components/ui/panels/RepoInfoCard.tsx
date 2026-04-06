"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useGroveStore } from "@/store/useGroveStore";
import { useUIStore } from "@/store/useUIStore";

export function RepoInfoCard() {
  const grove = useGroveStore((state) => state.grove);
  const focusedRepoId = useUIStore((state) => state.focusedRepoId);

  const target = useMemo(() => {
    if (!grove || focusedRepoId == null) return null;
    return (
      grove.forestTrees.find((tree) => tree.repoId === focusedRepoId)?.repo ??
      grove.graveyardStones.find((stone) => stone.repoId === focusedRepoId)?.repo ??
      null
    );
  }, [focusedRepoId, grove]);

  if (!target) return null;

  return (
    <aside className="glass-panel absolute right-4 top-4 z-20 w-[min(24rem,calc(100vw-2rem))] rounded-[1.5rem] p-4 sm:right-6 sm:top-6">
      <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-amber/70">In focus</p>
      <h2 className="mt-3 text-2xl font-semibold">{target.name}</h2>
      <p className="mt-2 text-sm text-foreground/70">{target.description ?? "No description available."}</p>
      <div className="mt-5 flex flex-wrap gap-2 text-xs">
        <span className="rounded-full border border-white/10 px-3 py-1">{target.language ?? "Unknown"}</span>
        <span className="rounded-full border border-white/10 px-3 py-1">{target.stargazersCount} stars</span>
        <span className="rounded-full border border-white/10 px-3 py-1">{target.forksCount} forks</span>
        <span className="rounded-full border border-white/10 px-3 py-1">{target.openIssuesCount} issues</span>
      </div>
      <Link
        href={target.htmlUrl}
        target="_blank"
        className="mt-5 inline-flex rounded-full bg-foreground px-4 py-2 text-sm font-medium text-night transition hover:bg-forest-bright"
      >
        Open on GitHub
      </Link>
    </aside>
  );
}
