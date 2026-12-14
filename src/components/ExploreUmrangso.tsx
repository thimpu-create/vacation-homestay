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
      className="relative overflow-hidden border-b border-rule-dark bg-forest py-16 text-ivory sm:py-24"
    >
      {/* Subtle warm radial atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 h-96 w-96 rounded-full bg-champagne/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-rule-dark pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-champagne">
              Around Umrangso &amp; Dima Hasao
            </p>
            <h2 className="mt-2.5 font-display text-4xl font-normal tracking-tight text-ivory sm:text-5xl">
              Azure reservoirs, <span className="italic text-champagne">migratory skies</span> &amp;
              roaring falls
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ivory/75">
            Stepping out onto NH 627 connects you directly to Umrangso’s signature waters, winter
            Amur Falcon plateau, and forest trails.
          </p>
        </div>

        <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.18em] text-champagne/90 md:hidden">
          Swipe to explore {ATTRACTIONS.length} spots →
        </p>

        <div className="no-scrollbar -mx-4 mt-3 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:mt-10 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
          {ATTRACTIONS.map((spot) => {
            const Icon =
              ATTRACTION_ICONS[spot.id as keyof typeof ATTRACTION_ICONS] ?? Compass;
            return (
              <article
                key={spot.id}
                className="group flex w-[85vw] max-w-[350px] shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-white/12 bg-forest-soft/75 transition-all duration-300 hover:border-champagne/35 md:w-auto md:max-w-none"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-forest">
                  <img
                    src={spot.image}
                    alt={spot.imageAlt}
                    width={spot.imageWidth}
                    height={spot.imageHeight}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-forest/90 via-forest/30 to-transparent" />
                  <div className="absolute right-4 bottom-3.5 left-4 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-ivory/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-forest backdrop-blur-xs">
                      {spot.badge}
                    </span>
                    <span className="rounded-full border border-white/20 bg-forest/80 px-3 py-1 font-mono text-[10px] tabular-nums text-champagne backdrop-blur-xs">
                      {spot.distance}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-champagne/15 text-champagne">
                        <Icon size={17} weight="duotone" aria-hidden="true" />
                      </span>
                      <p className="text-xs font-medium tracking-wide text-champagne">
                        {spot.subtitle}
                      </p>
                    </div>

                    <h3 className="mt-3 font-display text-3xl font-normal leading-snug text-ivory">
                      {spot.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ivory/75">
                      {spot.description}
                    </p>
                  </div>

                  <div className="mt-6 space-y-3 border-t border-rule-dark pt-4">
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-ivory/90">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock size={14} weight="duotone" className="text-champagne" aria-hidden="true" />
                        {spot.driveTime}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarCheck
                          size={14}
                          weight="duotone"
                          className="text-champagne"
                          aria-hidden="true"
                        />
                        {spot.bestWindow}
                      </span>
                    </div>
                    <p className="rounded-2xl bg-forest/70 px-4 py-2.5 text-xs leading-relaxed text-ivory/85">
                      <strong className="font-semibold text-champagne">Host Note:</strong>{' '}
                      {spot.tip}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-6 text-right text-[11px] text-ivory/55">
          Attraction photography via Wikimedia Commons (CC BY / CC BY-SA)
        </p>
      </div>
    </section>
  );
}
