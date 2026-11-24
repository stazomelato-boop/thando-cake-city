import { ArrowRight } from 'lucide-react';
import {
  CAKE_TIERS,
  GALLERY_ITEMS,
  IMAGES,
  INITIAL_SOCIAL_POSTS,
  SEASONS,
  STUDIO_INFO,
  type GalleryItem,
  type SeasonId,
} from '../data/catalog';
import { formatRand, getSeasonalTierPrice } from '../utils/pricing';
import type { AppView } from './Header';
import { SafeImage } from './SafeImage';

interface HomeViewProps {
  onNavigate: (view: AppView) => void;
  onOrderPreset: (preset: {
    tierId: string;
    flavourId: string;
    finishId: string;
    seasonId: SeasonId;
    styleNote?: string;
  }) => void;
}

export function HomeView({ onNavigate, onOrderPreset }: HomeViewProps) {
  const featuredCakes = GALLERY_ITEMS.filter((item) => item.featured).slice(0, 3);
  const activeSeason = SEASONS[0];
  const socialPreview = INITIAL_SOCIAL_POSTS.slice(0, 3);

  const getItemEstimate = (item: GalleryItem) => {
    const tier = CAKE_TIERS.find((t) => t.id === item.tierId) ?? CAKE_TIERS[1];
    return getSeasonalTierPrice(tier.basePrice, item.seasonId);
  };

  return (
    <div>
      {/* Section 1: Storefront Split Hero */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pt-10 md:pt-16 pb-16 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm text-[#5E5A56]">
                Rosebank, Johannesburg · Bespoke Patisserie & Celebration Studio
              </p>
              <h1 className="mt-5 text-[clamp(2.5rem,4.4vw,4rem)] leading-[1.06] font-medium tracking-tight text-[#1A1817]">
                Celebration cakes shaped by the season.
              </h1>
              <p className="mt-6 text-base leading-relaxed text-[#5E5A56] max-w-xl">
                At Thando’s Cake City, every tier is baked to order from cultured butter,
                single-origin Belgian chocolate, and orchard fruit harvested at peak sweetness.
                Explore our seasonal pricing, browse the gallery, or configure your custom cake
                online.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('order')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-medium bg-[#6B2142] text-white rounded-sm hover:bg-[#521832] transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  Start Custom Order
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('pricing')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-[#1A1817] border border-[#E5E2DD] bg-white rounded-sm hover:border-[#1A1817] transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  View Seasonal Pricing
                </button>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-[#E5E2DD] grid grid-cols-3 gap-6">
              <div>
                <p className="text-xs text-[#5E5A56]">Current Menu</p>
                <p className="mt-1 text-sm font-semibold text-[#1A1817]">{activeSeason.shortName}</p>
              </div>
              <div>
                <p className="text-xs text-[#5E5A56]">Starting From</p>
                <p className="mt-1 text-sm font-semibold text-[#1A1817] tabular-nums">
                  {formatRand(getSeasonalTierPrice(CAKE_TIERS[0].basePrice, 'year-round'))}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#5E5A56]">Lead Time</p>
                <p className="mt-1 text-sm font-semibold text-[#1A1817] tabular-nums">3 – 7 days</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[340px] lg:min-h-[500px] bg-[#F4F3F1] overflow-hidden rounded-sm">
              <SafeImage
                src={IMAGES.heroSignature}
                alt="Three-tier ivory buttercream signature cake garnished with fresh figs, blackberries, burgundy ranunculus, and edible gold leaf"
                fallbackTitle="Signature Fig & Ranunculus Tier"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Featured Seasonal Creations (3-column uniform product grid) */}
      <section className="border-t border-[#E5E2DD] bg-white py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-sm text-[#5E5A56]">Curated Portfolio</p>
              <h2 className="mt-2 text-3xl md:text-4xl font-medium text-[#1A1817]">
                Featured Studio Creations
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#6B2142] hover:text-[#521832] transition-colors whitespace-nowrap self-start md:self-auto cursor-pointer"
            >
              Browse Full Photo Gallery
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredCakes.map((cake) => (
              <article
                key={cake.id}
                className="group flex flex-col bg-[#FAFAFA] border border-[#E5E2DD] rounded-sm overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="aspect-[4/3] bg-[#F4F3F1] overflow-hidden">
                  <SafeImage
                    src={cake.image}
                    alt={cake.alt}
                    fallbackTitle={cake.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#5E5A56]">
                      <span>{cake.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>Serves {cake.serves}</span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-medium text-[#1A1817]">
                      {cake.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5E5A56]">
                      {cake.description}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#E5E2DD] flex items-center justify-between gap-4">
                    <span className="text-sm font-semibold text-[#1A1817] tabular-nums">
                      From {formatRand(getItemEstimate(cake))}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onOrderPreset({
                          tierId: cake.tierId,
                          flavourId: cake.flavourId,
                          finishId: cake.finishId,
                          seasonId: cake.seasonId,
                          styleNote: `Inspired by ${cake.title}`,
                        })
                      }
                      className="text-sm font-medium text-[#6B2142] hover:text-[#521832] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Order this style
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Craftsmanship Atelier & Social Studio Preview */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pt-20 md:pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] lg:h-full bg-[#F4F3F1] overflow-hidden rounded-sm">
              <SafeImage
                src={IMAGES.atelierCraft}
                alt="Pastry chef carefully piping buttercream and placing fresh edible flowers on a celebration cake at Thando's Cake City"
                fallbackTitle="The Rosebank Atelier"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm text-[#5E5A56]">The Atelier · {STUDIO_INFO.instagram}</p>
              <h2 className="mt-2 text-3xl md:text-4xl font-medium text-[#1A1817]">
                Baked in small batches, dressed the morning you celebrate.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#5E5A56]">
                Every cake leaves our Rosebank marble worktop finished with fresh stems, slow-simmered
                fruit reductions, and balanced sweetness. Follow daily oven updates on our live
                social feed or schedule a private tasting box with Chef {STUDIO_INFO.founder}.
              </p>
              <blockquote className="mt-6 pt-6 border-t border-[#E5E2DD]">
                <p className="font-display text-xl italic text-[#1A1817]">
                  “Thando’s three-tier fig and vanilla cake was the talking point of our entire
                  reception. Our guests asked for seconds before dinner had even cleared.”
                </p>
                <footer className="mt-2 text-xs text-[#5E5A56]">
                  Ayanda & David Nkosi · Autumn Wedding in Houghton, 95 Guests
                </footer>
              </blockquote>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E5E2DD]">
              <div className="flex items-center justify-between gap-4 mb-4">
                <span className="text-xs font-medium text-[#5E5A56]">
                  Recent studio posts · {STUDIO_INFO.instagram}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('social')}
                  className="text-sm font-medium text-[#6B2142] hover:text-[#521832] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Open Social Feed
                </button>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {socialPreview.map((post) => (
                  <button
                    key={post.id}
                    type="button"
                    onClick={() => onNavigate('social')}
                    aria-label={`View social post: ${post.caption.slice(0, 48)}`}
                    className="group relative aspect-[4/3] bg-[#F4F3F1] overflow-hidden rounded-sm cursor-pointer text-left"
                  >
                    <SafeImage
                      src={post.image}
                      alt={post.alt}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
