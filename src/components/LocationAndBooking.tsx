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
    caption: 'Peaceful residential compound tucked right off the main highway.',
  },
  {
    id: 'neighborhood',
    label: 'Neighborhood',
    src: '/images/map-neighborhood.jpeg',
    alt: 'Satellite neighborhood view showing Dima Hading junction and Highway 627',
    caption: 'Easy arrival from Dima Hading junction, Lumding road, and Umrangso town.',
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
    <section id="location" className="bg-oat py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-rule pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-terracotta">
              Find Us &amp; Connect
            </p>
            <h2 className="mt-2.5 font-display text-4xl font-normal tracking-tight text-forest sm:text-5xl">
              Effortless arrival on <span className="italic text-terracotta">Highway 627</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-sage">
            {HOMESTAY_INFO.addressLine1}, {HOMESTAY_INFO.addressLine2}. Check-in{' '}
            {HOMESTAY_INFO.checkIn} · Check-out {HOMESTAY_INFO.checkOut}.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
          {/* Left Column: Ivory Address & Direct Host Cards */}
          <div className="soft-card-shadow flex flex-col justify-between rounded-3xl border border-rule bg-ivory p-6 sm:p-8 lg:col-span-6">
            <div>
              <div className="flex items-start gap-4 border-b border-rule pb-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-forest text-champagne">
                  <MapPin size={22} weight="duotone" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-3xl font-normal text-forest">
                    {HOMESTAY_INFO.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-forest">
                    {HOMESTAY_INFO.addressLine1}, {HOMESTAY_INFO.addressLine2}
                  </p>
                  <p className="mt-1 text-xs text-sage">
                    {HOMESTAY_INFO.highway} · {HOMESTAY_INFO.landmark}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {CONTACTS.map((contact) => (
                  <div
                    key={contact.id}
                    className="flex flex-col justify-between rounded-2xl border border-rule bg-oat p-4"
                  >
                    <div>
                      <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-sage">
                        {contact.label}
                      </p>
                      <p className="mt-1.5 text-base font-semibold tabular-nums text-forest">
                        {contact.display}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center gap-2">
                      <a
                        href={contact.telHref}
                        className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-full bg-forest px-3 text-xs font-semibold text-ivory transition-colors hover:bg-forest-soft"
                      >
                        <Phone size={14} weight="bold" aria-hidden="true" />
                        <span>Call</span>
                      </a>
                      <a
                        href={`https://wa.me/${contact.waDigits}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-full border border-rule bg-ivory px-3 text-xs font-semibold text-forest transition-colors hover:bg-linen"
                      >
                        <WhatsappLogo size={15} weight="fill" className="text-terracotta" aria-hidden="true" />
                        <span>Chat</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopyPhone(contact.id, contact.display)}
                        aria-label={`Copy phone number ${contact.display}`}
                        className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-full border border-rule bg-ivory text-sage transition-colors hover:text-forest"
                      >
                        {copiedPhoneId === contact.id ? (
                          <Check size={16} weight="bold" className="text-terracotta" aria-hidden="true" />
                        ) : (
                          <Copy size={16} weight="regular" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 border-t border-rule pt-4">
              <p role="status" aria-live="polite" className="min-h-5 text-xs font-medium text-sage">
                {statusMessage || 'Direct host booking — zero platform or commission fees.'}
              </p>
            </div>
          </div>

          {/* Right Column: Velvet Pine Satellite Map Card */}
          <div className="soft-card-shadow flex flex-col justify-between rounded-3xl border border-rule bg-forest p-6 text-ivory sm:p-8 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule-dark pb-4">
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Satellite map views">
                {MAP_VIEWS.map((view) => (
                  <button
                    key={view.id}
                    type="button"
                    aria-pressed={mapView === view.id}
                    onClick={() => setMapView(view.id)}
                    className={`min-h-9 cursor-pointer rounded-full px-3.5 text-xs font-medium transition-colors ${
                      mapView === view.id
                        ? 'bg-champagne text-forest'
                        : 'bg-forest-soft text-ivory/80 hover:text-ivory'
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
                className="inline-flex min-h-9 items-center gap-1.5 text-xs font-medium text-champagne hover:underline"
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
                className="group relative overflow-hidden rounded-2xl border border-white/15 bg-forest-soft sm:col-span-5"
              >
                <img
                  src={activeMap.src}
                  alt={activeMap.alt}
                  width={740}
                  height={1600}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04] sm:aspect-[4/5]"
                />
                <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full bg-forest/85 px-3 py-1.5 text-[11px] font-medium text-champagne backdrop-blur-md">
                  <span>Open Pin</span>
                  <ArrowSquareOut size={12} weight="bold" aria-hidden="true" />
                </span>
              </a>

              <div className="space-y-3.5 sm:col-span-7">
                <span className="inline-block rounded-full border border-champagne/30 bg-champagne/10 px-3 py-1 font-mono text-[10px] tracking-wider text-champagne tabular-nums">
                  {HOMESTAY_INFO.coordinates}
                </span>
                <h3 className="font-display text-3xl font-normal text-ivory">
                  {activeMap.label}
                </h3>
                <p className="text-sm leading-relaxed text-ivory/75">{activeMap.caption}</p>
                <a
                  href={HOMESTAY_INFO.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-terracotta px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-terracotta-hover"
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
