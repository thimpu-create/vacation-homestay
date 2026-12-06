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
    <section id="explore" className="border-b border-rule bg-sand/65 py-12 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end md:gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-kopili">
              Explore Umrangso &amp; Dima Hasao
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-pine sm:text-4xl">
              Lakes, hot springs, roaring falls &amp; migratory falcons
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Umrangso blends emerald hydro-reservoirs with ancient Dimasa hill culture. Staying in
            Dimahading puts you right on NH 627 for effortless day circuits.
          </p>
        </div>

        <p className="mt-5 font-mono text-[11px] uppercase tracking-wider text-muted md:hidden">
          Swipe cards to explore all {ATTRACTIONS.length} spots
        </p>

        <div className="no-scrollbar -mx-4 mt-3 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:mt-10 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3">
          {ATTRACTIONS.map((spot, idx) => {
            const Icon =
              ATTRACTION_ICONS[spot.id as keyof typeof ATTRACTION_ICONS] ?? Compass;
            const isFeature = idx === 0;
            return (
              <article
                key={spot.id}
                className={`group flex w-[84vw] max-w-[340px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-rule bg-surface shadow-xs transition-shadow duration-200 hover:shadow-md md:w-auto md:max-w-none ${
                  isFeature ? 'md:col-span-2 lg:col-span-3 md:grid md:grid-cols-12' : ''
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-sand ${
                    isFeature
                      ? 'aspect-[16/10] md:col-span-6 md:aspect-auto md:min-h-full'
                      : 'aspect-[16/10]'
                  }`}
                >
                  <img
                    src={spot.image}
                    alt={spot.imageAlt}
                    width={spot.imageWidth}
                    height={spot.imageHeight}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink/65 via-ink/20 to-transparent" />
                  <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between gap-2">
                    <span className="rounded-md bg-surface/95 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-pine shadow-2xs backdrop-blur-xs">
                      {spot.badge}
                    </span>
                    <span className="rounded-md bg-ink/75 px-2.5 py-1 font-mono text-[10px] font-medium tabular-nums text-white backdrop-blur-xs">
                      {spot.distance}
                    </span>
                  </div>
                </div>

                <div
                  className={`flex flex-1 flex-col justify-between p-5 sm:p-6 ${
                    isFeature ? 'md:col-span-6' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-kopili/10 text-kopili">
                        <Icon size={19} weight="duotone" aria-hidden="true" />
                      </span>
                      <p className="text-xs font-semibold text-kopili">{spot.subtitle}</p>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-semibold leading-snug text-pine">
                      {spot.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">{spot.description}</p>
                  </div>

                  <div className="mt-5 space-y-3 border-t border-rule pt-4">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-ink">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock size={14} weight="bold" className="text-muted" aria-hidden="true" />
                        {spot.driveTime}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarCheck
                          size={14}
                          weight="bold"
                          className="text-muted"
                          aria-hidden="true"
                        />
                        {spot.bestWindow}
                      </span>
                    </div>
                    <p className="rounded-lg bg-canvas px-3 py-2 text-xs leading-relaxed text-ink/85">
                      <strong className="font-semibold text-pine">Host Tip:</strong> {spot.tip}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-5 text-right font-mono text-[10px] text-muted">
          Attraction photographs via Wikimedia Commons (CC BY / CC BY-SA).
        </p>
      </div>
    </section>
  );
}
