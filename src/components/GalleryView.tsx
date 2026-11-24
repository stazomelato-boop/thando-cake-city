import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  CAKE_FLAVOURS,
  CAKE_TIERS,
  GALLERY_ITEMS,
  SEASONS,
  type GalleryCategory,
  type GalleryItem,
  type SeasonId,
} from '../data/catalog';
import { formatRand, getSeasonalTierPrice } from '../utils/pricing';
import { SafeImage } from './SafeImage';

interface GalleryViewProps {
  onOrderPreset: (preset: {
    tierId: string;
    flavourId: string;
    finishId: string;
    seasonId: SeasonId;
    styleNote?: string;
  }) => void;
}

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Weddings',
  'Celebrations',
  'Seasonal',
  'Chocolate',
];

export function GalleryView({ onOrderPreset }: GalleryViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const filteredItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const activeIndex = activeItem
    ? filteredItems.findIndex((item) => item.id === activeItem.id)
    : -1;

  useEffect(() => {
    if (!activeItem) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveItem(null);
      } else if (e.key === 'ArrowRight' && filteredItems.length > 1) {
        const nextIdx = (activeIndex + 1) % filteredItems.length;
        setActiveItem(filteredItems[nextIdx]);
      } else if (e.key === 'ArrowLeft' && filteredItems.length > 1) {
        const prevIdx = (activeIndex - 1 + filteredItems.length) % filteredItems.length;
        setActiveItem(filteredItems[prevIdx]);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeItem, activeIndex, filteredItems]);

  const getDetails = (item: GalleryItem) => {
    const tier = CAKE_TIERS.find((t) => t.id === item.tierId) ?? CAKE_TIERS[1];
    const flavour = CAKE_FLAVOURS.find((f) => f.id === item.flavourId) ?? CAKE_FLAVOURS[0];
    const season = SEASONS.find((s) => s.id === item.seasonId) ?? SEASONS[0];
    const seasonalEstimate = getSeasonalTierPrice(tier.basePrice, item.seasonId);
    return { tier, flavour, season, seasonalEstimate };
  };

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 pt-12 md:pt-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E5E2DD]">
        <div>
          <p className="text-sm text-[#5E5A56]">Photo Gallery</p>
          <h1 className="mt-2 text-4xl md:text-5xl font-medium text-[#1A1817]">
            Studio Creations & Commissions
          </h1>
          <p className="mt-3 text-base text-[#5E5A56] max-w-2xl">
            Every design below can be tailored to your guest count, dietary needs, and seasonal
            floral palette. Select any creation to inspect tasting notes or start an order.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter gallery by cake category"
          className="flex flex-wrap items-center gap-1 p-1 bg-[#F4F3F1] rounded-sm self-start md:self-auto"
        >
          {CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'bg-white text-[#1A1817] shadow-xs'
                    : 'text-[#5E5A56] hover:text-[#1A1817]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between text-xs text-[#5E5A56]">
        <p data-testid="gallery-count" className="tabular-nums">
          Showing {filteredItems.length} {filteredItems.length === 1 ? 'creation' : 'creations'}
          {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
        </p>
        <p>Click any photograph to open details</p>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredItems.map((item) => {
          const { season, seasonalEstimate } = getDetails(item);
          return (
            <article
              key={item.id}
              className="group bg-white border border-[#E5E2DD] rounded-sm overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
            >
              <button
                type="button"
                onClick={() => setActiveItem(item)}
                aria-label={`Inspect ${item.title}`}
                className="aspect-[4/3] bg-[#F4F3F1] overflow-hidden text-left cursor-pointer"
              >
                <SafeImage
                  src={item.image}
                  alt={item.alt}
                  fallbackTitle={item.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </button>

              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#5E5A56]">
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{season.shortName}</span>
                    <span aria-hidden="true">·</span>
                    <span>Serves {item.serves}</span>
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-medium text-[#1A1817]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#5E5A56]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E5E2DD] flex items-center justify-between gap-4">
                  <span className="text-sm font-semibold text-[#1A1817] tabular-nums">
                    From {formatRand(seasonalEstimate)}
                  </span>
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setActiveItem(item)}
                      className="text-sm text-[#5E5A56] hover:text-[#1A1817] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Details
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onOrderPreset({
                          tierId: item.tierId,
                          flavourId: item.flavourId,
                          finishId: item.finishId,
                          seasonId: item.seasonId,
                          styleNote: `Inspired by ${item.title}`,
                        })
                      }
                      className="text-sm font-medium text-[#6B2142] hover:text-[#521832] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Order style
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Accessible Lightbox Modal */}
      {activeItem && (() => {
        const { tier, flavour, season, seasonalEstimate } = getDetails(activeItem);
        return (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
            className="fixed inset-0 z-50 bg-[#1A1817]/75 backdrop-blur-xs flex items-center justify-center p-4 md:p-8"
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveItem(null);
            }}
          >
            <div className="bg-white rounded-sm max-w-4xl w-full overflow-hidden border border-[#E5E2DD] grid grid-cols-1 md:grid-cols-12 max-h-[90vh] overflow-y-auto">
              <div className="md:col-span-7 bg-[#F4F3F1] relative min-h-[280px]">
                <SafeImage
                  src={activeItem.image}
                  alt={activeItem.alt}
                  fallbackTitle={activeItem.title}
                  className="w-full h-full object-cover"
                />
                {filteredItems.length > 1 && (
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <button
                      type="button"
                      aria-label="Previous cake photograph"
                      onClick={() => {
                        const prevIdx =
                          (activeIndex - 1 + filteredItems.length) % filteredItems.length;
                        setActiveItem(filteredItems[prevIdx]);
                      }}
                      className="w-10 h-10 bg-white/95 text-[#1A1817] rounded-sm flex items-center justify-center hover:bg-white transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next cake photograph"
                      onClick={() => {
                        const nextIdx = (activeIndex + 1) % filteredItems.length;
                        setActiveItem(filteredItems[nextIdx]);
                      }}
                      className="w-10 h-10 bg-white/95 text-[#1A1817] rounded-sm flex items-center justify-center hover:bg-white transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>

              <div className="md:col-span-5 p-6 md:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <p className="text-xs text-[#5E5A56]">
                      {activeItem.category} · {season.shortName}
                    </p>
                    <button
                      type="button"
                      aria-label="Close cake details"
                      onClick={() => setActiveItem(null)}
                      className="w-9 h-9 -mt-2 -mr-2 inline-flex items-center justify-center text-[#5E5A56] hover:text-[#1A1817] cursor-pointer"
                    >
                      <X className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </div>

                  <h2 id="lightbox-title" className="mt-2 font-display text-3xl font-medium text-[#1A1817]">
                    {activeItem.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#5E5A56]">
                    {activeItem.description}
                  </p>

                  <dl className="mt-6 pt-6 border-t border-[#E5E2DD] space-y-3 text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#5E5A56]">Standard Structure</dt>
                      <dd className="text-[#1A1817] text-right font-medium">{tier.name}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#5E5A56]">Estimated Servings</dt>
                      <dd className="text-[#1A1817] text-right tabular-nums">{activeItem.serves}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#5E5A56]">Featured Flavour</dt>
                      <dd className="text-[#1A1817] text-right">{flavour.name}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#5E5A56]">Seasonal Base Estimate</dt>
                      <dd className="text-[#1A1817] text-right font-semibold tabular-nums">
                        {formatRand(seasonalEstimate)}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-8 pt-6 border-t border-[#E5E2DD] flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const chosen = activeItem;
                      setActiveItem(null);
                      onOrderPreset({
                        tierId: chosen.tierId,
                        flavourId: chosen.flavourId,
                        finishId: chosen.finishId,
                        seasonId: chosen.seasonId,
                        styleNote: `Inspired by ${chosen.title}`,
                      });
                    }}
                    className="w-full py-3 px-5 bg-[#6B2142] text-white text-sm font-medium rounded-sm hover:bg-[#521832] transition-colors cursor-pointer"
                  >
                    Order Similar Cake
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveItem(null)}
                    className="w-full py-2.5 px-5 border border-[#E5E2DD] text-[#1A1817] text-sm font-medium rounded-sm hover:bg-[#F4F3F1] transition-colors cursor-pointer"
                  >
                    Back to Gallery
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </section>
  );
}
