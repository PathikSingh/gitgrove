import { Navbar } from "@/components/ui/layout/Navbar";
import { SearchBar } from "@/components/ui/entry/SearchBar";

export default function MarketingPage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <Navbar />
      <section className="relative flex min-h-screen items-end overflow-hidden px-5 pb-12 pt-28 sm:px-8 sm:pb-16 lg:px-12">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(126,211,143,0.18),transparent_34%),linear-gradient(180deg,#06111b_0%,#081521_45%,#040a11_100%)]" />
          <div className="forest-grid absolute inset-x-0 bottom-0 h-[50vh] opacity-45" />
          <div className="absolute inset-x-0 bottom-0 h-[38vh] bg-[linear-gradient(to_top,rgba(11,31,21,0.95),rgba(11,31,21,0.35),transparent)]" />
          <div className="absolute bottom-[16vh] left-[6vw] h-44 w-44 rounded-full bg-amber/10 blur-3xl" />
          <div className="absolute right-[8vw] top-[20vh] h-64 w-64 rounded-full bg-forest-bright/10 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.4em] text-forest-bright/75">GitGrove</p>
            <h1 className="mt-5 max-w-4xl font-display text-[clamp(3.8rem,12vw,8rem)] leading-[0.9] italic tracking-[-0.04em] text-foreground text-balance">
              Your code,
              <br />
              alive and dead.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-foreground/72 sm:text-lg">
              Search any GitHub username and watch their repositories rise into a living forest, with abandoned projects
              buried in the graveyard beyond the southern path.
            </p>
            <div className="mt-8 max-w-2xl">
              <SearchBar large />
            </div>
            <div className="mt-8 flex flex-wrap gap-3 text-sm text-foreground/65">
              <span className="rounded-full border border-white/10 px-4 py-2">No login needed for public groves</span>
              <span className="rounded-full border border-white/10 px-4 py-2">Cinematic 3D ride-through</span>
              <span className="rounded-full border border-white/10 px-4 py-2">Built to be shared</span>
            </div>
          </div>

          <div className="relative">
            <div className="grain-overlay glass-panel relative overflow-hidden rounded-[2.5rem] border-white/10 p-6 sm:p-8">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(126,211,143,0.13),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(225,185,111,0.12),transparent_30%)]" />
              <div className="relative">
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-amber/75">Visual thesis</p>
                <h2 className="mt-3 text-2xl font-semibold">A moonlit grove that turns commit history into atmosphere.</h2>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[1.5rem] border border-white/10 bg-black/15 p-5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-forest-bright/80">Living forest</p>
                    <p className="mt-3 text-sm leading-6 text-foreground/70">
                      Thriving repos stand taller, glow brighter, and crowd the canopy with color.
                    </p>
                  </div>
                  <div className="rounded-[1.5rem] border border-white/10 bg-black/15 p-5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-amber/80">Graveyard path</p>
                    <p className="mt-3 text-sm leading-6 text-foreground/70">
                      Dead and archived projects become stones, epitaphs, and cautionary scenery.
                    </p>
                  </div>
                  <div className="rounded-[1.5rem] border border-white/10 bg-black/15 p-5 sm:col-span-2">
                    <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-foreground/60">Interaction thesis</p>
                    <p className="mt-3 text-sm leading-6 text-foreground/70">
                      One entry sequence, one mounted camera, one shareable payoff. The first view should already feel like a poster.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
