import { useState } from 'react';
import {
  ArrowSquareOut,
  Check,
  Copy,
  MapPin,
  Phone,
  WhatsappLogo,
} from '@phosphor-icons/react';
import { CONTACTS, HOMESTAY_INFO } from '../data/homestayData';

const MAP_VIEWS = [
  {
    id: 'nh627',
    label: 'NH 627 View',
    src: '/images/map-dimahading-nh627.jpeg',
    alt: 'Satellite map of Dima Hading along National Highway 627 near Presbyterian Church and Brothers Carwash',
    caption: 'Direct frontage along National Highway 627 in Dima Hading, Umrangso.',
  },
  {
    id: 'pin',
    label: 'Property Pin',
    src: '/images/map-property-pin.jpeg',
    alt: 'Close-up satellite view showing Vacation Homestay property pin in Dimahading',
    caption: 'Quiet residential compound tucked right off the main highway.',
  },
  {
    id: 'neighborhood',
    label: 'Neighborhood',
    src: '/images/map-neighborhood.jpeg',
    alt: 'Satellite neighborhood view showing Dima Hading junction and Highway 627',
    caption: 'Simple arrival from Dima Hading junction, Lumding road, and Umrangso town.',
  },
];

export function LocationAndBooking() {
  const [mapView, setMapView] = useState(MAP_VIEWS[0].id);
  const [copiedPhoneId, setCopiedPhoneId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState('');

  const activeMap = MAP_VIEWS.find((v) => v.id === mapView) ?? MAP_VIEWS[0];

  const handleCopyPhone = async (contactId: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedPhoneId(contactId);
      setStatusMessage(`Copied ${text} to clipboard.`);
      window.setTimeout(() => setCopiedPhoneId(null), 2200);
    } catch {
      setStatusMessage(`Call or WhatsApp ${text} directly.`);
    }
  };

  return (
    <section id="location" className="bg-stone py-14 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 border-b border-hairline pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="font-mono text-xs uppercase tracking-widest text-amber">
              03 // Coordinates &amp; Host Desk
            </span>
            <h2 className="mt-2 font-display text-3xl font-normal tracking-tight text-obsidian sm:text-5xl">
              Direct arrival on <span className="italic">NH 627</span>
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-ink-muted lg:col-span-5">
            Dimahading, Umrangso, Dima Hasao, Assam — PIN 788931. Check-in {HOMESTAY_INFO.checkIn}{' '}
            · Check-out {HOMESTAY_INFO.checkOut}.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
          {/* Left Column: Address & Host Phone Directory */}
          <div className="flex flex-col justify-between border border-hairline bg-chalk p-5 sm:p-7 lg:col-span-6">
            <div>
              <div className="flex items-start gap-3.5 border-b border-hairline pb-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-obsidian text-amber-bright">
                  <MapPin size={21} weight="duotone" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-2xl font-normal text-obsidian">
                    {HOMESTAY_INFO.name}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-obsidian">
                    {HOMESTAY_INFO.addressLine1}, {HOMESTAY_INFO.addressLine2}
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">
                    {HOMESTAY_INFO.highway} · {HOMESTAY_INFO.landmark}
                  </p>
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {CONTACTS.map((contact) => (
                  <div
                    key={contact.id}
                    className="flex flex-col justify-between border border-hairline bg-stone p-4"
                  >
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                        {contact.label}
                      </p>
                      <p className="mt-1 font-mono text-base font-bold tabular-nums text-obsidian">
                        {contact.display}
                      </p>
                    </div>
                    <div className="mt-3.5 flex items-center gap-2">
                      <a
                        href={contact.telHref}
                        className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 bg-obsidian px-3 text-xs font-bold uppercase tracking-wider text-stone transition-colors hover:bg-charcoal"
                      >
                        <Phone size={14} weight="bold" aria-hidden="true" />
                        <span>Call</span>
                      </a>
                      <a
                        href={`https://wa.me/${contact.waDigits}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 border border-obsidian bg-chalk px-3 text-xs font-bold uppercase tracking-wider text-obsidian transition-colors hover:bg-linen"
                      >
                        <WhatsappLogo size={14} weight="fill" aria-hidden="true" />
                        <span>Chat</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopyPhone(contact.id, contact.display)}
                        aria-label={`Copy phone number ${contact.display}`}
                        className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center border border-hairline bg-chalk text-ink-muted transition-colors hover:border-obsidian hover:text-obsidian"
                      >
                        {copiedPhoneId === contact.id ? (
                          <Check size={16} weight="bold" className="text-amber" aria-hidden="true" />
                        ) : (
                          <Copy size={16} weight="regular" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 border-t border-hairline pt-4">
              <p role="status" aria-live="polite" className="min-h-5 font-mono text-xs text-ink-muted">
                {statusMessage ||
                  'Direct host booking · Zero commission or platform fees.'}
              </p>
            </div>
          </div>

          {/* Right Column: Obsidian Satellite Map Blueprint */}
          <div className="flex flex-col justify-between border border-hairline-dark bg-obsidian p-5 text-stone sm:p-7 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline-dark pb-4">
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Satellite map views">
                {MAP_VIEWS.map((view) => (
                  <button
                    key={view.id}
                    type="button"
                    aria-pressed={mapView === view.id}
                    onClick={() => setMapView(view.id)}
                    className={`min-h-9 cursor-pointer px-3 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors ${
                      mapView === view.id
                        ? 'bg-amber text-white'
                        : 'border border-hairline-dark bg-charcoal text-mist hover:text-stone'
                    }`}
                  >
                    {view.label}
                  </button>
                ))}
              </div>

              <a
                href={HOMESTAY_INFO.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-amber-bright hover:underline"
              >
                <span>Open Maps</span>
                <ArrowSquareOut size={14} weight="bold" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-5 grid flex-1 items-center gap-5 sm:grid-cols-12">
              <a
                href={HOMESTAY_INFO.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${activeMap.label} (${HOMESTAY_INFO.coordinates}) in Google Maps`}
                className="group relative overflow-hidden border border-hairline-dark bg-charcoal sm:col-span-5"
              >
                <img
                  src={activeMap.src}
                  alt={activeMap.alt}
                  width={740}
                  height={1600}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03] sm:aspect-[4/5]"
                />
                <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 bg-obsidian/90 px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-bright">
                  <span>Open Pin</span>
                  <ArrowSquareOut size={12} weight="bold" aria-hidden="true" />
                </span>
              </a>

              <div className="space-y-3.5 sm:col-span-7">
                <span className="inline-block border border-amber-bright/40 bg-amber/15 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-amber-bright tabular-nums">
                  GPS · {HOMESTAY_INFO.coordinates}
                </span>
                <h3 className="font-display text-2xl font-normal text-stone sm:text-3xl">
                  {activeMap.label}
                </h3>
                <p className="text-sm leading-relaxed text-mist">{activeMap.caption}</p>
                <a
                  href={HOMESTAY_INFO.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 bg-amber px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-amber-hover"
                >
                  <MapPin size={15} weight="fill" aria-hidden="true" />
                  <span>Navigate in Google Maps</span>
                  <ArrowSquareOut size={14} weight="bold" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
