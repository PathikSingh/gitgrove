"use client";

import Image from "next/image";
import { toPng } from "html-to-image";
import { GroveData } from "@/types/grove";

interface GroveStatsPanelProps {
  grove: GroveData;
}

export function GroveStatsPanel({ grove }: GroveStatsPanelProps) {
  async function captureView() {
    const root = document.getElementById("grove-capture-root");
    if (!root) return;

    const dataUrl = await toPng(root, { cacheBust: true, pixelRatio: 1.5 });
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = `${grove.username}-gitgrove.png`;
    link.click();
  }

  return (
    <aside className="glass-panel absolute left-4 top-4 z-20 w-[min(22rem,calc(100vw-2rem))] rounded-[1.5rem] p-4 text-sm text-foreground sm:left-6 sm:top-6">
      <div className="flex items-start gap-3">
        {grove.profile?.avatarUrl ? (
          <Image
            src={grove.profile.avatarUrl}
            alt={grove.profile.login}
            width={52}
            height={52}
            className="rounded-full border border-white/10"
          />
        ) : (
          <div className="flex h-13 w-13 items-center justify-center rounded-full border border-white/10 bg-night-muted font-mono">
            @{grove.username[0]}
          </div>
        )}
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-forest-bright/70">Live grove</p>
          <h2 className="truncate text-xl font-semibold">{grove.profile?.name ?? grove.username}</h2>
          <p className="truncate text-xs text-foreground/60">@{grove.username}</p>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div>
          <div className="text-xl font-semibold">{grove.stats.thrivingRepos}</div>
          <div className="text-xs text-foreground/60">Thriving</div>
        </div>
        <div>
          <div className="text-xl font-semibold">{grove.stats.deadRepos}</div>
          <div className="text-xs text-foreground/60">Graveyard</div>
        </div>
        <div>
          <div className="text-xl font-semibold">{grove.stats.totalStars}</div>
          <div className="text-xs text-foreground/60">Stars</div>
        </div>
        <div>
          <div className="text-xl font-semibold">{grove.stats.healthScore}</div>
          <div className="text-xs text-foreground/60">Health</div>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-4">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-amber/70">Dominant language</div>
          <div>{grove.stats.topLanguage ?? "Unknown"}</div>
        </div>
        <button
          type="button"
          onClick={captureView}
          className="rounded-full border border-white/10 px-4 py-2 text-xs font-medium transition hover:border-forest-bright/50 hover:bg-white/5"
        >
          Capture view
        </button>
      </div>
    </aside>
  );
}
