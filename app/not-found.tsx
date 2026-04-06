import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="glass-panel max-w-2xl rounded-[2rem] p-8 sm:p-10">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-amber/75">404 · Lost in the grove</p>
        <h1 className="mt-4 font-display text-5xl italic">This path doesn&apos;t lead anywhere.</h1>
        <p className="mt-5 max-w-xl text-base leading-7 text-foreground/72">
          The grove you were trying to reach either never existed or has slipped back into the fog.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-full bg-foreground px-5 py-3 text-sm font-medium text-night transition hover:bg-forest-bright"
        >
          Return to GitGrove
        </Link>
      </div>
    </main>
  );
}
