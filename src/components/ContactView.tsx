import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { IMAGES, STUDIO_INFO } from '../data/catalog';
import { validateContactForm, type ContactFormState } from '../utils/validation';
import { SafeImage } from './SafeImage';

export interface SubmittedInquiry extends ContactFormState {
  id: string;
  submittedAt: string;
}

interface ContactViewProps {
  inquiries: SubmittedInquiry[];
  onInquirySubmitted: (inquiry: SubmittedInquiry) => void;
}

const INITIAL_FORM: ContactFormState = {
  name: '',
  email: '',
  phone: '',
  inquiryType: 'Wedding Tasting',
  eventDate: '',
  message: '',
};

export function ContactView({ inquiries, onInquirySubmitted }: ContactViewProps) {
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [lastSubmitted, setLastSubmitted] = useState<SubmittedInquiry | null>(null);

  const updateField = <K extends keyof ContactFormState>(key: K, value: ContactFormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateContactForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const inquiry: SubmittedInquiry = {
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      message: form.message.trim(),
      id: `INQ-${String(Date.now()).slice(-4)}`,
      submittedAt: new Date().toLocaleDateString('en-ZA', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    onInquirySubmitted(inquiry);
    setLastSubmitted(inquiry);
    setForm(INITIAL_FORM);
    setErrors({});
  };

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 pt-12 md:pt-16">
      <div className="pb-10 border-b border-[#E5E2DD]">
        <p className="text-sm text-[#5E5A56]">Contact & Private Tastings</p>
        <h1 className="mt-2 text-4xl md:text-5xl font-medium text-[#1A1817]">
          Visit Our Rosebank Studio
        </h1>
        <p className="mt-3 text-base text-[#5E5A56] max-w-2xl">
          Whether you are planning a three-tier wedding centrepiece, booking a seasonal tasting box,
          or arranging corporate gifting, our pastry team responds within one business day.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: Studio Details & Photo */}
        <div className="lg:col-span-5 space-y-8">
          <div className="aspect-[4/3] bg-[#F4F3F1] rounded-sm overflow-hidden">
            <SafeImage
              src={IMAGES.atelierCraft}
              alt="Inside the sunlit Rosebank patisserie studio at Thando's Cake City"
              fallbackTitle="Thando's Cake City Studio"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="bg-white border border-[#E5E2DD] rounded-sm p-6 space-y-6">
            <div>
              <h2 className="font-sans text-xs font-semibold text-[#5E5A56]">
                Studio Address
              </h2>
              <p className="mt-2 text-sm text-[#1A1817]">{STUDIO_INFO.addressLine1}</p>
              <p className="text-sm text-[#5E5A56]">{STUDIO_INFO.addressLine2}</p>
            </div>

            <div className="pt-5 border-t border-[#E5E2DD]">
              <h2 className="font-sans text-xs font-semibold text-[#5E5A56]">
                Direct Channels
              </h2>
              <dl className="mt-3 space-y-2 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#5E5A56]">Studio Desk</dt>
                  <dd className="text-[#1A1817] tabular-nums">{STUDIO_INFO.phone}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#5E5A56]">WhatsApp Orders</dt>
                  <dd className="text-[#1A1817] tabular-nums">{STUDIO_INFO.whatsapp}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#5E5A56]">Email</dt>
                  <dd className="text-[#1A1817]">{STUDIO_INFO.email}</dd>
                </div>
              </dl>
            </div>

            <div className="pt-5 border-t border-[#E5E2DD]">
              <h2 className="font-sans text-xs font-semibold text-[#5E5A56]">
                Collection & Tasting Hours
              </h2>
              <dl className="mt-3 space-y-2 text-sm">
                {STUDIO_INFO.hours.map((row) => (
                  <div key={row.days} className="flex justify-between gap-4">
                    <dt className="text-[#5E5A56]">{row.days}</dt>
                    <dd className="text-[#1A1817] text-right tabular-nums">{row.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Right: Contact & Tasting Inquiry Form */}
        <div className="lg:col-span-7">
          {lastSubmitted && (
            <div
              data-testid="contact-confirmation"
              className="mb-8 bg-white border border-[#6B2142]/40 rounded-sm p-6 flex items-start gap-3"
            >
              <CheckCircle2 className="w-5 h-5 text-[#6B2142] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-mono text-[#6B2142]">
                  Message Received · {lastSubmitted.id}
                </p>
                <p className="mt-1 text-sm font-medium text-[#1A1817]">
                  Thank you, {lastSubmitted.name}. Your {lastSubmitted.inquiryType.toLowerCase()}{' '}
                  inquiry has been sent to our Rosebank studio desk.
                </p>
                <p className="mt-1 text-xs text-[#5E5A56]">
                  We will reply to {lastSubmitted.email} within one business day.
                </p>
              </div>
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            noValidate
            className="bg-white border border-[#E5E2DD] rounded-sm p-6 md:p-8 space-y-6"
          >
            <div>
              <h2 className="font-display text-3xl font-medium text-[#1A1817]">
                Send an Inquiry or Book a Tasting
              </h2>
              <p className="mt-1 text-sm text-[#5E5A56]">
                Tasting boxes include four seasonal sponge pairings for R 420 (credited toward
                tiered wedding bookings).
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-[#5E5A56] mb-2">
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  placeholder="e.g. Thabo Mokoena"
                  value={form.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  className={`w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border rounded-sm text-[#1A1817] ${
                    errors.name ? 'border-red-700' : 'border-[#E5E2DD]'
                  }`}
                />
                {errors.name && (
                  <p role="alert" className="mt-1.5 text-xs text-red-700">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium text-[#5E5A56] mb-2">
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  placeholder="thabo@example.co.za"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  className={`w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border rounded-sm text-[#1A1817] ${
                    errors.email ? 'border-red-700' : 'border-[#E5E2DD]'
                  }`}
                />
                {errors.email && (
                  <p role="alert" className="mt-1.5 text-xs text-red-700">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-phone" className="block text-xs font-medium text-[#5E5A56] mb-2">
                  Phone / WhatsApp (Optional)
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+27 83 221 8810"
                  value={form.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  className={`w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border rounded-sm text-[#1A1817] ${
                    errors.phone ? 'border-red-700' : 'border-[#E5E2DD]'
                  }`}
                />
                {errors.phone && (
                  <p role="alert" className="mt-1.5 text-xs text-red-700">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-type" className="block text-xs font-medium text-[#5E5A56] mb-2">
                  Inquiry Topic
                </label>
                <select
                  id="contact-type"
                  value={form.inquiryType}
                  onChange={(e) =>
                    updateField('inquiryType', e.target.value as ContactFormState['inquiryType'])
                  }
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border border-[#E5E2DD] rounded-sm text-[#1A1817]"
                >
                  <option value="Wedding Tasting">Wedding Tasting</option>
                  <option value="Custom Celebration">Custom Celebration</option>
                  <option value="Corporate Order">Corporate Order</option>
                  <option value="General Question">General Question</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="contact-date" className="block text-xs font-medium text-[#5E5A56] mb-2">
                Approximate Event Date (Optional)
              </label>
              <input
                id="contact-date"
                type="date"
                value={form.eventDate}
                onChange={(e) => updateField('eventDate', e.target.value)}
                className="w-full sm:w-64 px-3.5 py-2.5 text-sm bg-[#FAFAFA] border border-[#E5E2DD] rounded-sm text-[#1A1817]"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-medium text-[#5E5A56] mb-2">
                Message & Celebration Details *
              </label>
              <textarea
                id="contact-message"
                rows={4}
                placeholder="Tell us about your guest count, preferred flavours, venue, or questions..."
                value={form.message}
                onChange={(e) => updateField('message', e.target.value)}
                aria-invalid={Boolean(errors.message)}
                className={`w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border rounded-sm text-[#1A1817] ${
                  errors.message ? 'border-red-700' : 'border-[#E5E2DD]'
                }`}
              />
              {errors.message && (
                <p role="alert" className="mt-1.5 text-xs text-red-700">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="px-7 py-3.5 bg-[#6B2142] text-white text-sm font-medium rounded-sm hover:bg-[#521832] transition-colors cursor-pointer"
            >
              Send Studio Inquiry
            </button>
          </form>

          {inquiries.length > 0 && (
            <div className="mt-8 pt-6 border-t border-[#E5E2DD]">
              <h3 className="font-sans text-xs font-semibold text-[#5E5A56]">
                Sent Inquiries ({inquiries.length})
              </h3>
              <ul className="mt-3 space-y-3">
                {inquiries.map((inq) => (
                  <li
                    key={inq.id}
                    className="bg-white border border-[#E5E2DD] rounded-sm p-4 text-sm flex flex-col gap-1"
                  >
                    <div className="flex items-center justify-between text-xs text-[#5E5A56]">
                      <span className="font-mono text-[#6B2142]">{inq.id}</span>
                      <span>
                        {inq.inquiryType} · {inq.submittedAt}
                      </span>
                    </div>
                    <p className="text-[#1A1817]">{inq.message}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
