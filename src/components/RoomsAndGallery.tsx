import { useEffect, useRef, useState } from 'react';
import {
  ArrowsOutSimple,
  CaretLeft,
  CaretRight,
  CheckCircle,
  Images,
  X,
} from '@phosphor-icons/react';
import { GALLERY_ITEMS, ROOMS, type GalleryItem } from '../data/homestayData';

type CategoryFilter = 'all' | GalleryItem['category'];

const FILTER_OPTIONS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All Photos' },
  { id: 'bedrooms', label: 'Bedrooms' },
  { id: 'bathrooms', label: 'Bathrooms' },
  { id: 'exterior', label: 'Exterior' },
];

export function RoomsAndGallery() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStartX = useRef<number | null>(null);

  const filteredPhotos =
    activeCategory === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const openLightbox = (index: number) => {
    setSelectedIndex(index);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeLightbox = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
    setSelectedIndex(null);
  };

  const showPrev = () => {
    setSelectedIndex((prev) => {
      if (prev === null) return 0;
      return (prev - 1 + filteredPhotos.length) % filteredPhotos.length;
    });
  };

  const showNext = () => {
    setSelectedIndex((prev) => {
      if (prev === null) return 0;
      return (prev + 1) % filteredPhotos.length;
    });
  };

  // Fallback light-dismiss for browsers without `closedby="any"` (Safari) + arrow key cycling
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    const handlePointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    const handleClose = () => {
      setSelectedIndex(null);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (!dialog.open) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev === null ? 0 : (prev - 1 + filteredPhotos.length) % filteredPhotos.length,
        );
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev === null ? 0 : (prev + 1) % filteredPhotos.length));
      }
    };

    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);
    dialog.addEventListener('close', handleClose);
    dialog.addEventListener('keydown', handleKeyDown);

    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('keydown', handleKeyDown);
    };
  }, [filteredPhotos.length]);

  const activePhoto = selectedIndex !== null ? filteredPhotos[selectedIndex] : null;

  return (
    <section id="spaces" className="border-b border-rule bg-canvas py-12 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-4 border-b border-rule pb-6 md:flex-row md:items-end md:gap-6 md:pb-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-kopili">
              Comfortable &amp; Honest Spaces
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-pine sm:text-4xl">
              Rooms built for deep rest after hill drives
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Every photograph on this page is taken directly inside our Dimahading home — bright
            daylight, polished stone floors, solid wood furnishings, and clean attached western
            baths.
          </p>
        </div>

        {/* Featured 3-Card Room Breakdown */}
        <div className="mt-8 grid gap-5 sm:mt-10 sm:gap-6 lg:grid-cols-3">
          {ROOMS.map((room) => {
            const galleryMatch = GALLERY_ITEMS.findIndex((g) => g.src === room.image);
            return (
              <article
                key={room.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-rule bg-surface shadow-xs transition-shadow duration-200 hover:shadow-md"
              >
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('all');
                    openLightbox(galleryMatch >= 0 ? galleryMatch : 0);
                  }}
                  aria-label={`View full photo of ${room.name}`}
                  className="group relative aspect-[16/10] w-full cursor-pointer overflow-hidden bg-sand text-left"
                >
                  <img
                    src={room.image}
                    alt={room.name}
                    width={room.width}
                    height={room.height}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg bg-ink/75 px-2.5 py-1.5 text-xs font-medium text-white backdrop-blur-xs">
                    <ArrowsOutSimple size={14} weight="bold" aria-hidden="true" />
                    <span>Inspect</span>
                  </span>
                </button>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-sunset">
                    {room.tag}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-pine">
                    {room.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{room.summary}</p>

                  <ul className="mt-5 space-y-2 border-t border-rule pt-4 text-sm text-ink">
                    {room.amenities.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle
                          size={17}
                          weight="fill"
                          className="mt-0.5 shrink-0 text-pine"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        {/* Full Interactive Photo Gallery */}
        <div className="mt-12 sm:mt-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <Images size={22} weight="duotone" className="text-pine" aria-hidden="true" />
              <h3 className="font-display text-2xl font-semibold text-pine">
                Full Property Gallery
              </h3>
            </div>

            <div
              className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
              role="group"
              aria-label="Filter property photos"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = activeCategory === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(option.id)}
                    className={`min-h-10 shrink-0 cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'bg-pine text-white shadow-xs'
                        : 'border border-rule bg-surface text-ink hover:bg-sand'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-4 lg:grid-cols-4">
            {filteredPhotos.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => openLightbox(idx)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-rule bg-surface text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-pine/40 hover:shadow-md"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-sand">
                  <img
                    src={item.src}
                    alt={item.title}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-2.5 sm:p-3.5">
                  <p className="text-xs font-semibold leading-snug text-pine sm:text-sm">
                    {item.title}
                  </p>
                  <p className="mt-1 hidden line-clamp-2 text-xs leading-relaxed text-muted sm:block">
                    {item.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Native <dialog> Lightbox following Modern Web Guidance */}
      <dialog
        ref={dialogRef}
        aria-labelledby="lightbox-title"
        {...({ closedby: 'any' } as Record<string, string>)}
        className="w-[calc(100vw-1rem)] rounded-2xl text-white sm:w-full"
      >
        {activePhoto && (
          <div className="relative flex flex-col overflow-hidden rounded-2xl border border-white/15 bg-ink shadow-2xl">
            <div className="flex items-start justify-between gap-3 border-b border-white/10 px-4 py-3 sm:items-center sm:px-6">
              <div className="min-w-0">
                <h1
                  id="lightbox-title"
                  className="truncate font-display text-lg font-semibold text-white sm:text-xl"
                >
                  {activePhoto.title}
                </h1>
                <p className="mt-0.5 line-clamp-2 text-xs text-white/75">{activePhoto.caption}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                <span className="font-mono text-xs tabular-nums text-white/75">
                  {(selectedIndex ?? 0) + 1}/{filteredPhotos.length}
                </span>
                <button
                  type="button"
                  onClick={closeLightbox}
                  autoFocus
                  aria-label="Close photo viewer"
                  className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  <X size={20} weight="bold" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              onTouchStart={(e) => {
                touchStartX.current = e.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(e) => {
                if (touchStartX.current === null || filteredPhotos.length <= 1) return;
                const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
                const delta = endX - touchStartX.current;
                if (Math.abs(delta) > 45) {
                  if (delta > 0) showPrev();
                  else showNext();
                }
                touchStartX.current = null;
              }}
              className="relative flex max-h-[65dvh] items-center justify-center bg-black/55 p-2.5 sm:max-h-[74dvh] sm:p-6"
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                width={activePhoto.width}
                height={activePhoto.height}
                className="max-h-[60dvh] w-auto rounded-lg object-contain sm:max-h-[68dvh]"
              />

              {filteredPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 hidden min-h-11 min-w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-ink/80 text-white transition-colors hover:bg-ink sm:inline-flex"
                  >
                    <CaretLeft size={22} weight="bold" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 hidden min-h-11 min-w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-ink/80 text-white transition-colors hover:bg-ink sm:inline-flex"
                  >
                    <CaretRight size={22} weight="bold" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {filteredPhotos.length > 1 && (
              <div className="flex items-center justify-between gap-3 border-t border-white/10 px-4 py-2.5 sm:hidden">
                <button
                  type="button"
                  onClick={showPrev}
                  className="inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/10 text-xs font-semibold text-white"
                >
                  <CaretLeft size={16} weight="bold" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  className="inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/10 text-xs font-semibold text-white"
                >
                  <span>Next</span>
                  <CaretRight size={16} weight="bold" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        )}
      </dialog>
    </section>
  );
}
