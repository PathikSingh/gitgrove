export default function PricingPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl items-center px-6 py-20">
      <div className="grid w-full gap-4 md:grid-cols-3">
        {[
          ["Explorer", "Free", "Public groves, screenshots, and the full public 3D experience."],
          ["Pro", "$9/mo", "Saved groves, private repos, weekly digests, and custom embeds."],
          ["Team", "$29/mo", "Org-level forests, shared views, and historical timelines."],
        ].map(([name, price, description]) => (
          <section key={name} className="glass-panel rounded-[2rem] p-6">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-amber/75">{name}</p>
            <h1 className="mt-4 text-4xl font-semibold">{price}</h1>
            <p className="mt-4 text-sm leading-6 text-foreground/70">{description}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
