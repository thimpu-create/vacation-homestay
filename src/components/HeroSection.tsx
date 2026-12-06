import {
  ArrowSquareOut,
  Bed,
  Car,
  Compass,
  MapPin,
  Phone,
  Shower,
  SunHorizon,
  WhatsappLogo,
} from '@phosphor-icons/react';
import { CONTACTS, HOMESTAY_INFO } from '../data/homestayData';

const QUICK_HIGHLIGHTS = [
  {
    id: 'nh627',
    icon: MapPin,
    label: 'Direct NH 627 Access',
    detail: 'Dimahading, Umrangso · Open Map',
    href: HOMESTAY_INFO.mapsSearchUrl,
  },
  {
    id: 'rooms',
    icon: Bed,
    label: 'Sunlit Private Rooms',
    detail: 'Double beds & timber seating',
  },
  {
    id: 'baths',
    icon: Shower,
    label: 'Attached Western Baths',
    detail: 'Clean tiled showers & basins',
  },
  {
    id: 'base',
    icon: Car,
    label: 'Easy Stopover & Base',
    detail: 'Lakes, waterfalls & falcon grounds',
  },
];

export function HeroSection() {
  const primary = CONTACTS[0];
  const secondary = CONTACTS[1];

  return (
    <section className="paper-grain relative overflow-hidden border-b border-rule">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-7">
            <a
              href={HOMESTAY_INFO.mapsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-rule bg-surface px-3 py-1.5 shadow-2xs transition-colors hover:border-kopili sm:px-3.5"
            >
              <Compass size={15} weight="duotone" className="shrink-0 text-kopili" aria-hidden="true" />
              <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-pine sm:text-xs">
                NH 627 · Dimahading, Umrangso · 788931
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-kopili group-hover:underline sm:text-[11px]">
                <span>Map</span>
                <ArrowSquareOut size={12} weight="bold" aria-hidden="true" />
              </span>
            </a>

            <h1
              id="main-content"
              tabIndex={-1}
              className="mt-4 font-display text-[2.15rem] font-semibold leading-[1.08] tracking-tight text-pine sm:mt-5 sm:text-5xl lg:text-6xl"
            >
              Wake up to hill mist, blue waters, and{' '}
              <span className="italic text-sunset">warm Dima Hasao hospitality.</span>
            </h1>

            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted sm:mt-5 sm:text-lg">
              Set right along National Highway 627 in Dimahading,{' '}
              <strong className="font-semibold text-ink">{HOMESTAY_INFO.name}</strong> is your
              clean, comfortable base for exploring Umrangso Lake, chasing Panimur Waterfall, and
              catching the winter Amur Falcon roost.
            </p>

            {/* Primary CTA Cluster — balanced mobile grid */}
            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5">
              <a
                href={HOMESTAY_INFO.whatsappBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-2 inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-sunset px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-sunset-hover sm:w-auto"
              >
                <WhatsappLogo size={20} weight="fill" aria-hidden="true" />
                <span>Inquire on WhatsApp</span>
              </a>

              <a
                href={primary.telHref}
                className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-xl border border-pine/25 bg-surface px-3 py-3 text-xs font-semibold text-pine tabular-nums shadow-2xs transition-colors hover:border-pine hover:bg-sand sm:gap-2.5 sm:px-5 sm:text-base"
              >
                <Phone size={17} weight="bold" className="shrink-0" aria-hidden="true" />
                <span>{primary.display}</span>
              </a>

              <a
                href={secondary.telHref}
                className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-xl border border-rule bg-surface/80 px-3 py-3 text-xs font-semibold text-kopili tabular-nums transition-colors hover:bg-sand sm:border-transparent sm:bg-transparent sm:px-4 sm:text-sm"
              >
                <Phone size={16} weight="regular" className="shrink-0" aria-hidden="true" />
                <span>{secondary.display}</span>
              </a>
            </div>

            {/* Key Facts Grid */}
            <dl className="mt-7 grid grid-cols-2 gap-2.5 border-t border-rule pt-6 sm:mt-10 sm:gap-3.5 sm:pt-7">
              {QUICK_HIGHLIGHTS.map(({ id, icon: Icon, label, detail, href }) => (
                <div
                  key={id}
                  className={`rounded-xl border bg-surface/85 transition-colors ${
                    href
                      ? 'border-kopili/35 hover:border-kopili hover:bg-surface'
                      : 'border-rule/80'
                  }`}
                >
                  {href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex h-full flex-col gap-2 p-3 sm:flex-row sm:items-start sm:gap-3 sm:p-3.5"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-kopili/15 text-kopili transition-colors group-hover:bg-kopili group-hover:text-white sm:h-10 sm:w-10">
                        <Icon size={19} weight="duotone" aria-hidden="true" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <dt className="flex items-center justify-between gap-1.5 text-xs font-semibold leading-snug text-pine sm:text-sm">
                          <span>{label}</span>
                          <ArrowSquareOut
                            size={14}
                            weight="bold"
                            className="shrink-0 text-kopili"
                            aria-hidden="true"
                          />
                        </dt>
                        <dd className="mt-0.5 text-[11px] font-medium leading-snug text-kopili group-hover:underline sm:text-xs">
                          {detail}
                        </dd>
                      </div>
                    </a>
                  ) : (
                    <div className="flex flex-col gap-2 p-3 sm:flex-row sm:items-start sm:gap-3 sm:p-3.5">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-pine/10 text-pine sm:h-10 sm:w-10">
                        <Icon size={19} weight="duotone" aria-hidden="true" />
                      </div>
                      <div>
                        <dt className="text-xs font-semibold leading-snug text-ink sm:text-sm">
                          {label}
                        </dt>
                        <dd className="mt-0.5 text-[11px] leading-snug text-muted sm:text-xs">
                          {detail}
                        </dd>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </dl>
          </div>

          {/* Architectural Photo Frame */}
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="overflow-hidden rounded-2xl border border-rule bg-surface p-1.5 shadow-lg sm:p-2">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-sand sm:aspect-[16/11] lg:aspect-[4/4.3]">
                  <img
                    src="/images/room-sunlit-arch.jpeg"
                    alt="Sunlit bedroom with arched timber window, wooden lounge bench, and double bed at Vacation Homestay"
                    width={4032}
                    height={2268}
                    fetchPriority="high"
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/75 via-ink/25 to-transparent sm:h-28" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 text-white sm:bottom-3.5 sm:left-3.5 sm:right-3.5">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-white/85 sm:text-[11px]">
                        Sunlit Arch Bedroom
                      </p>
                      <p className="text-xs font-medium sm:text-sm">
                        Bright hill-air windows &amp; spacious stone flooring
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Season Pill */}
              <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-rule bg-surface p-3 shadow-sm sm:absolute sm:-bottom-5 sm:left-4 sm:right-4 sm:mt-0 sm:p-3.5">
                <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                  <img
                    src={HOMESTAY_INFO.logoSrc}
                    alt="Official Vacation Homestay crest"
                    width={1600}
                    height={1066}
                    className="h-11 w-16 shrink-0 rounded-md border border-rule object-cover sm:h-12 sm:w-18"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-pine">{HOMESTAY_INFO.name}</p>
                    <p className="truncate text-xs text-muted">
                      PIN {HOMESTAY_INFO.addressLine2.split('PIN ')[1]} · Dima Hasao
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1.5 rounded-lg bg-sand px-2.5 py-1.5 text-[11px] font-semibold text-pine sm:px-3 sm:text-xs">
                  <SunHorizon size={15} weight="duotone" className="text-sunset" aria-hidden="true" />
                  <span>Oct–Apr</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
