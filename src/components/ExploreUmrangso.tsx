import {
  Bird,
  CalendarCheck,
  Clock,
  Compass,
  Drop,
  Waves,
} from '@phosphor-icons/react';
import { ATTRACTIONS } from '../data/homestayData';

const ATTRACTION_ICONS = {
  'umrangso-lake': Waves,
  'golf-falcon': Bird,
  panimur: Drop,
  miyungma: Compass,
} as const;

export function ExploreUmrangso() {
  return (
    <section
      id="explore"
      className="arch-grid border-b border-hairline-dark bg-obsidian py-14 text-stone sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 border-b border-hairline-dark pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="font-mono text-xs uppercase tracking-widest text-amber-bright">
              02 // Dima Hasao Field Guide
            </span>
            <h2 className="mt-2 font-display text-3xl font-normal tracking-tight text-stone sm:text-5xl">
              Around Umrangso &amp; <span className="italic text-amber-bright">Kopili</span>
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-mist lg:col-span-5">
            Four essential highland stops starting right from NH 627 — emerald reservoirs, winter
            Amur Falcons, roaring rock waterfalls, and forest trails.
          </p>
        </div>

        <p className="mt-5 font-mono text-[11px] uppercase tracking-wider text-mist md:hidden">
          Swipe cards to explore all {ATTRACTIONS.length} spots →
        </p>

        <div className="no-scrollbar -mx-4 mt-3 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:mt-10 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
          {ATTRACTIONS.map((spot, idx) => {
            const Icon =
              ATTRACTION_ICONS[spot.id as keyof typeof ATTRACTION_ICONS] ?? Compass;
            const num = String(idx + 1).padStart(2, '0');
            return (
              <article
                key={spot.id}
                className="group flex w-[85vw] max-w-[350px] shrink-0 snap-start flex-col overflow-hidden border border-hairline-dark bg-charcoal transition-colors hover:border-mist/50 md:w-auto md:max-w-none"
              >
                <div className="relative aspect-[16/10] overflow-hidden border-b border-hairline-dark bg-obsidian">
                  <img
                    src={spot.image}
                    alt={spot.imageAlt}
                    width={spot.imageWidth}
                    height={spot.imageHeight}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-obsidian/85 via-obsidian/30 to-transparent" />
                  <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between gap-2">
                    <span className="bg-obsidian/90 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-amber-bright">
                      {num} · {spot.badge}
                    </span>
                    <span className="border border-white/15 bg-obsidian/85 px-2.5 py-1 font-mono text-[10px] tabular-nums text-stone">
                      {spot.distance}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <Icon size={18} weight="duotone" className="text-amber-bright" aria-hidden="true" />
                      <p className="font-mono text-[11px] uppercase tracking-wider text-mist">
                        {spot.subtitle}
                      </p>
                    </div>

                    <h3 className="mt-2.5 font-display text-2xl font-normal leading-snug text-stone sm:text-3xl">
                      {spot.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-mist">{spot.description}</p>
                  </div>

                  <div className="mt-5 space-y-3 border-t border-hairline-dark pt-4">
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 font-mono text-[11px] text-stone/90">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock size={14} weight="bold" className="text-amber-bright" aria-hidden="true" />
                        {spot.driveTime}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarCheck
                          size={14}
                          weight="bold"
                          className="text-amber-bright"
                          aria-hidden="true"
                        />
                        {spot.bestWindow}
                      </span>
                    </div>
                    <p className="border-l-2 border-amber-bright bg-obsidian/70 px-3 py-2 text-xs leading-relaxed text-mist">
                      <strong className="font-semibold text-stone">Host Note:</strong> {spot.tip}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-6 text-right font-mono text-[10px] uppercase tracking-wider text-mist/80">
          Attraction photography via Wikimedia Commons (CC BY / CC BY-SA)
        </p>
      </div>
    </section>
  );
}
