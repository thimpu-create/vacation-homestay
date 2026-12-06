import { useEffect, useRef, useState } from 'react';
import {
  ArrowsOutSimple,
  CaretLeft,
  CaretRight,
  Check,
  Images,
  X,
} from '@phosphor-icons/react';
import { GALLERY_ITEMS, ROOMS, type GalleryItem } from '../data/homestayData';

type CategoryFilter = 'all' | GalleryItem['category'];

const FILTER_OPTIONS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All [08]' },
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
    <section id="spaces" className="border-b border-hairline bg-stone py-14 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Chapter Header */}
        <div className="grid gap-6 border-b border-hairline pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="font-mono text-xs uppercase tracking-widest text-amber">
              01 // The Living Quarters
            </span>
            <h2 className="mt-2 font-display text-3xl font-normal tracking-tight text-obsidian sm:text-5xl">
              Honest rooms built for <span className="italic">deep highland rest</span>
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-ink-muted lg:col-span-5">
            Every photograph here is taken directly inside our Dimahading residence — sunlit arched
            windows, veined stone tiles, solid timber furniture, and private attached western baths.
          </p>
        </div>

        {/* Alternating Editorial Spreads (01, 02, 03) */}
        <div className="divide-y divide-hairline">
          {ROOMS.map((room, index) => {
            const galleryMatch = GALLERY_ITEMS.findIndex((g) => g.src === room.image);
            const reverseDesktop = index % 2 === 1;
            const chapterNum = String(index + 1).padStart(2, '0');

            return (
              <article
                key={room.id}
                className="grid items-center gap-6 py-10 sm:gap-10 sm:py-14 lg:grid-cols-12"
              >
                <div
                  className={`lg:col-span-6 ${reverseDesktop ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory('all');
                      openLightbox(galleryMatch >= 0 ? galleryMatch : 0);
                    }}
                    aria-label={`Inspect full photo of ${room.name}`}
                    className="group relative block w-full cursor-pointer overflow-hidden border border-hairline bg-linen p-2 text-left"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-obsidian">
                      <img
                        src={room.image}
                        alt={room.name}
                        width={room.width}
                        height={room.height}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 bg-obsidian/85 px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-stone">
                        <ArrowsOutSimple size={13} weight="bold" aria-hidden="true" />
                        <span>Inspect</span>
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
                    <div className="flex items-baseline justify-between gap-4 border-b border-hairline pb-3">
                      <span className="font-mono text-xs uppercase tracking-widest text-amber">
                        {room.tag}
                      </span>
                      <span className="font-display text-3xl italic text-obsidian/25 sm:text-4xl">
                        {chapterNum}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-3xl font-normal text-obsidian sm:text-4xl">
                      {room.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                      {room.summary}
                    </p>
                  </div>

                  <ul className="mt-6 grid gap-2.5 border-t border-hairline pt-5 text-sm text-obsidian sm:grid-cols-2">
                    {room.amenities.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check
                          size={16}
                          weight="bold"
                          className="mt-0.5 shrink-0 text-amber"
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

        {/* Architectural Contact Sheet Gallery */}
        <div className="mt-8 border-t border-obsidian pt-10 sm:mt-12 sm:pt-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <Images size={21} weight="duotone" className="text-amber" aria-hidden="true" />
              <h3 className="font-display text-2xl font-normal text-obsidian sm:text-3xl">
                Property Contact Sheet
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
                    className={`min-h-10 shrink-0 cursor-pointer px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-colors ${
                      isActive
                        ? 'bg-obsidian text-stone'
                        : 'border border-hairline bg-chalk text-obsidian hover:border-obsidian'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {filteredPhotos.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => openLightbox(idx)}
                className="group flex cursor-pointer flex-col border border-hairline bg-chalk p-2 text-left transition-colors hover:border-obsidian"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-linen">
                  <img
                    src={item.src}
                    alt={item.title}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="pt-2.5 pb-1">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-amber">
                    {String(idx + 1).padStart(2, '0')} · {item.category}
                  </span>
                  <p className="mt-0.5 text-xs font-semibold leading-snug text-obsidian sm:text-sm">
                    {item.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Native <dialog> Lightbox */}
      <dialog
        ref={dialogRef}
        aria-labelledby="lightbox-title"
        {...({ closedby: 'any' } as Record<string, string>)}
        className="w-[calc(100vw-1rem)] text-stone sm:w-full"
      >
        {activePhoto && (
          <div className="relative flex flex-col overflow-hidden border border-hairline-dark bg-obsidian shadow-2xl">
            <div className="flex items-start justify-between gap-3 border-b border-hairline-dark px-4 py-3 sm:items-center sm:px-6">
              <div className="min-w-0">
                <h1
                  id="lightbox-title"
                  className="truncate font-display text-lg font-normal text-stone sm:text-xl"
                >
                  {activePhoto.title}
                </h1>
                <p className="mt-0.5 line-clamp-2 text-xs text-mist">{activePhoto.caption}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                <span className="font-mono text-xs tabular-nums text-amber-bright">
                  {String((selectedIndex ?? 0) + 1).padStart(2, '0')} /{' '}
                  {String(filteredPhotos.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={closeLightbox}
                  autoFocus
                  aria-label="Close photo viewer"
                  className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center border border-hairline-dark bg-charcoal text-stone transition-colors hover:border-mist"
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
              className="relative flex max-h-[65dvh] items-center justify-center bg-black/60 p-2.5 sm:max-h-[74dvh] sm:p-6"
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                width={activePhoto.width}
                height={activePhoto.height}
                className="max-h-[60dvh] w-auto object-contain sm:max-h-[68dvh]"
              />

              {filteredPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 hidden min-h-11 min-w-11 -translate-y-1/2 cursor-pointer items-center justify-center border border-hairline-dark bg-obsidian/90 text-stone transition-colors hover:border-amber-bright sm:inline-flex"
                  >
                    <CaretLeft size={20} weight="bold" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 hidden min-h-11 min-w-11 -translate-y-1/2 cursor-pointer items-center justify-center border border-hairline-dark bg-obsidian/90 text-stone transition-colors hover:border-amber-bright sm:inline-flex"
                  >
                    <CaretRight size={20} weight="bold" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {filteredPhotos.length > 1 && (
              <div className="flex items-center justify-between gap-3 border-t border-hairline-dark px-4 py-2.5 sm:hidden">
                <button
                  type="button"
                  onClick={showPrev}
                  className="inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-1.5 border border-hairline-dark bg-charcoal font-mono text-xs uppercase text-stone"
                >
                  <CaretLeft size={15} weight="bold" aria-hidden="true" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  className="inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-1.5 border border-hairline-dark bg-charcoal font-mono text-xs uppercase text-stone"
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
