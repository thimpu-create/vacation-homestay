import { MapPin, Phone, WhatsappLogo } from '@phosphor-icons/react';
import { CONTACTS, HOMESTAY_INFO } from '../data/homestayData';

export function Footer() {
  const primary = CONTACTS[0];
  const secondary = CONTACTS[1];

  return (
    <>
      <footer className="border-t border-hairline-dark bg-obsidian pb-24 text-stone md:pb-12">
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
                  className="h-12 w-18 border border-white/20 bg-white object-cover"
                />
                <div>
                  <p className="font-display text-2xl font-normal text-stone">
                    {HOMESTAY_INFO.name}
                  </p>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-amber-bright">
                    NH-627 · UMRANGSO · ASSAM
                  </p>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-mist">
                Clean rooms, private western baths, and genuine Dima Hasao hospitality right along
                Highway 627 in Dimahading.
              </p>
            </div>

            <div className="md:col-span-4">
              <h2 className="font-mono text-[11px] font-bold uppercase tracking-widest text-amber-bright">
                Address &amp; Pin
              </h2>
              <a
                href={HOMESTAY_INFO.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-stone/90 hover:text-amber-bright"
              >
                <MapPin size={17} weight="duotone" className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>
                  {HOMESTAY_INFO.addressLine1}
                  <br />
                  {HOMESTAY_INFO.addressLine2}
                  <br />
                  <span className="font-mono text-xs text-mist">{HOMESTAY_INFO.coordinates}</span>
                </span>
              </a>
            </div>

            <div className="md:col-span-3">
              <h2 className="font-mono text-[11px] font-bold uppercase tracking-widest text-amber-bright">
                Direct Host Lines
              </h2>
              <ul className="mt-3 space-y-2.5 font-mono text-xs">
                <li>
                  <a
                    href={primary.telHref}
                    className="inline-flex items-center gap-2 font-bold tabular-nums text-stone hover:text-amber-bright"
                  >
                    <Phone size={15} weight="bold" aria-hidden="true" />
                    <span>{primary.display} (WhatsApp)</span>
                  </a>
                </li>
                <li>
                  <a
                    href={secondary.telHref}
                    className="inline-flex items-center gap-2 font-bold tabular-nums text-stone hover:text-amber-bright"
                  >
                    <Phone size={15} weight="bold" aria-hidden="true" />
                    <span>{secondary.display}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-hairline-dark pt-6 font-mono text-[11px] text-mist sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} {HOMESTAY_INFO.name} · Dimahading, Umrangso
            </p>
            <div className="flex flex-wrap gap-6 uppercase tracking-wider">
              <a href="#spaces" className="hover:text-stone">
                Spaces
              </a>
              <a href="#explore" className="hover:text-stone">
                Umrangso
              </a>
              <a href="#location" className="hover:text-stone">
                Location
              </a>
              <a
                href={HOMESTAY_INFO.whatsappBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-bright hover:underline"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Quick-Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-hairline-dark bg-obsidian/95 px-3 pt-2.5 pb-[calc(0.65rem+env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <a
            href={primary.telHref}
            className="inline-flex min-h-12 items-center justify-center gap-2 border border-hairline-dark bg-charcoal px-3 font-mono text-xs font-bold uppercase tracking-wider text-stone"
          >
            <Phone size={16} weight="bold" aria-hidden="true" />
            <span>Call Host</span>
          </a>
          <a
            href={HOMESTAY_INFO.whatsappBookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 bg-amber px-3 text-xs font-bold uppercase tracking-wider text-white"
          >
            <WhatsappLogo size={17} weight="fill" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </>
  );
}
