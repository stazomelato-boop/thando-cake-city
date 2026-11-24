import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  CAKE_FINISHES,
  CAKE_FLAVOURS,
  CAKE_TIERS,
  DIETARY_OPTIONS,
  SEASONS,
  type SeasonId,
} from '../data/catalog';
import {
  FREE_DELIVERY_THRESHOLD,
  STANDARD_DELIVERY_FEE,
  formatRand,
  getSeasonalTierPrice,
} from '../utils/pricing';

interface SeasonalPricingViewProps {
  onSelectTierForOrder: (preset: {
    tierId: string;
    seasonId: SeasonId;
    flavourId: string;
    finishId: string;
  }) => void;
}

export function SeasonalPricingView({ onSelectTierForOrder }: SeasonalPricingViewProps) {
  const [selectedSeasonId, setSelectedSeasonId] = useState<SeasonId>('spring-summer');

  const activeSeason = SEASONS.find((s) => s.id === selectedSeasonId) ?? SEASONS[0];
  const recommendedFlavour =
    CAKE_FLAVOURS.find((f) => f.bestSeason === selectedSeasonId) ?? CAKE_FLAVOURS[0];

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 pt-12 md:pt-16">
      {/* Header & Season Selector */}
      <div className="pb-10 border-b border-[#E5E2DD]">
        <p className="text-sm text-[#5E5A56]">Transparent Patisserie Rates · ZAR (R)</p>
        <h1 className="mt-2 text-4xl md:text-5xl font-medium text-[#1A1817]">
          Seasonal Pricing Menu
        </h1>
        <p className="mt-3 text-base text-[#5E5A56] max-w-2xl">
          Our pricing reflects seasonal South African fruit harvests, local floral availability,
          and holiday studio schedules. Select a season below to inspect exact tier rates.
        </p>

        <div
          role="tablist"
          aria-label="Select pricing season"
          className="mt-8 inline-flex flex-wrap gap-1 p-1 bg-[#F4F3F1] rounded-sm"
        >
          {SEASONS.map((season) => {
            const isSelected = season.id === selectedSeasonId;
            return (
              <button
                key={season.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setSelectedSeasonId(season.id)}
                className={`px-4 py-2.5 text-sm font-medium rounded-sm transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'bg-white text-[#1A1817] shadow-xs'
                    : 'text-[#5E5A56] hover:text-[#1A1817]'
                }`}
              >
                {season.shortName}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Season Brief */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start bg-[#F4F3F1] p-6 md:p-8 rounded-sm">
        <div className="lg:col-span-7">
          <p className="text-xs text-[#5E5A56]">
            {activeSeason.period} · Minimum {activeSeason.leadTimeDays} days notice
          </p>
          <h2 className="mt-2 font-display text-3xl font-medium text-[#1A1817]">
            {activeSeason.name}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5E5A56] max-w-2xl">
            {activeSeason.summary}
          </p>
        </div>

        <div className="lg:col-span-5 lg:border-l lg:border-[#E5E2DD] lg:pl-8">
          <p className="text-xs font-semibold text-[#5E5A56]">
            Seasonal Rate Adjustment
          </p>
          <p className="mt-1.5 text-sm font-medium text-[#1A1817]">{activeSeason.adjustmentLabel}</p>
          <p className="mt-4 text-xs font-semibold text-[#5E5A56]">
            Peak Ingredients
          </p>
          <p className="mt-1.5 text-sm text-[#5E5A56]">
            {activeSeason.featuredIngredients.join(' · ')}
          </p>
        </div>
      </div>

      {/* Tier Pricing Table */}
      <div className="mt-12">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-5">
          <h2 className="font-display text-3xl font-medium text-[#1A1817]">
            Tier & Size Schedule — {activeSeason.shortName}
          </h2>
          <p className="text-xs text-[#5E5A56]">
            50% deposit secures your date · Free Johannesburg delivery over{' '}
            {formatRand(FREE_DELIVERY_THRESHOLD)}
          </p>
        </div>

        <div className="overflow-x-auto bg-white border border-[#E5E2DD] rounded-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E5E2DD] bg-[#FAFAFA] text-xs font-semibold text-[#5E5A56]">
                <th className="py-4 px-5">Cake Structure</th>
                <th className="py-4 px-5">Servings</th>
                <th className="py-4 px-5">Base Studio Rate</th>
                <th className="py-4 px-5">{activeSeason.shortName} Rate</th>
                <th className="py-4 px-5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E2DD] text-sm">
              {CAKE_TIERS.map((tier) => {
                const seasonalPrice = getSeasonalTierPrice(tier.basePrice, selectedSeasonId);
                return (
                  <tr key={tier.id} className="hover:bg-[#FAFAFA] transition-colors">
                    <td className="py-5 px-5">
                      <p className="font-semibold text-[#1A1817]">{tier.name}</p>
                      <p className="mt-0.5 text-xs text-[#5E5A56]">{tier.dimensions}</p>
                    </td>
                    <td className="py-5 px-5 text-[#5E5A56] tabular-nums whitespace-nowrap">
                      {tier.serves}
                    </td>
                    <td className="py-5 px-5 text-[#5E5A56] tabular-nums whitespace-nowrap">
                      {formatRand(tier.basePrice)}
                    </td>
                    <td
                      data-testid={`seasonal-price-${tier.id}`}
                      className="py-5 px-5 font-semibold text-[#1A1817] tabular-nums whitespace-nowrap"
                    >
                      {formatRand(seasonalPrice)}
                    </td>
                    <td className="py-5 px-5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() =>
                          onSelectTierForOrder({
                            tierId: tier.id,
                            seasonId: selectedSeasonId,
                            flavourId: recommendedFlavour.id,
                            finishId: 'smooth-swiss',
                          })
                        }
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#6B2142] border border-[#6B2142]/30 rounded-sm hover:bg-[#6B2142] hover:text-white transition-colors cursor-pointer"
                      >
                        Start Order
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Transparent Add-ons & Finishing Rates */}
      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-[#E5E2DD]">
        <div>
          <h3 className="font-display text-2xl font-medium text-[#1A1817]">
            Seasonal Flavours
          </h3>
          <dl className="mt-5 space-y-4 text-sm">
            {CAKE_FLAVOURS.map((flavour) => (
              <div key={flavour.id} className="pb-3 border-b border-[#E5E2DD]/70 last:border-b-0">
                <div className="flex justify-between gap-4">
                  <dt className="font-medium text-[#1A1817]">{flavour.name}</dt>
                  <dd className="tabular-nums text-[#5E5A56] shrink-0">
                    {flavour.surcharge === 0 ? 'Included' : `+${formatRand(flavour.surcharge)}`}
                  </dd>
                </div>
                <p className="mt-1 text-xs text-[#5E5A56]">{flavour.notes}</p>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h3 className="font-display text-2xl font-medium text-[#1A1817]">
            Finishes & Botanicals
          </h3>
          <dl className="mt-5 space-y-4 text-sm">
            {CAKE_FINISHES.map((finish) => (
              <div key={finish.id} className="pb-3 border-b border-[#E5E2DD]/70 last:border-b-0">
                <div className="flex justify-between gap-4">
                  <dt className="font-medium text-[#1A1817]">{finish.name}</dt>
                  <dd className="tabular-nums text-[#5E5A56] shrink-0">
                    {finish.surcharge === 0 ? 'Included' : `+${formatRand(finish.surcharge)}`}
                  </dd>
                </div>
                <p className="mt-1 text-xs text-[#5E5A56]">{finish.description}</p>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h3 className="font-display text-2xl font-medium text-[#1A1817]">
            Dietary & Delivery
          </h3>
          <dl className="mt-5 space-y-3 text-sm">
            {DIETARY_OPTIONS.map((option) => (
              <div
                key={option.id}
                className="flex justify-between gap-4 pb-3 border-b border-[#E5E2DD]/70"
              >
                <dt className="text-[#1A1817]">{option.name}</dt>
                <dd className="tabular-nums text-[#5E5A56] shrink-0">
                  {option.surcharge === 0 ? 'Included' : `+${formatRand(option.surcharge)}`}
                </dd>
              </div>
            ))}
            <div className="pt-2 text-xs leading-relaxed text-[#5E5A56]">
              <p>
                Studio collection in Rosebank is complimentary. Chilled van delivery across
                Johannesburg is {formatRand(STANDARD_DELIVERY_FEE)}, or complimentary on orders over{' '}
                {formatRand(FREE_DELIVERY_THRESHOLD)}.
              </p>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
