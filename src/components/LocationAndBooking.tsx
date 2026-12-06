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
    caption: 'Direct frontage along Highway 627 in Dima Hading, Umrangso.',
  },
  {
    id: 'pin',
    label: 'Property Pin',
    src: '/images/map-property-pin.jpeg',
    alt: 'Close-up satellite view showing Vacation Homestay property pin in Dimahading',
    caption: 'Quiet residential compound tucked just off the main road.',
  },
  {
    id: 'neighborhood',
    label: 'Neighborhood',
    src: '/images/map-neighborhood.jpeg',
    alt: 'Satellite neighborhood view showing Dima Hading junction and Highway 627',
    caption: 'Easy access from Dima Hading junction, Lumding road, and Umrangso town.',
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
    <section id="location" className="bg-sand/55 py-12 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-kopili">
            Find Us &amp; Connect Directly
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-pine sm:text-4xl">
            Dimahading, Umrangso — easy highway arrival
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            No hidden mountain alleyways or confusing detours. We sit directly along the Dimahading
            stretch of National Highway 627 in Dima Hasao (PIN 788931). Check-in{' '}
            {HOMESTAY_INFO.checkIn} · Check-out {HOMESTAY_INFO.checkOut}.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
          {/* Left Column: Address & Direct Contact Cards */}
          <div className="flex flex-col justify-between rounded-2xl border border-rule bg-surface p-5 shadow-xs sm:p-6 lg:col-span-6">
            <div>
              <div className="flex items-start gap-3.5 border-b border-rule pb-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-pine text-white">
                  <MapPin size={22} weight="duotone" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-2xl font-semibold text-pine">
                    {HOMESTAY_INFO.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-ink">
                    {HOMESTAY_INFO.addressLine1}, {HOMESTAY_INFO.addressLine2}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    {HOMESTAY_INFO.highway} · {HOMESTAY_INFO.landmark}
                  </p>
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {CONTACTS.map((contact) => (
                  <div
                    key={contact.id}
                    className="flex flex-col justify-between rounded-xl border border-rule bg-canvas p-3.5"
                  >
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                        {contact.label}
                      </p>
                      <p className="mt-1 text-base font-bold tabular-nums text-pine">
                        {contact.display}
                      </p>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <a
                        href={contact.telHref}
                        className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-lg bg-pine px-3 text-xs font-semibold text-white transition-colors hover:bg-pine-light"
                      >
                        <Phone size={15} weight="bold" aria-hidden="true" />
                        <span>Call</span>
                      </a>
                      <a
                        href={`https://wa.me/${contact.waDigits}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-lg border border-pine/25 bg-surface px-3 text-xs font-semibold text-pine transition-colors hover:bg-sand"
                      >
                        <WhatsappLogo size={15} weight="fill" aria-hidden="true" />
                        <span>WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopyPhone(contact.id, contact.display)}
                        aria-label={`Copy phone number ${contact.display}`}
                        className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-lg border border-rule bg-surface text-muted transition-colors hover:text-pine"
                      >
                        {copiedPhoneId === contact.id ? (
                          <Check size={16} weight="bold" className="text-pine" aria-hidden="true" />
                        ) : (
                          <Copy size={16} weight="regular" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 border-t border-rule pt-4">
              <p role="status" aria-live="polite" className="min-h-5 text-xs font-medium text-pine">
                {statusMessage ||
                  'Reach either host directly by call or WhatsApp — zero platform fees.'}
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Satellite Pin Card */}
          <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-rule bg-surface p-5 shadow-xs sm:p-6 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Satellite map views">
                {MAP_VIEWS.map((view) => (
                  <button
                    key={view.id}
                    type="button"
                    aria-pressed={mapView === view.id}
                    onClick={() => setMapView(view.id)}
                    className={`min-h-9 cursor-pointer rounded-lg px-3 text-xs font-semibold transition-colors ${
                      mapView === view.id
                        ? 'bg-kopili text-white'
                        : 'bg-canvas text-ink hover:bg-sand'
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
                className="inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold text-sunset hover:underline"
              >
                <span>Open Google Maps</span>
                <ArrowSquareOut size={14} weight="bold" aria-hidden="true" />
              </a>
            </div>

            <div className="grid flex-1 items-center gap-4 sm:grid-cols-12">
              <a
                href={HOMESTAY_INFO.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${activeMap.label} (${HOMESTAY_INFO.coordinates}) in Google Maps`}
                className="group relative overflow-hidden rounded-xl border border-rule bg-sand sm:col-span-5"
              >
                <img
                  src={activeMap.src}
                  alt={activeMap.alt}
                  width={740}
                  height={1600}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03] sm:aspect-[4/5]"
                />
                <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-lg bg-ink/80 px-2.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur-xs">
                  <span>Open Map</span>
                  <ArrowSquareOut size={13} weight="bold" aria-hidden="true" />
                </span>
              </a>

              <div className="space-y-3 sm:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-block rounded-md bg-kopili/10 px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-kopili">
                    GPS Reference Snapshot
                  </span>
                  <span className="font-mono text-[11px] font-medium tabular-nums text-pine">
                    {HOMESTAY_INFO.coordinates}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-pine">
                  {activeMap.label}
                </h3>
                <p className="text-sm leading-relaxed text-muted">{activeMap.caption}</p>
                <a
                  href={HOMESTAY_INFO.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-kopili px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-pine"
                >
                  <MapPin size={16} weight="fill" aria-hidden="true" />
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
