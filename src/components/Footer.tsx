import { MapPin, Phone, WhatsappLogo } from '@phosphor-icons/react';
import { CONTACTS, HOMESTAY_INFO } from '../data/homestayData';

export function Footer() {
  const primary = CONTACTS[0];
  const secondary = CONTACTS[1];

  return (
    <>
      <footer className="relative overflow-hidden border-t border-rule-dark bg-forest pb-24 text-ivory md:pb-12">
        <div
          aria-hidden="true"
          className="dimasa-fringe-bg pointer-events-none absolute inset-0 opacity-[0.06]"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3.5">
                <img
                  src={HOMESTAY_INFO.logoSrc}
                  alt="Vacation Homestay logo"
                  width={1600}
                  height={1066}
                  loading="lazy"
                  className="h-12 w-18 rounded-xl border border-white/20 bg-white object-cover"
                />
                <div>
                  <p className="font-display text-2xl font-normal text-ivory">
                    {HOMESTAY_INFO.name}
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-champagne">
                    NH 627 · Umrangso · Assam
                  </p>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/75">
                Sunlit rooms, clean attached western baths, and warm Dima Hasao hospitality right
                along Highway 627 in Dimahading.
              </p>
            </div>

            <div className="md:col-span-4">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-champagne">
                Address &amp; Coordinates
              </h2>
              <a
                href={HOMESTAY_INFO.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-start gap-2.5 text-sm leading-relaxed text-ivory/90 hover:text-champagne"
              >
                <MapPin size={17} weight="duotone" className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>
                  {HOMESTAY_INFO.addressLine1}
                  <br />
                  {HOMESTAY_INFO.addressLine2}
                  <br />
                  <span className="font-mono text-xs text-ivory/65">
                    {HOMESTAY_INFO.coordinates}
                  </span>
                </span>
              </a>
            </div>

            <div className="md:col-span-3">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-champagne">
                Direct Host Lines
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm">
                <li>
                  <a
                    href={primary.telHref}
                    className="inline-flex items-center gap-2 font-medium tabular-nums text-ivory hover:text-champagne"
                  >
                    <Phone size={15} weight="duotone" aria-hidden="true" />
                    <span>{primary.display} (WhatsApp)</span>
                  </a>
                </li>
                <li>
                  <a
                    href={secondary.telHref}
                    className="inline-flex items-center gap-2 font-medium tabular-nums text-ivory hover:text-champagne"
                  >
                    <Phone size={15} weight="duotone" aria-hidden="true" />
                    <span>{secondary.display}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-rule-dark pt-6 text-xs text-ivory/65 sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} {HOMESTAY_INFO.name} · Dimahading, Umrangso
            </p>
            <div className="flex flex-wrap gap-6">
              <a href="#spaces" className="hover:text-ivory">
                Rooms
              </a>
              <a href="#explore" className="hover:text-ivory">
                Umrangso
              </a>
              <a href="#location" className="hover:text-ivory">
                Location
              </a>
              <a
                href={HOMESTAY_INFO.whatsappBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-champagne hover:underline"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Frosted Sticky Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-rule bg-ivory/90 px-3 pt-2.5 pb-[calc(0.65rem+env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(22,35,28,0.08)] backdrop-blur-xl md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <a
            href={primary.telHref}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-rule bg-oat px-3 text-sm font-medium text-forest"
          >
            <Phone size={16} weight="duotone" className="text-terracotta" aria-hidden="true" />
            <span>Call Host</span>
          </a>
          <a
            href={HOMESTAY_INFO.whatsappBookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-forest px-3 text-sm font-semibold text-ivory"
          >
            <WhatsappLogo size={17} weight="fill" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </>
  );
}
