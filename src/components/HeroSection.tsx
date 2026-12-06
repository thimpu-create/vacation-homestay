import {
  ArrowSquareOut,
  Bed,
  Car,
  Compass,
  MapPin,
  Phone,
  Shower,
  WhatsappLogo,
} from '@phosphor-icons/react';
import { CONTACTS, HOMESTAY_INFO } from '../data/homestayData';

const SPEC_STRIPS = [
  {
    id: 'nh627',
    icon: MapPin,
    code: '01 / ROUTE',
    label: 'Direct NH 627 Access',
    detail: 'Dimahading, Umrangso · Open Map',
    href: HOMESTAY_INFO.mapsSearchUrl,
  },
  {
    id: 'rooms',
    icon: Bed,
    code: '02 / SLEEP',
    label: 'Sunlit Private Rooms',
    detail: 'Double beds & timber seating',
  },
  {
    id: 'baths',
    icon: Shower,
    code: '03 / BATH',
    label: 'Attached Western Baths',
    detail: 'Clean tiled showers & basins',
  },
  {
    id: 'base',
    icon: Car,
    code: '04 / CIRCUIT',
    label: 'Easy Stopover & Base',
    detail: 'Lakes, waterfalls & falcon grounds',
  },
];

export function HeroSection() {
  const primary = CONTACTS[0];
  const secondary = CONTACTS[1];

  return (
    <section className="arch-grid relative border-b border-hairline-dark bg-obsidian text-stone">
      {/* Top Monospace Telemetry Bar */}
      <div className="border-b border-hairline-dark bg-charcoal/80">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-mist sm:px-6 sm:text-[11px] lg:px-8">
          <span>DIMA HASAO · ASSAM · PIN 788931</span>
          <a
            href={HOMESTAY_INFO.mapsSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-amber-bright hover:underline"
          >
            <Compass size={13} weight="bold" aria-hidden="true" />
            <span>{HOMESTAY_INFO.coordinates}</span>
            <ArrowSquareOut size={12} weight="bold" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Main Architectural Poster Split */}
      <div className="mx-auto max-w-7xl px-4 pt-8 pb-10 sm:px-6 sm:pt-14 sm:pb-14 lg:px-8 lg:pt-16 lg:pb-16">
        <h1
          id="main-content"
          tabIndex={-1}
          className="max-w-5xl font-display text-[2.4rem] font-normal leading-[1.03] tracking-tight text-stone sm:text-6xl lg:text-[4.5rem]"
        >
          Hill mist, quiet nights &amp;{' '}
          <span className="italic text-amber-bright">warm Dimahading hospitality</span> on Highway
          627.
        </h1>

        <div className="mt-8 grid items-stretch gap-8 lg:mt-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div className="space-y-6">
              <p className="text-[15px] leading-relaxed text-mist sm:text-base">
                Right beside National Highway 627 in Dimahading,{' '}
                <strong className="font-semibold text-stone">{HOMESTAY_INFO.name}</strong> offers
                bright stone-floored rooms, clean attached western baths, and immediate road access
                to Umrangso Lake, Panimur Waterfall, and the winter Amur Falcon roost.
              </p>

              {/* Sharp CTA Cluster */}
              <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                <a
                  href={HOMESTAY_INFO.whatsappBookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="col-span-2 inline-flex min-h-12 items-center justify-center gap-2.5 bg-amber px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-amber-hover sm:w-auto"
                >
                  <WhatsappLogo size={19} weight="fill" aria-hidden="true" />
                  <span>Inquire on WhatsApp</span>
                </a>

                <a
                  href={primary.telHref}
                  className="inline-flex min-h-12 items-center justify-center gap-1.5 border border-hairline-dark bg-charcoal px-3 py-3 font-mono text-xs font-medium tabular-nums text-stone transition-colors hover:border-mist sm:px-4"
                >
                  <Phone size={15} weight="bold" aria-hidden="true" />
                  <span>{primary.display}</span>
                </a>

                <a
                  href={secondary.telHref}
                  className="inline-flex min-h-12 items-center justify-center gap-1.5 border border-hairline-dark bg-charcoal px-3 py-3 font-mono text-xs font-medium tabular-nums text-mist transition-colors hover:border-mist hover:text-stone sm:px-4"
                >
                  <Phone size={15} weight="regular" aria-hidden="true" />
                  <span>{secondary.display}</span>
                </a>
              </div>
            </div>

            {/* Official Brand Stamp Block */}
            <div className="mt-8 flex items-center justify-between gap-4 border border-hairline-dark bg-charcoal p-3.5">
              <div className="flex min-w-0 items-center gap-3">
                <img
                  src={HOMESTAY_INFO.logoSrc}
                  alt="Official Vacation Homestay emblem"
                  width={1600}
                  height={1066}
                  className="h-12 w-18 shrink-0 border border-white/15 bg-white object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate font-display text-lg font-semibold text-stone">
                    {HOMESTAY_INFO.name}
                  </p>
                  <p className="truncate font-mono text-[11px] uppercase tracking-wider text-mist">
                    Check-in {HOMESTAY_INFO.checkIn}
                  </p>
                </div>
              </div>
              <span className="shrink-0 border border-amber-bright/40 bg-amber/15 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-bright">
                Oct–Apr Peak
              </span>
            </div>
          </div>

          {/* Right Architectural Window Photo */}
          <div className="lg:col-span-7">
            <div className="relative h-full border border-hairline-dark bg-charcoal p-2">
              <div className="relative aspect-[16/10] overflow-hidden bg-obsidian lg:h-full lg:min-h-[380px] lg:aspect-auto">
                <img
                  src="/images/room-sunlit-arch.jpeg"
                  alt="Sunlit bedroom with arched timber window, wooden bench, and double bed at Vacation Homestay"
                  width={4032}
                  height={2268}
                  fetchPriority="high"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-obsidian/85 via-obsidian/30 to-transparent" />
                <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-amber-bright">
                      01 // Sunlit Arch Room
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-stone sm:text-sm">
                      Natural cross-ventilation, solid wood seating &amp; polished stone floors
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 4-Column Architectural Spec Strip (with Direct NH 627 Open Map card) */}
      <div className="border-t border-hairline-dark bg-charcoal/90">
        <dl className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-hairline-dark sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {SPEC_STRIPS.map(({ id, icon: Icon, code, label, detail, href }) => (
            <div key={id} className="sm:border-b sm:border-hairline-dark lg:border-b-0">
              {href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full items-start justify-between gap-3 px-4 py-4 transition-colors hover:bg-amber/15 sm:px-6"
                >
                  <div className="flex items-start gap-3">
                    <Icon
                      size={20}
                      weight="duotone"
                      className="mt-0.5 shrink-0 text-amber-bright"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-widest text-amber-bright">
                        {code}
                      </span>
                      <dt className="mt-0.5 text-sm font-semibold text-stone">{label}</dt>
                      <dd className="mt-0.5 font-mono text-[11px] text-amber-bright group-hover:underline">
                        {detail}
                      </dd>
                    </div>
                  </div>
                  <ArrowSquareOut
                    size={16}
                    weight="bold"
                    className="mt-1 shrink-0 text-amber-bright"
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <div className="flex items-start gap-3 px-4 py-4 sm:px-6">
                  <Icon
                    size={20}
                    weight="duotone"
                    className="mt-0.5 shrink-0 text-mist"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-widest text-mist">
                      {code}
                    </span>
                    <dt className="mt-0.5 text-sm font-semibold text-stone">{label}</dt>
                    <dd className="mt-0.5 text-xs text-mist">{detail}</dd>
                  </div>
                </div>
              )}
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
