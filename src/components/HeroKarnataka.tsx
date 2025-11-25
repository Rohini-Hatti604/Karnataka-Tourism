import React from 'react';

const highlights = [
  {
    title: 'Heritage & History',
    description: 'Walk through the royal corridors of Mysuru, the ruins of Hampi, and the rock-cut caves of Badami.',
    badge: 'UNESCO Sites',
    href: '/destinations',
  },
  {
    title: 'Western Ghats & Coffee Trails',
    description: 'Wake up to misty mornings in Coorg and Chikmagalur amidst lush green coffee estates.',
    badge: 'Nature Escapes',
    href: '/hill-stations',
  },
  {
    title: 'Beaches & Temple Towns',
    description: 'Unwind at the serene beaches of Gokarna and explore ancient temples along the coast.',
    badge: 'Coastal Karnataka',
    href: '/beaches-coast',
  },
];

export default function HeroKarnataka() {
  return (
    <div className="relative min-h-[80vh] overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-900 text-slate-50">
      {/* Glow background circles */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-40 h-80 w-80 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-amber-500/20 blur-3xl" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col gap-12 px-6 py-20 md:flex-row md:items-center md:py-28">
        {/* Left: Text */}
        <div className="flex-1 space-y-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-emerald-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            ಸುಸ್ವಾಗತ ಕರ್ನಾಟಕಕ್ಕೆ • Welcome to Karnataka
          </p>

          <h1 className="text-balance text-4xl font-bold tracking-tight text-slate-50 md:text-5xl lg:text-6xl">
            One State.
            <span className="bg-gradient-to-r from-amber-300 via-emerald-300 to-cyan-300 bg-clip-text text-transparent">
              {' '}Many Worlds.
            </span>
          </h1>

          <p className="max-w-xl text-base text-slate-200/90 md:text-lg">
            From royal palaces and ancient ruins to coffee-scented hills and sun-kissed beaches, Karnataka weaves
            together every shade of India in a single unforgettable journey.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#plan"
              className="group inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-lg shadow-emerald-500/30 transition hover:-translate-y-0.5 hover:bg-emerald-400"
            >
              Start planning your trip
              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
            <a
              href="#destinations"
              className="inline-flex items-center gap-2 rounded-full border border-slate-500/60 bg-slate-900/40 px-4 py-2 text-sm font-medium text-slate-100 backdrop-blur-sm transition hover:border-emerald-400/80 hover:bg-slate-900/70"
            >
              Explore destinations
            </a>
          </div>

          <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-300/80">
            <a
              href="/destinations/hampi"
              className="inline-flex items-center gap-1 rounded-full bg-slate-900/70 px-3 py-1 transition hover:bg-slate-800/90 hover:text-emerald-200"
            >
              <span className="text-emerald-300">●</span>
              UNESCO Heritage • Hampi, Pattadakal
            </a>
            <a
              href="/hill-stations"
              className="inline-flex items-center gap-1 rounded-full bg-slate-900/70 px-3 py-1 transition hover:bg-slate-800/90 hover:text-emerald-200"
            >
              <span className="text-emerald-300">●</span>
              Hill Stations • Coorg, Chikmagalur
            </a>
            <a
              href="/beaches-coast"
              className="inline-flex items-center gap-1 rounded-full bg-slate-900/70 px-3 py-1 transition hover:bg-slate-800/90 hover:text-emerald-200"
            >
              <span className="text-emerald-300">●</span>
              Beaches • Gokarna, Karwar
            </a>
          </div>
        </div>

        {/* Right: Highlight cards */}
        <div className="flex-1">
          <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-1">
            {highlights.map((item) => (
              <a
                key={item.title}
                href={item.href}
                className="group block no-underline"
              >
                <div className="relative overflow-hidden rounded-2xl border border-emerald-400/20 bg-slate-900/60 p-5 shadow-lg backdrop-blur-md transition hover:-translate-y-1 hover:border-emerald-300/40 hover:shadow-emerald-500/40">
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 via-emerald-500/10 to-emerald-500/0 opacity-0 transition group-hover:opacity-100" />
                  <div className="relative flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
                        {item.badge}
                      </p>
                      <h2 className="mt-1 text-lg font-semibold text-slate-50">
                        {item.title}
                      </h2>
                      <p className="mt-1 text-sm text-slate-200/90">
                        {item.description}
                      </p>
                    </div>
                    <div className="mt-1 rounded-full bg-slate-900/80 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-emerald-200 ring-1 ring-emerald-400/40">
                      Karnataka
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
