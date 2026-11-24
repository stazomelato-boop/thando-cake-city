import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateOrderQuote,
  formatRand,
  generateOrderReference,
  getMinOrderDate,
  getSeasonalTierPrice,
  STANDARD_DELIVERY_FEE,
} from './pricing';

test('formatRand formats integers with R prefix and comma grouping', () => {
  assert.equal(formatRand(820), 'R 820');
  assert.equal(formatRand(2450), 'R 2,450');
  assert.equal(formatRand(4600.4), 'R 4,600');
});

test('getSeasonalTierPrice applies seasonal multipliers rounded to nearest R 10', () => {
  // Base 1280: Autumn-Winter (1.0) = 1280, Spring-Summer (1.05) = 1344 -> 1340, Festive (1.15) = 1472 -> 1470, Year-Round (0.95) = 1216 -> 1220
  assert.equal(getSeasonalTierPrice(1280, 'autumn-winter'), 1280);
  assert.equal(getSeasonalTierPrice(1280, 'spring-summer'), 1340);
  assert.equal(getSeasonalTierPrice(1280, 'festive'), 1470);
  assert.equal(getSeasonalTierPrice(1280, 'year-round'), 1220);
});

test('calculateOrderQuote computes surcharges, delivery fee, and 50% deposit accurately', () => {
  const quote = calculateOrderQuote({
    tierId: 'celebration-8',
    seasonId: 'festive',
    flavourId: 'festive-plum',
    finishId: 'figs-gold-leaf',
    dietaryId: 'gluten-free',
    quantity: 1,
    fulfillment: 'delivery',
  });

  // seasonalTierPrice = 1470, flavour = 160, finish = 440, dietary = 180 => unitPrice = 2250
  assert.equal(quote.seasonalTierPrice, 1470);
  assert.equal(quote.unitPrice, 2250);
  assert.equal(quote.subtotal, 2250);
  assert.equal(quote.qualifiesForFreeDelivery, false);
  assert.equal(quote.deliveryFee, STANDARD_DELIVERY_FEE);
  assert.equal(quote.total, 2430);
  assert.equal(quote.depositDue, 1215);
  assert.equal(quote.balanceDue, 1215);
  assert.equal(quote.leadTimeDays, 7);
});

test('calculateOrderQuote waives delivery fee at or above R 2,500 subtotal', () => {
  const quote = calculateOrderQuote({
    tierId: 'three-tier-wedding',
    seasonId: 'spring-summer',
    flavourId: 'vanilla-fig',
    finishId: 'smooth-swiss',
    dietaryId: 'standard',
    quantity: 1,
    fulfillment: 'delivery',
  });

  assert.equal(quote.qualifiesForFreeDelivery, true);
  assert.equal(quote.deliveryFee, 0);
  assert.equal(quote.total, quote.subtotal);
});

test('getMinOrderDate offsets properly from reference date', () => {
  const refDate = new Date(2026, 10, 23); // Nov 23, 2026
  assert.equal(getMinOrderDate(4, refDate), '2026-11-27');
  assert.equal(getMinOrderDate(7, refDate), '2026-11-30');
});

test('generateOrderReference returns formatted TCC code', () => {
  assert.equal(generateOrderReference(42), 'TCC-0042');
  assert.equal(generateOrderReference(9876), 'TCC-9876');
});
