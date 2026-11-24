import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateContactForm,
  validateOrderForm,
  type ContactFormState,
  type OrderFormState,
} from './validation';

const baseOrder: OrderFormState = {
  tierId: 'celebration-8',
  seasonId: 'spring-summer',
  flavourId: 'pistachio-citrus',
  finishId: 'smooth-swiss',
  dietaryId: 'standard',
  quantity: 1,
  fulfillment: 'collection',
  eventDate: '2026-12-05',
  deliverySuburb: '',
  inscription: 'Happy 30th Lerato',
  designNotes: '',
  customerName: 'Naledi Khumalo',
  customerEmail: 'naledi@example.co.za',
  customerPhone: '+27 82 441 9021',
};

test('validateOrderForm passes on complete valid order', () => {
  const errors = validateOrderForm(baseOrder, '2026-11-28');
  assert.deepEqual(errors, {});
});

test('validateOrderForm flags missing required fields and early event date', () => {
  const errors = validateOrderForm(
    {
      ...baseOrder,
      customerName: '',
      customerEmail: 'bad-email',
      customerPhone: '123',
      eventDate: '2026-11-25',
      fulfillment: 'delivery',
      deliverySuburb: '',
    },
    '2026-11-28'
  );

  assert.ok(errors.customerName);
  assert.ok(errors.customerEmail);
  assert.ok(errors.customerPhone);
  assert.ok(errors.eventDate);
  assert.ok(errors.deliverySuburb);
});

test('validateContactForm enforces name, email, and message length', () => {
  const invalid: ContactFormState = {
    name: '',
    email: 'invalid',
    phone: '12',
    inquiryType: 'Wedding Tasting',
    eventDate: '',
    message: 'Hi',
  };
  const errors = validateContactForm(invalid);
  assert.ok(errors.name);
  assert.ok(errors.email);
  assert.ok(errors.phone);
  assert.ok(errors.message);

  const valid: ContactFormState = {
    name: 'Thabo M.',
    email: 'thabo@example.co.za',
    phone: '+27 83 221 8810',
    inquiryType: 'Wedding Tasting',
    eventDate: '2027-02-14',
    message: 'We would love to book a tasting box for our February wedding in Rosebank.',
  };
  assert.deepEqual(validateContactForm(valid), {});
});
