import { MapPin, Phone, WhatsappLogo } from '@phosphor-icons/react';
import { CONTACTS, HOMESTAY_INFO } from '../data/homestayData';

export function Footer() {
  const primary = CONTACTS[0];
  const secondary = CONTACTS[1];

  return (
    <>
      <footer className="border-t border-rule bg-pine pb-24 text-white md:pb-12">
        <div className="woven-band" aria-hidden="true" />
        <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3.5">
                <img
                  src={HOMESTAY_INFO.logoSrc}
                  alt="Vacation Homestay logo"
                  width={1600}
                  height={1066}
                  loading="lazy"
                  className="h-14 w-20 rounded-lg border border-white/20 bg-white object-cover"
                />
                <div>
                  <p className="font-display text-2xl font-semibold text-white">
                    {HOMESTAY_INFO.name}
                  </p>
                  <p className="font-mono text-xs uppercase tracking-wider text-amber-200">
                    NH 627 · Umrangso · Assam
                  </p>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/80">
                Clean rooms, private western baths, and genuine local hospitality right along the
                highway in Dimahading — your gateway to Umrangso Lake, Garampani, and Panimur.
              </p>
            </div>

            <div className="md:col-span-4">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-200">
                Address &amp; Landmarks
              </h2>
              <a
                href={HOMESTAY_INFO.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-white/90 hover:text-amber-200"
              >
                <MapPin size={18} weight="duotone" className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>
                  {HOMESTAY_INFO.addressLine1}
                  <br />
                  {HOMESTAY_INFO.addressLine2}
                  <br />
                  <span className="text-white/70">{HOMESTAY_INFO.landmark}</span>
                </span>
              </a>
            </div>

            <div className="md:col-span-3">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-200">
                Direct Host Numbers
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm">
                <li>
                  <a
                    href={primary.telHref}
                    className="inline-flex items-center gap-2 font-semibold tabular-nums text-white hover:text-amber-200"
                  >
                    <Phone size={16} weight="bold" aria-hidden="true" />
                    <span>{primary.display} (WhatsApp)</span>
                  </a>
                </li>
                <li>
                  <a
                    href={secondary.telHref}
                    className="inline-flex items-center gap-2 font-semibold tabular-nums text-white hover:text-amber-200"
                  >
                    <Phone size={16} weight="bold" aria-hidden="true" />
                    <span>{secondary.display}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/70 sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} {HOMESTAY_INFO.name}, Dimahading, Umrangso.
            </p>
            <div className="flex flex-wrap gap-5">
              <a href="#spaces" className="hover:text-white">
                Rooms &amp; Photos
              </a>
              <a href="#explore" className="hover:text-white">
                Attractions
              </a>
              <a href="#location" className="hover:text-white">
                Location &amp; Map
              </a>
              <a
                href={HOMESTAY_INFO.whatsappBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                Book on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom Quick-Action Bar with iOS safe-area inset */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-rule bg-surface/95 px-3 pt-2.5 pb-[calc(0.65rem+env(safe-area-inset-bottom))] shadow-[0_-4px_20px_rgba(23,34,27,0.08)] backdrop-blur-md md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <a
            href={primary.telHref}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-pine bg-canvas px-3 text-sm font-semibold text-pine"
          >
            <Phone size={18} weight="bold" aria-hidden="true" />
            <span>Call Host</span>
          </a>
          <a
            href={HOMESTAY_INFO.whatsappBookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-sunset px-3 text-sm font-semibold text-white"
          >
            <WhatsappLogo size={18} weight="fill" aria-hidden="true" />
            <span>WhatsApp Book</span>
          </a>
        </div>
      </div>
    </>
  );
}
