import { useState } from 'react';
import { List, Phone, WhatsappLogo, X } from '@phosphor-icons/react';
import { CONTACTS, HOMESTAY_INFO } from '../data/homestayData';

const NAV_LINKS = [
  { num: '01', href: '#spaces', label: 'Spaces' },
  { num: '02', href: '#explore', label: 'Umrangso' },
  { num: '03', href: '#location', label: 'Coordinates' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const primary = CONTACTS[0];

  return (
    <header className="sticky top-0 z-40 border-b border-hairline-dark bg-obsidian/95 text-stone backdrop-blur-md">
      <a
        href="#main-content"
        className="visually-hidden fixed top-3 left-3 z-50 bg-amber px-4 py-3 text-sm font-semibold text-white"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#"
          className="group flex min-w-0 items-center gap-3 pr-2 transition-opacity hover:opacity-90"
        >
          <img
            src={HOMESTAY_INFO.logoSrc}
            alt="Vacation Homestay emblem"
            width={1600}
            height={1066}
            className="h-9 w-13 shrink-0 border border-white/20 bg-white object-cover sm:h-10 sm:w-14"
          />
          <div className="min-w-0">
            <span className="block truncate font-display text-lg font-semibold leading-none tracking-tight text-stone sm:text-xl">
              {HOMESTAY_INFO.name}
            </span>
            <span className="mt-1 block truncate font-mono text-[10px] uppercase tracking-widest text-mist">
              NH-627 · DIMAHADING
            </span>
          </div>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group inline-flex items-baseline gap-2 text-xs font-medium uppercase tracking-widest text-stone/80 transition-colors hover:text-amber-bright"
            >
              <span className="font-mono text-[10px] text-amber-bright">{link.num}</span>
              <span>{link.label}</span>
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={primary.telHref}
            className="inline-flex min-h-10 items-center gap-2 border border-hairline-dark bg-charcoal px-3.5 font-mono text-xs font-medium tabular-nums text-stone transition-colors hover:border-mist"
          >
            <Phone size={15} weight="bold" aria-hidden="true" />
            <span>{primary.display}</span>
          </a>
          <a
            href={HOMESTAY_INFO.whatsappBookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-2 bg-amber px-4 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-amber-hover"
          >
            <WhatsappLogo size={16} weight="fill" aria-hidden="true" />
            <span>Book Stay</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center border border-hairline-dark bg-charcoal text-stone transition-colors hover:border-mist lg:hidden"
        >
          {menuOpen ? (
            <X size={20} weight="bold" aria-hidden="true" />
          ) : (
            <List size={20} weight="bold" aria-hidden="true" />
          )}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav"
          className="border-t border-hairline-dark bg-charcoal px-4 py-4 lg:hidden"
        >
          <nav aria-label="Mobile" className="divide-y divide-hairline-dark">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-12 items-center justify-between py-2 text-sm font-semibold uppercase tracking-widest text-stone hover:text-amber-bright"
              >
                <span>{link.label}</span>
                <span className="font-mono text-xs text-amber-bright">{link.num}</span>
              </a>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-hairline-dark pt-4 sm:grid-cols-2">
            <a
              href={primary.telHref}
              className="inline-flex min-h-12 items-center justify-center gap-2 border border-hairline-dark bg-obsidian px-4 font-mono text-xs font-semibold tabular-nums text-stone"
            >
              <Phone size={17} weight="bold" aria-hidden="true" />
              <span>{primary.display}</span>
            </a>
            <a
              href={HOMESTAY_INFO.whatsappBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-12 items-center justify-center gap-2 bg-amber px-4 text-xs font-bold uppercase tracking-wider text-white"
            >
              <WhatsappLogo size={17} weight="fill" aria-hidden="true" />
              <span>Book via WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
