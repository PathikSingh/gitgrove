import Link from "next/link";

export function Navbar() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="font-display text-3xl italic tracking-tight text-foreground">GitGrove</span>
          <span className="font-mono text-xs uppercase tracking-[0.28em] text-forest-bright/80">alive and dead</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-foreground/75 md:flex">
          <Link href="/about" className="transition hover:text-foreground">
            About
          </Link>
          <Link href="/pricing" className="transition hover:text-foreground">
            Pricing
          </Link>
          <Link href="/grove/demo" className="rounded-full border border-white/10 px-4 py-2 transition hover:border-forest-bright/50 hover:text-foreground">
            Demo grove
          </Link>
        </nav>
      </div>
    </header>
  );
}
