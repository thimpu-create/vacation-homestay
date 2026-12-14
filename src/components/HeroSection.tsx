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

const HIGHLIGHTS = [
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
    <section className="silk-texture relative overflow-hidden border-b border-rule bg-oat">
      {/* Warm ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-champagne/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-20 h-72 w-72 rounded-full bg-lake/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Typography Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-rule bg-ivory/90 px-4 py-1.5 shadow-2xs backdrop-blur-xs">
              <Compass size={15} weight="duotone" className="text-terracotta" aria-hidden="true" />
              <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-sage">
                NH 627 · Dimahading, Umrangso · 788931
              </span>
            </div>

            <h1
              id="main-content"
              tabIndex={-1}
              className="mt-6 font-display text-[2.7rem] font-normal leading-[1.01] tracking-tight text-forest sm:text-6xl lg:text-[4.65rem]"
            >
              Where morning mist meets{' '}
              <span className="italic text-terracotta">warm timber</span> &amp; quiet hills.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-sage sm:text-[17px]">
              Tucked right beside National Highway 627 in Dimahading,{' '}
              <strong className="font-medium text-forest">{HOMESTAY_INFO.name}</strong> is a calm,
              sunlit refuge for exploring Umrangso Lake, Panimur Waterfall, and the winter Amur
              Falcon skies.
            </p>

            {/* Pill CTA Cluster */}
            <div className="mt-8 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5">
              <a
                href={HOMESTAY_INFO.whatsappBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-2 inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-forest px-7 py-3 text-sm font-semibold tracking-wide text-ivory shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-forest-soft sm:w-auto"
              >
                <WhatsappLogo size={19} weight="fill" aria-hidden="true" />
                <span>Book via WhatsApp</span>
              </a>

              <a
                href={primary.telHref}
                className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-full border border-rule bg-ivory px-4 py-3 text-xs font-medium tabular-nums text-forest shadow-2xs transition-colors hover:border-forest/35 hover:bg-linen sm:px-5 sm:text-sm"
              >
                <Phone size={15} weight="duotone" className="text-terracotta" aria-hidden="true" />
                <span>{primary.display}</span>
              </a>

              <a
                href={secondary.telHref}
                className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-full border border-rule bg-ivory/65 px-4 py-3 text-xs font-medium tabular-nums text-sage transition-colors hover:border-forest/30 hover:bg-linen hover:text-forest sm:px-5 sm:text-sm"
              >
                <Phone size={15} weight="regular" aria-hidden="true" />
                <span>{secondary.display}</span>
              </a>
            </div>

            {/* Subtle 2x2 Highlights (with Direct NH 627 Open Map) */}
            <dl className="mt-9 grid grid-cols-2 gap-3 border-t border-rule pt-7 sm:mt-11 sm:gap-4">
              {HIGHLIGHTS.map(({ id, icon: Icon, label, detail, href }) => (
                <div
                  key={id}
                  className={`rounded-2xl border transition-all duration-200 ${
                    href
                      ? 'border-terracotta/30 bg-ivory hover:-translate-y-0.5 hover:border-terracotta hover:shadow-sm'
                      : 'border-rule bg-ivory/70'
                  }`}
                >
                  {href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex h-full flex-col gap-2.5 p-3.5 sm:flex-row sm:items-start sm:gap-3.5 sm:p-4"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-terracotta/12 text-terracotta transition-colors group-hover:bg-terracotta group-hover:text-white sm:h-10 sm:w-10">
                        <Icon size={18} weight="duotone" aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <dt className="flex items-center justify-between gap-1 text-xs font-semibold leading-snug text-forest sm:text-sm">
                          <span>{label}</span>
                          <ArrowSquareOut
                            size={14}
                            weight="bold"
                            className="shrink-0 text-terracotta"
                            aria-hidden="true"
                          />
                        </dt>
                        <dd className="mt-0.5 text-[11px] font-medium leading-snug text-terracotta group-hover:underline sm:text-xs">
                          {detail}
                        </dd>
                      </div>
                    </a>
                  ) : (
                    <div className="flex flex-col gap-2.5 p-3.5 sm:flex-row sm:items-start sm:gap-3.5 sm:p-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest/8 text-forest sm:h-10 sm:w-10">
                        <Icon size={18} weight="duotone" aria-hidden="true" />
                      </span>
                      <div>
                        <dt className="text-xs font-semibold leading-snug text-forest sm:text-sm">
                          {label}
                        </dt>
                        <dd className="mt-0.5 text-[11px] leading-snug text-sage sm:text-xs">
                          {detail}
                        </dd>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </dl>
          </div>

          {/* Arched Architectural Window Frame */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="soft-card-shadow rounded-t-[10rem] rounded-b-3xl border border-rule bg-ivory p-2.5 sm:rounded-t-[12rem] sm:p-3">
                <div className="relative aspect-[4/4.6] overflow-hidden rounded-t-[9.5rem] rounded-b-2xl bg-linen sm:rounded-t-[11.5rem]">
                  <img
                    src="/images/room-sunlit-arch.jpeg"
                    alt="Sunlit bedroom with arched timber window, wooden lounge bench, and double bed at Vacation Homestay"
                    width={4032}
                    height={2268}
                    fetchPriority="high"
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-forest/85 via-forest/30 to-transparent sm:h-44" />
                  <div className="absolute right-5 bottom-5 left-5 text-ivory sm:bottom-20">
                    <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-champagne">
                      Dimahading · Dima Hasao
                    </p>
                    <p className="mt-1 font-display text-2xl leading-tight">
                      Sunlit Arch Bedroom
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Frosted Crest Badge */}
              <div className="soft-card-shadow mt-4 flex items-center justify-between gap-3 rounded-2xl border border-rule bg-ivory/95 p-3 backdrop-blur-md sm:absolute sm:-bottom-6 sm:left-5 sm:right-5 sm:mt-0 sm:p-3.5">
                <div className="flex min-w-0 items-center gap-3">
                  <img
                    src={HOMESTAY_INFO.logoSrc}
                    alt="Official Vacation Homestay crest"
                    width={1600}
                    height={1066}
                    className="h-11 w-16 shrink-0 rounded-xl border border-rule object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate font-display text-lg font-medium leading-none text-forest">
                      {HOMESTAY_INFO.name}
                    </p>
                    <p className="mt-1 truncate text-[11px] text-sage">
                      Check-in {HOMESTAY_INFO.checkIn}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1.5 rounded-full bg-linen px-3 py-1.5 text-[11px] font-medium text-forest">
                  <SunHorizon size={15} weight="duotone" className="text-terracotta" aria-hidden="true" />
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
