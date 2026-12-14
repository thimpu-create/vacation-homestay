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

const ROMAN_NUMERALS = ['I', 'II', 'III'];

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

    const handleClose = () => setSelectedIndex(null);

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
    <section id="spaces" className="border-b border-rule bg-ivory py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Heading */}
        <div className="flex flex-col justify-between gap-6 border-b border-rule pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-terracotta">
              The Living Quarters
            </p>
            <h2 className="mt-2.5 font-display text-4xl font-normal tracking-tight text-forest sm:text-5xl">
              Sunlit rooms &amp; <span className="italic text-terracotta">unhurried calm</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-sage">
            Every photo is captured directly inside our Dimahading home — high ceilings, arched
            timber windows, cool veined stone floors, and private attached western baths.
          </p>
        </div>

        {/* Alternating Serene Editorial Spreads */}
        <div className="divide-y divide-rule">
          {ROOMS.map((room, index) => {
            const galleryMatch = GALLERY_ITEMS.findIndex((g) => g.src === room.image);
            const reverseDesktop = index % 2 === 1;
            const numeral = ROMAN_NUMERALS[index] ?? String(index + 1);

            return (
              <article
                key={room.id}
                className="grid items-center gap-7 py-10 sm:gap-12 sm:py-16 lg:grid-cols-12"
              >
                <div className={`lg:col-span-6 ${reverseDesktop ? 'lg:order-2' : 'lg:order-1'}`}>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory('all');
                      openLightbox(galleryMatch >= 0 ? galleryMatch : 0);
                    }}
                    aria-label={`View full photo of ${room.name}`}
                    className="soft-card-shadow group relative block w-full cursor-pointer overflow-hidden rounded-3xl border border-rule bg-oat p-2 text-left"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-linen">
                      <img
                        src={room.image}
                        alt={room.name}
                        width={room.width}
                        height={room.height}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                      <span className="absolute right-3.5 bottom-3.5 inline-flex items-center gap-1.5 rounded-full bg-forest/80 px-3.5 py-1.5 text-xs font-medium text-ivory backdrop-blur-md">
                        <ArrowsOutSimple size={14} weight="bold" aria-hidden="true" />
                        <span>View</span>
                      </span>
                    </div>
                  </button>
                </div>

                <div
                  className={`flex flex-col justify-between lg:col-span-6 ${
                    reverseDesktop ? 'lg:order-1 lg:pr-6' : 'lg:order-2 lg:pl-6'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="rounded-full bg-linen px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-terracotta">
                        {room.tag}
                      </span>
                      <span className="font-display text-4xl italic text-forest/20 sm:text-5xl">
                        {numeral}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-3xl font-normal text-forest sm:text-4xl">
                      {room.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-sage sm:text-base">
                      {room.summary}
                    </p>
                  </div>

                  <ul className="mt-6 grid gap-2.5 border-t border-rule pt-5 text-sm text-forest sm:grid-cols-2">
                    {room.amenities.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle
                          size={17}
                          weight="duotone"
                          className="mt-0.5 shrink-0 text-terracotta"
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

        {/* Asymmetric Bento Gallery */}
        <div className="mt-6 border-t border-rule pt-12 sm:pt-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <Images size={22} weight="duotone" className="text-terracotta" aria-hidden="true" />
              <h3 className="font-display text-3xl font-normal text-forest">
                Inside the Homestay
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
                    className={`min-h-10 shrink-0 cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-forest text-ivory shadow-xs'
                        : 'border border-rule bg-oat text-forest hover:bg-linen'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {filteredPhotos.map((item, idx) => {
              const isHeroTile = activeCategory === 'all' && idx === 0;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openLightbox(idx)}
                  className={`group relative cursor-pointer overflow-hidden rounded-2xl border border-rule bg-oat text-left transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${
                    isHeroTile ? 'col-span-2 row-span-2' : ''
                  }`}
                >
                  <div
                    className={`relative w-full overflow-hidden bg-linen ${
                      isHeroTile ? 'aspect-[4/3] lg:h-full lg:aspect-auto' : 'aspect-[4/3]'
                    }`}
                  >
                    <img
                      src={item.src}
                      alt={item.title}
                      width={item.width}
                      height={item.height}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-forest/80 via-forest/20 to-transparent" />
                    <div className="absolute right-3 bottom-3 left-3 text-ivory">
                      <p className="text-xs font-medium sm:text-sm">{item.title}</p>
                      {isHeroTile && (
                        <p className="mt-0.5 hidden text-xs text-ivory/80 sm:block">
                          {item.caption}
                        </p>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Serene Native <dialog> Lightbox */}
      <dialog
        ref={dialogRef}
        aria-labelledby="lightbox-title"
        {...({ closedby: 'any' } as Record<string, string>)}
        className="w-[calc(100vw-1rem)] text-ivory sm:w-full"
      >
        {activePhoto && (
          <div className="relative flex flex-col overflow-hidden rounded-3xl border border-white/15 bg-forest shadow-2xl">
            <div className="flex items-start justify-between gap-3 border-b border-rule-dark px-5 py-3.5 sm:items-center sm:px-6">
              <div className="min-w-0">
                <h1
                  id="lightbox-title"
                  className="truncate font-display text-xl font-normal text-ivory sm:text-2xl"
                >
                  {activePhoto.title}
                </h1>
                <p className="mt-0.5 line-clamp-2 text-xs text-ivory/75">{activePhoto.caption}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                <span className="font-mono text-xs tabular-nums text-champagne">
                  {(selectedIndex ?? 0) + 1} / {filteredPhotos.length}
                </span>
                <button
                  type="button"
                  onClick={closeLightbox}
                  autoFocus
                  aria-label="Close photo viewer"
                  className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-ivory transition-colors hover:bg-white/20"
                >
                  <X size={19} weight="bold" aria-hidden="true" />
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
              className="relative flex max-h-[65dvh] items-center justify-center bg-black/45 p-3 sm:max-h-[74dvh] sm:p-6"
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                width={activePhoto.width}
                height={activePhoto.height}
                className="max-h-[60dvh] w-auto rounded-xl object-contain sm:max-h-[68dvh]"
              />

              {filteredPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photo"
                    className="absolute left-4 top-1/2 hidden min-h-11 min-w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-forest/85 text-ivory backdrop-blur-md transition-colors hover:bg-forest sm:inline-flex"
                  >
                    <CaretLeft size={20} weight="bold" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="absolute right-4 top-1/2 hidden min-h-11 min-w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-forest/85 text-ivory backdrop-blur-md transition-colors hover:bg-forest sm:inline-flex"
                  >
                    <CaretRight size={20} weight="bold" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {filteredPhotos.length > 1 && (
              <div className="flex items-center justify-between gap-3 border-t border-rule-dark px-4 py-3 sm:hidden">
                <button
                  type="button"
                  onClick={showPrev}
                  className="inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/10 text-xs font-medium text-ivory"
                >
                  <CaretLeft size={15} weight="bold" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  className="inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/10 text-xs font-medium text-ivory"
                >
                  <span>Next</span>
                  <CaretRight size={15} weight="bold" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        )}
      </dialog>
    </section>
  );
}
