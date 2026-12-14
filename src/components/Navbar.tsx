import { useEffect, useRef, useState } from 'react';
import { List, Phone, WhatsappLogo, X } from '@phosphor-icons/react';
import { CONTACTS, HOMESTAY_INFO } from '../data/homestayData';

const NAV_LINKS = [
  { href: '#spaces', label: 'Rooms' },
  { href: '#explore', label: 'Umrangso' },
  { href: '#location', label: 'Location' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const primary = CONTACTS[0];

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 overflow-hidden border-b border-rule bg-oat/90 backdrop-blur-xl">
      <div
        aria-hidden="true"
        className="dimasa-woven-bg pointer-events-none absolute inset-0 opacity-[0.09]"
      />
      <a
        href="#main-content"
        className="visually-hidden fixed top-3 left-3 z-50 rounded-full bg-forest px-4 py-3 text-sm font-medium text-ivory shadow-lg"
      >
        Skip to main content
      </a>

      <div className="relative z-10 mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#"
          className="group flex min-w-0 items-center gap-3 pr-2 transition-opacity hover:opacity-85"
        >
          <img
            src={HOMESTAY_INFO.logoSrc}
            alt="Vacation Homestay emblem"
            width={1600}
            height={1066}
            className="h-10 w-14 shrink-0 rounded-xl border border-rule bg-white object-cover shadow-xs transition-transform duration-300 group-hover:scale-[1.03] sm:h-11 sm:w-16"
          />
          <div className="min-w-0">
            <span className="block truncate font-display text-2xl leading-none tracking-tight text-forest sm:text-[1.7rem]">
              {HOMESTAY_INFO.name}
            </span>
            <span className="mt-1 block truncate text-[10px] font-medium uppercase tracking-[0.18em] text-sage sm:text-[11px]">
              Dimahading · Umrangso
            </span>
          </div>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-sm font-medium tracking-wide text-forest/80 transition-colors hover:text-terracotta"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={primary.telHref}
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-rule bg-ivory px-4 text-xs font-medium tabular-nums text-forest transition-colors hover:border-forest/30 hover:bg-linen"
          >
            <Phone size={15} weight="duotone" className="text-terracotta" aria-hidden="true" />
            <span>{primary.display}</span>
          </a>
          <a
            href={HOMESTAY_INFO.whatsappBookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-2 rounded-full bg-forest px-5 text-xs font-semibold tracking-wide text-ivory transition-colors hover:bg-forest-soft"
          >
            <WhatsappLogo size={16} weight="fill" aria-hidden="true" />
            <span>Book Stay</span>
          </a>
        </div>

        <button
          ref={toggleBtnRef}
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-rule bg-ivory text-forest transition-colors hover:bg-linen lg:hidden"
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
          className="border-t border-rule bg-ivory px-4 py-5 shadow-lg lg:hidden"
        >
          <nav aria-label="Mobile" className="space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-12 items-center rounded-xl px-4 font-display text-2xl text-forest transition-colors hover:bg-linen"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-rule pt-4 sm:grid-cols-2">
            <a
              href={primary.telHref}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-rule bg-oat px-4 text-sm font-medium tabular-nums text-forest"
            >
              <Phone size={17} weight="duotone" className="text-terracotta" aria-hidden="true" />
              <span>{primary.display}</span>
            </a>
            <a
              href={HOMESTAY_INFO.whatsappBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-forest px-4 text-sm font-semibold text-ivory"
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
