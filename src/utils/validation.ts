import type { DietaryOption, SeasonId } from '../data/catalog';

export interface OrderFormState {
  tierId: string;
  seasonId: SeasonId;
  flavourId: string;
  finishId: string;
  dietaryId: DietaryOption['id'];
  quantity: number;
  fulfillment: 'collection' | 'delivery';
  eventDate: string;
  deliverySuburb: string;
  inscription: string;
  designNotes: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
}

export interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  inquiryType: 'Wedding Tasting' | 'Custom Celebration' | 'Corporate Order' | 'General Question';
  eventDate: string;
  message: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+\d\s()-]{8,20}$/;

export function validateOrderForm(
  form: OrderFormState,
  minDate: string
): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!form.customerName.trim() || form.customerName.trim().length < 2) {
    errors.customerName = 'Please enter your full name.';
  }

  if (!form.customerEmail.trim() || !EMAIL_PATTERN.test(form.customerEmail.trim())) {
    errors.customerEmail = 'Please enter a valid email address for your quote & receipt.';
  }

  if (!form.customerPhone.trim() || !PHONE_PATTERN.test(form.customerPhone.trim())) {
    errors.customerPhone = 'Please enter a valid phone or WhatsApp number.';
  }

  if (!form.eventDate) {
    errors.eventDate = 'Please select your preferred collection or delivery date.';
  } else if (form.eventDate < minDate) {
    errors.eventDate = `This seasonal menu requires booking on or after ${minDate}.`;
  }

  if (form.fulfillment === 'delivery' && form.deliverySuburb.trim().length < 3) {
    errors.deliverySuburb = 'Please provide a Johannesburg suburb or venue address for delivery.';
  }

  if (form.inscription.length > 60) {
    errors.inscription = 'Cake inscriptions must be 60 characters or fewer.';
  }

  return errors;
}

export function validateContactForm(form: ContactFormState): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!form.name.trim() || form.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }

  if (!form.email.trim() || !EMAIL_PATTERN.test(form.email.trim())) {
    errors.email = 'Please provide a valid email address.';
  }

  if (form.phone.trim() && !PHONE_PATTERN.test(form.phone.trim())) {
    errors.phone = 'Please enter a valid phone number or leave blank.';
  }

  if (!form.message.trim() || form.message.trim().length < 10) {
    errors.message = 'Please share a few details about your celebration or question (at least 10 characters).';
  }

  return errors;
}
