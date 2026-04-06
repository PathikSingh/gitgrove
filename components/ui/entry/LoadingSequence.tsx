"use client";

import { motion } from "framer-motion";

const phases = ["Scanning branches", "Summoning canopy", "Waking the mount", "Opening the path south"];

interface LoadingSequenceProps {
  username: string;
}

export function LoadingSequence({ username }: LoadingSequenceProps) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-night">
      <div className="forest-grid absolute inset-0 opacity-40" />
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel relative z-10 w-[min(92vw,42rem)] rounded-[2rem] px-6 py-8 sm:px-10"
      >
        <p className="font-mono text-xs uppercase tracking-[0.32em] text-forest-bright/80">Loading grove</p>
        <h1 className="mt-4 font-display text-5xl italic text-foreground">{username}</h1>
        <p className="mt-3 max-w-xl text-sm text-foreground/70 sm:text-base">
          We&apos;re translating commits, stars, forks, and silence into a place you can ride through.
        </p>
        <div className="mt-8 space-y-3">
          {phases.map((phase, index) => (
            <motion.div
              key={phase}
              initial={{ opacity: 0.35, x: -10 }}
              animate={{ opacity: [0.35, 1, 0.55], x: 0 }}
              transition={{ duration: 2.8, repeat: Number.POSITIVE_INFINITY, delay: index * 0.25 }}
              className="flex items-center gap-3 text-sm text-foreground/75"
            >
              <span className="h-2 w-2 rounded-full bg-forest-bright" />
              <span>{phase}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
