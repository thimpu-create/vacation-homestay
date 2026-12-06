import { useState } from 'react';
import { List, Phone, WhatsappLogo, X } from '@phosphor-icons/react';
import { CONTACTS, HOMESTAY_INFO } from '../data/homestayData';

const NAV_LINKS = [
  { href: '#spaces', label: 'Rooms & Photos' },
  { href: '#explore', label: 'Explore Umrangso' },
  { href: '#location', label: 'Location & Map' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const primary = CONTACTS[0];

  return (
    <header className="sticky top-0 z-40 bg-canvas/95 backdrop-blur-md border-b border-rule">
      <a
        href="#main-content"
        className="visually-hidden fixed top-3 left-3 z-50 rounded-md bg-pine px-4 py-3 text-sm font-semibold text-white shadow-lg"
      >
        Skip to main content
      </a>

      <div className="woven-band" aria-hidden="true" />

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2.5 px-4 py-2.5 sm:gap-4 sm:px-6 sm:py-3 lg:px-8">
        <a
          href="#"
          className="group flex min-w-0 items-center gap-2.5 rounded-lg py-0.5 pr-1 transition-colors sm:gap-3 sm:pr-2"
        >
          <img
            src={HOMESTAY_INFO.logoSrc}
            alt="Vacation Homestay emblem"
            width={1600}
            height={1066}
            className="h-10 w-14 shrink-0 rounded-md border border-rule bg-white object-cover shadow-xs transition-transform duration-200 group-hover:scale-[1.02] sm:h-11 sm:w-16"
          />
          <div className="min-w-0">
            <span className="block truncate font-display text-lg font-bold leading-none tracking-tight text-pine sm:text-2xl">
              {HOMESTAY_INFO.name}
            </span>
            <span className="mt-1 block truncate font-mono text-[10px] uppercase tracking-wider text-muted sm:text-[11px]">
              Dimahading · Umrangso · 788931
            </span>
          </div>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink/85 transition-colors hover:text-pine"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={primary.telHref}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-rule bg-surface px-3.5 py-2 text-sm font-semibold text-pine tabular-nums transition-colors hover:border-pine hover:bg-sand"
          >
            <Phone size={17} weight="bold" aria-hidden="true" />
            <span>{primary.display}</span>
          </a>
          <a
            href={HOMESTAY_INFO.whatsappBookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-sunset px-4 py-2 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-sunset-hover"
          >
            <WhatsappLogo size={18} weight="fill" aria-hidden="true" />
            <span>Book Stay</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-rule bg-surface text-pine transition-colors hover:bg-sand lg:hidden"
        >
          {menuOpen ? (
            <X size={22} weight="bold" aria-hidden="true" />
          ) : (
            <List size={22} weight="bold" aria-hidden="true" />
          )}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav"
          className="border-t border-rule bg-surface px-4 py-4 shadow-md lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-12 items-center rounded-lg px-3 text-base font-medium text-ink hover:bg-sand"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-rule pt-4 sm:grid-cols-2">
            <a
              href={primary.telHref}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-pine bg-canvas px-4 text-sm font-semibold text-pine tabular-nums"
            >
              <Phone size={18} weight="bold" aria-hidden="true" />
              <span>Call {primary.display}</span>
            </a>
            <a
              href={HOMESTAY_INFO.whatsappBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-sunset px-4 text-sm font-semibold text-white"
            >
              <WhatsappLogo size={18} weight="fill" aria-hidden="true" />
              <span>WhatsApp Booking</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
