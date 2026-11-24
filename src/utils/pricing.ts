import {
  CAKE_FINISHES,
  CAKE_FLAVOURS,
  CAKE_TIERS,
  DIETARY_OPTIONS,
  SEASONS,
  type DietaryOption,
  type SeasonId,
} from '../data/catalog';

export const FREE_DELIVERY_THRESHOLD = 2500;
export const STANDARD_DELIVERY_FEE = 180;
export const DEPOSIT_RATE = 0.5;

export interface OrderQuoteInput {
  tierId: string;
  seasonId: SeasonId;
  flavourId: string;
  finishId: string;
  dietaryId: DietaryOption['id'];
  quantity: number;
  fulfillment: 'collection' | 'delivery';
}

export interface OrderQuoteBreakdown {
  tierBasePrice: number;
  seasonalTierPrice: number;
  seasonalDelta: number;
  flavourSurcharge: number;
  finishSurcharge: number;
  dietarySurcharge: number;
  unitPrice: number;
  quantity: number;
  subtotal: number;
  deliveryFee: number;
  qualifiesForFreeDelivery: boolean;
  total: number;
  depositDue: number;
  balanceDue: number;
  leadTimeDays: number;
}

export function formatRand(amount: number): string {
  const rounded = Math.round(amount);
  return `R ${rounded.toLocaleString('en-US')}`;
}

export function getSeasonalTierPrice(basePrice: number, seasonId: SeasonId): number {
  const season = SEASONS.find((s) => s.id === seasonId) ?? SEASONS[0];
  // Round to nearest R 10 for clean patisserie menu pricing
  return Math.round((basePrice * season.multiplier) / 10) * 10;
}

export function calculateOrderQuote(input: OrderQuoteInput): OrderQuoteBreakdown {
  const tier = CAKE_TIERS.find((t) => t.id === input.tierId) ?? CAKE_TIERS[1];
  const season = SEASONS.find((s) => s.id === input.seasonId) ?? SEASONS[0];
  const flavour = CAKE_FLAVOURS.find((f) => f.id === input.flavourId) ?? CAKE_FLAVOURS[0];
  const finish = CAKE_FINISHES.find((f) => f.id === input.finishId) ?? CAKE_FINISHES[0];
  const dietary = DIETARY_OPTIONS.find((d) => d.id === input.dietaryId) ?? DIETARY_OPTIONS[0];

  const quantity = Math.max(1, Math.min(10, Math.floor(input.quantity || 1)));
  const seasonalTierPrice = getSeasonalTierPrice(tier.basePrice, season.id);
  const seasonalDelta = seasonalTierPrice - tier.basePrice;

  const unitPrice =
    seasonalTierPrice + flavour.surcharge + finish.surcharge + dietary.surcharge;
  const subtotal = unitPrice * quantity;

  const qualifiesForFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;
  const deliveryFee =
    input.fulfillment === 'delivery'
      ? qualifiesForFreeDelivery
        ? 0
        : STANDARD_DELIVERY_FEE
      : 0;

  const total = subtotal + deliveryFee;
  const depositDue = Math.round(total * DEPOSIT_RATE);
  const balanceDue = total - depositDue;

  return {
    tierBasePrice: tier.basePrice,
    seasonalTierPrice,
    seasonalDelta,
    flavourSurcharge: flavour.surcharge,
    finishSurcharge: finish.surcharge,
    dietarySurcharge: dietary.surcharge,
    unitPrice,
    quantity,
    subtotal,
    deliveryFee,
    qualifiesForFreeDelivery,
    total,
    depositDue,
    balanceDue,
    leadTimeDays: season.leadTimeDays,
  };
}

export function getMinOrderDate(leadTimeDays: number, now: Date = new Date()): string {
  const target = new Date(now.getFullYear(), now.getMonth(), now.getDate() + leadTimeDays);
  const yyyy = target.getFullYear();
  const mm = String(target.getMonth() + 1).padStart(2, '0');
  const dd = String(target.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export function generateOrderReference(seedNumber?: number): string {
  const num = seedNumber ?? Math.floor(1000 + Math.random() * 9000);
  return `TCC-${String(num).slice(-4).padStart(4, '0')}`;
}
