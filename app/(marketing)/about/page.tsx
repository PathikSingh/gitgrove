export default function AboutPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl items-center px-6 py-20">
      <div className="glass-panel rounded-[2rem] p-8 sm:p-10">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-forest-bright/70">About GitGrove</p>
        <h1 className="mt-4 font-display text-5xl italic">Every developer has a graveyard.</h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-foreground/72">
          GitGrove turns a public GitHub profile into a place: living repositories become trees, neglected work drifts
          toward the edge, and dead projects collect in a graveyard you can actually visit.
        </p>
      </div>
    </main>
  );
}
