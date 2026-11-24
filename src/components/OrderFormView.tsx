import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { CheckCircle2, Minus, Plus } from 'lucide-react';
import {
  CAKE_FINISHES,
  CAKE_FLAVOURS,
  CAKE_TIERS,
  DIETARY_OPTIONS,
  SEASONS,
  STUDIO_INFO,
  type SeasonId,
} from '../data/catalog';
import {
  FREE_DELIVERY_THRESHOLD,
  STANDARD_DELIVERY_FEE,
  calculateOrderQuote,
  formatRand,
  generateOrderReference,
  getMinOrderDate,
} from '../utils/pricing';
import { validateOrderForm, type OrderFormState } from '../utils/validation';

export interface SubmittedOrder {
  reference: string;
  createdAt: string;
  tierName: string;
  seasonName: string;
  flavourName: string;
  finishName: string;
  dietaryName: string;
  quantity: number;
  fulfillment: 'collection' | 'delivery';
  eventDate: string;
  deliverySuburb: string;
  inscription: string;
  designNotes: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  total: number;
  depositDue: number;
  balanceDue: number;
}

export interface OrderPreset {
  tierId?: string;
  seasonId?: SeasonId;
  flavourId?: string;
  finishId?: string;
  styleNote?: string;
}

interface OrderFormViewProps {
  preset: OrderPreset | null;
  savedOrders: SubmittedOrder[];
  onOrderCreated: (order: SubmittedOrder) => void;
}

export function OrderFormView({ preset, savedOrders, onOrderCreated }: OrderFormViewProps) {
  const [form, setForm] = useState<OrderFormState>({
    tierId: preset?.tierId ?? 'celebration-8',
    seasonId: preset?.seasonId ?? 'spring-summer',
    flavourId: preset?.flavourId ?? 'pistachio-citrus',
    finishId: preset?.finishId ?? 'smooth-swiss',
    dietaryId: 'standard',
    quantity: 1,
    fulfillment: 'collection',
    eventDate: '',
    deliverySuburb: '',
    inscription: '',
    designNotes: preset?.styleNote ?? '',
    customerName: '',
    customerEmail: '',
    customerPhone: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedOrder, setConfirmedOrder] = useState<SubmittedOrder | null>(null);

  useEffect(() => {
    if (!preset) return;
    setForm((prev) => ({
      ...prev,
      tierId: preset.tierId ?? prev.tierId,
      seasonId: preset.seasonId ?? prev.seasonId,
      flavourId: preset.flavourId ?? prev.flavourId,
      finishId: preset.finishId ?? prev.finishId,
      designNotes: preset.styleNote ? preset.styleNote : prev.designNotes,
    }));
    setConfirmedOrder(null);
  }, [preset]);

  const quote = useMemo(
    () =>
      calculateOrderQuote({
        tierId: form.tierId,
        seasonId: form.seasonId,
        flavourId: form.flavourId,
        finishId: form.finishId,
        dietaryId: form.dietaryId,
        quantity: form.quantity,
        fulfillment: form.fulfillment,
      }),
    [
      form.tierId,
      form.seasonId,
      form.flavourId,
      form.finishId,
      form.dietaryId,
      form.quantity,
      form.fulfillment,
    ]
  );

  const minDate = useMemo(() => getMinOrderDate(quote.leadTimeDays), [quote.leadTimeDays]);

  const selectedTier = CAKE_TIERS.find((t) => t.id === form.tierId) ?? CAKE_TIERS[1];
  const selectedSeason = SEASONS.find((s) => s.id === form.seasonId) ?? SEASONS[0];
  const selectedFlavour = CAKE_FLAVOURS.find((f) => f.id === form.flavourId) ?? CAKE_FLAVOURS[0];
  const selectedFinish = CAKE_FINISHES.find((f) => f.id === form.finishId) ?? CAKE_FINISHES[0];
  const selectedDietary =
    DIETARY_OPTIONS.find((d) => d.id === form.dietaryId) ?? DIETARY_OPTIONS[0];

  const updateField = <K extends keyof OrderFormState>(key: K, value: OrderFormState[K]) => {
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
    const validationErrors = validateOrderForm(form, minDate);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const order: SubmittedOrder = {
      reference: generateOrderReference(),
      createdAt: new Date().toLocaleDateString('en-ZA', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      tierName: selectedTier.name,
      seasonName: selectedSeason.name,
      flavourName: selectedFlavour.name,
      finishName: selectedFinish.name,
      dietaryName: selectedDietary.name,
      quantity: quote.quantity,
      fulfillment: form.fulfillment,
      eventDate: form.eventDate,
      deliverySuburb: form.deliverySuburb.trim(),
      inscription: form.inscription.trim(),
      designNotes: form.designNotes.trim(),
      customerName: form.customerName.trim(),
      customerEmail: form.customerEmail.trim(),
      customerPhone: form.customerPhone.trim(),
      total: quote.total,
      depositDue: quote.depositDue,
      balanceDue: quote.balanceDue,
    };

    onOrderCreated(order);
    setConfirmedOrder(order);
    setErrors({});
  };

  const handleStartNewOrder = () => {
    setConfirmedOrder(null);
    setForm((prev) => ({
      ...prev,
      inscription: '',
      designNotes: '',
      eventDate: '',
    }));
  };

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 pt-12 md:pt-16">
      <div className="pb-10 border-b border-[#E5E2DD]">
        <p className="text-sm text-[#5E5A56]">Online Custom Ordering</p>
        <h1 className="mt-2 text-4xl md:text-5xl font-medium text-[#1A1817]">
          Configure Your Celebration Cake
        </h1>
        <p className="mt-3 text-base text-[#5E5A56] max-w-2xl">
          Choose your cake structure, seasonal menu, flavour pairing, and finish. Your itemized
          estimate updates automatically as you customize.
        </p>
      </div>

      {confirmedOrder ? (
        <div
          data-testid="order-confirmation"
          className="mt-10 bg-white border border-[#E5E2DD] rounded-sm p-8 md:p-10 max-w-3xl"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-[#6B2142] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-mono text-xs text-[#6B2142]">
                Order Request Confirmed · {confirmedOrder.reference}
              </p>
              <h2 className="mt-1 font-display text-3xl font-medium text-[#1A1817]">
                Thank you, {confirmedOrder.customerName}
              </h2>
              <p className="mt-2 text-sm text-[#5E5A56] leading-relaxed">
                Your bespoke order request has been logged for{' '}
                <strong className="font-semibold text-[#1A1817]">{confirmedOrder.eventDate}</strong>.
                We have prepared a booking invoice to send to {confirmedOrder.customerEmail}. A 50%
                deposit ({formatRand(confirmedOrder.depositDue)}) secures your studio slot.
              </p>
            </div>
          </div>

          <dl className="mt-8 pt-6 border-t border-[#E5E2DD] grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-sm">
            <div>
              <dt className="text-xs text-[#5E5A56]">Cake Structure</dt>
              <dd className="mt-0.5 font-medium text-[#1A1817]">
                {confirmedOrder.quantity} × {confirmedOrder.tierName}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#5E5A56]">Seasonal Menu</dt>
              <dd className="mt-0.5 font-medium text-[#1A1817]">{confirmedOrder.seasonName}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#5E5A56]">Flavour Pairing</dt>
              <dd className="mt-0.5 font-medium text-[#1A1817]">{confirmedOrder.flavourName}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#5E5A56]">Finish & Dietary</dt>
              <dd className="mt-0.5 font-medium text-[#1A1817]">
                {confirmedOrder.finishName} · {confirmedOrder.dietaryName}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#5E5A56]">Fulfillment</dt>
              <dd className="mt-0.5 font-medium text-[#1A1817]">
                {confirmedOrder.fulfillment === 'delivery'
                  ? `Johannesburg Delivery (${confirmedOrder.deliverySuburb})`
                  : `Studio Collection (${STUDIO_INFO.addressLine1})`}
              </dd>
            </div>
            {confirmedOrder.inscription && (
              <div>
                <dt className="text-xs text-[#5E5A56]">Cake Inscription</dt>
                <dd className="mt-0.5 font-medium text-[#1A1817]">“{confirmedOrder.inscription}”</dd>
              </div>
            )}
          </dl>

          <div className="mt-8 pt-6 border-t border-[#E5E2DD] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-6 text-sm tabular-nums">
              <div>
                <span className="text-xs text-[#5E5A56] block">Estimated Total</span>
                <span className="text-lg font-semibold text-[#1A1817]">
                  {formatRand(confirmedOrder.total)}
                </span>
              </div>
              <div>
                <span className="text-xs text-[#5E5A56] block">50% Booking Deposit</span>
                <span className="text-lg font-semibold text-[#6B2142]">
                  {formatRand(confirmedOrder.depositDue)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleStartNewOrder}
              className="px-6 py-3 bg-[#1A1817] text-white text-sm font-medium rounded-sm hover:bg-[#332F2D] transition-colors cursor-pointer"
            >
              Place Another Order
            </button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
        >
          {/* Left Column: Structured Order Configuration */}
          <div className="lg:col-span-7 space-y-10">
            {/* 01. Structure & Seasonal Menu */}
            <div className="bg-white border border-[#E5E2DD] rounded-sm p-6 md:p-8 space-y-6">
              <h2 className="font-display text-2xl font-medium text-[#1A1817]">
                01. Cake Size & Seasonal Pricing Tier
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="order-season" className="block text-xs font-medium text-[#5E5A56] mb-2">
                    Seasonal Menu
                  </label>
                  <select
                    id="order-season"
                    value={form.seasonId}
                    onChange={(e) => updateField('seasonId', e.target.value as SeasonId)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border border-[#E5E2DD] rounded-sm text-[#1A1817] focus:border-[#6B2142]"
                  >
                    {SEASONS.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="order-tier" className="block text-xs font-medium text-[#5E5A56] mb-2">
                    Cake Structure & Servings
                  </label>
                  <select
                    id="order-tier"
                    value={form.tierId}
                    onChange={(e) => updateField('tierId', e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border border-[#E5E2DD] rounded-sm text-[#1A1817] focus:border-[#6B2142]"
                  >
                    {CAKE_TIERS.map((tier) => (
                      <option key={tier.id} value={tier.id}>
                        {tier.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="order-flavour" className="block text-xs font-medium text-[#5E5A56] mb-2">
                    Sponge & Filling Flavour
                  </label>
                  <select
                    id="order-flavour"
                    value={form.flavourId}
                    onChange={(e) => updateField('flavourId', e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border border-[#E5E2DD] rounded-sm text-[#1A1817] focus:border-[#6B2142]"
                  >
                    {CAKE_FLAVOURS.map((flavour) => (
                      <option key={flavour.id} value={flavour.id}>
                        {flavour.name}
                      </option>
                    ))}
                  </select>
                  <p className="mt-1.5 text-xs text-[#5E5A56]">
                    {selectedFlavour.notes}
                    {selectedFlavour.surcharge > 0 ? ` (+${formatRand(selectedFlavour.surcharge)})` : ''}
                  </p>
                </div>

                <div>
                  <label htmlFor="order-finish" className="block text-xs font-medium text-[#5E5A56] mb-2">
                    Exterior Finish & Garnish
                  </label>
                  <select
                    id="order-finish"
                    value={form.finishId}
                    onChange={(e) => updateField('finishId', e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border border-[#E5E2DD] rounded-sm text-[#1A1817] focus:border-[#6B2142]"
                  >
                    {CAKE_FINISHES.map((finish) => (
                      <option key={finish.id} value={finish.id}>
                        {finish.name}
                      </option>
                    ))}
                  </select>
                  <p className="mt-1.5 text-xs text-[#5E5A56]">
                    {selectedFinish.description}
                    {selectedFinish.surcharge > 0 ? ` (+${formatRand(selectedFinish.surcharge)})` : ''}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                <div>
                  <label htmlFor="order-dietary" className="block text-xs font-medium text-[#5E5A56] mb-2">
                    Dietary Preference
                  </label>
                  <select
                    id="order-dietary"
                    value={form.dietaryId}
                    onChange={(e) =>
                      updateField('dietaryId', e.target.value as OrderFormState['dietaryId'])
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border border-[#E5E2DD] rounded-sm text-[#1A1817] focus:border-[#6B2142]"
                  >
                    {DIETARY_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.name} {opt.surcharge > 0 ? `(+${formatRand(opt.surcharge)})` : ''}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#5E5A56] mb-2">Quantity</span>
                  <div className="inline-flex items-center border border-[#E5E2DD] bg-[#FAFAFA] rounded-sm">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => updateField('quantity', Math.max(1, form.quantity - 1))}
                      className="w-10 h-10 inline-flex items-center justify-center text-[#1A1817] hover:bg-[#F4F3F1] cursor-pointer"
                    >
                      <Minus className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <span
                      data-testid="order-quantity"
                      className="w-12 text-center text-sm font-semibold tabular-nums"
                    >
                      {form.quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => updateField('quantity', Math.min(10, form.quantity + 1))}
                      className="w-10 h-10 inline-flex items-center justify-center text-[#1A1817] hover:bg-[#F4F3F1] cursor-pointer"
                    >
                      <Plus className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* 02. Celebration Date, Delivery & Personalization */}
            <div className="bg-white border border-[#E5E2DD] rounded-sm p-6 md:p-8 space-y-6">
              <h2 className="font-display text-2xl font-medium text-[#1A1817]">
                02. Fulfillment & Personalization
              </h2>

              <fieldset>
                <legend className="text-xs font-medium text-[#5E5A56] mb-2">
                  Collection or Johannesburg Delivery
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    aria-pressed={form.fulfillment === 'collection'}
                    onClick={() => updateField('fulfillment', 'collection')}
                    className={`p-4 text-left border rounded-sm transition-colors cursor-pointer ${
                      form.fulfillment === 'collection'
                        ? 'border-[#6B2142] bg-[#6B2142]/5'
                        : 'border-[#E5E2DD] bg-[#FAFAFA] hover:border-[#1A1817]/40'
                    }`}
                  >
                    <p className="text-sm font-semibold text-[#1A1817]">Rosebank Studio Collection</p>
                    <p className="mt-1 text-xs text-[#5E5A56]">Complimentary · 14 Tyrwhitt Ave</p>
                  </button>
                  <button
                    type="button"
                    aria-pressed={form.fulfillment === 'delivery'}
                    onClick={() => updateField('fulfillment', 'delivery')}
                    className={`p-4 text-left border rounded-sm transition-colors cursor-pointer ${
                      form.fulfillment === 'delivery'
                        ? 'border-[#6B2142] bg-[#6B2142]/5'
                        : 'border-[#E5E2DD] bg-[#FAFAFA] hover:border-[#1A1817]/40'
                    }`}
                  >
                    <p className="text-sm font-semibold text-[#1A1817]">Chilled Van Delivery</p>
                    <p className="mt-1 text-xs text-[#5E5A56]">
                      {formatRand(STANDARD_DELIVERY_FEE)} · Free over{' '}
                      {formatRand(FREE_DELIVERY_THRESHOLD)}
                    </p>
                  </button>
                </div>
              </fieldset>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="order-date" className="block text-xs font-medium text-[#5E5A56] mb-2">
                    Event or Collection Date *
                  </label>
                  <input
                    id="order-date"
                    type="date"
                    min={minDate}
                    value={form.eventDate}
                    onChange={(e) => updateField('eventDate', e.target.value)}
                    aria-invalid={Boolean(errors.eventDate)}
                    className={`w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border rounded-sm text-[#1A1817] ${
                      errors.eventDate ? 'border-red-700' : 'border-[#E5E2DD]'
                    }`}
                  />
                  {errors.eventDate ? (
                    <p role="alert" className="mt-1.5 text-xs text-red-700">
                      {errors.eventDate}
                    </p>
                  ) : (
                    <p className="mt-1.5 text-xs text-[#5E5A56]">
                      Earliest slot for {selectedSeason.shortName}: {minDate}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="order-inscription" className="block text-xs font-medium text-[#5E5A56] mb-2">
                    Hand-Piped Inscription (Optional)
                  </label>
                  <input
                    id="order-inscription"
                    type="text"
                    maxLength={60}
                    placeholder="e.g. Happy 30th Lerato"
                    value={form.inscription}
                    onChange={(e) => updateField('inscription', e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border border-[#E5E2DD] rounded-sm text-[#1A1817]"
                  />
                  {errors.inscription && (
                    <p role="alert" className="mt-1.5 text-xs text-red-700">
                      {errors.inscription}
                    </p>
                  )}
                </div>
              </div>

              {form.fulfillment === 'delivery' && (
                <div>
                  <label htmlFor="order-suburb" className="block text-xs font-medium text-[#5E5A56] mb-2">
                    Johannesburg Delivery Suburb & Venue Address *
                  </label>
                  <input
                    id="order-suburb"
                    type="text"
                    placeholder="e.g. Houghton Estate, 22 Central Street"
                    value={form.deliverySuburb}
                    onChange={(e) => updateField('deliverySuburb', e.target.value)}
                    aria-invalid={Boolean(errors.deliverySuburb)}
                    className={`w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border rounded-sm text-[#1A1817] ${
                      errors.deliverySuburb ? 'border-red-700' : 'border-[#E5E2DD]'
                    }`}
                  />
                  {errors.deliverySuburb && (
                    <p role="alert" className="mt-1.5 text-xs text-red-700">
                      {errors.deliverySuburb}
                    </p>
                  )}
                </div>
              )}

              <div>
                <label htmlFor="order-notes" className="block text-xs font-medium text-[#5E5A56] mb-2">
                  Colour Palette, Floral Notes or Allergies (Optional)
                </label>
                <textarea
                  id="order-notes"
                  rows={3}
                  placeholder="Share table linen tones, floral preferences, or allergen notes..."
                  value={form.designNotes}
                  onChange={(e) => updateField('designNotes', e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border border-[#E5E2DD] rounded-sm text-[#1A1817]"
                />
              </div>
            </div>

            {/* 03. Customer Contact Details */}
            <div className="bg-white border border-[#E5E2DD] rounded-sm p-6 md:p-8 space-y-6">
              <h2 className="font-display text-2xl font-medium text-[#1A1817]">
                03. Your Contact Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="sm:col-span-2">
                  <label htmlFor="customer-name" className="block text-xs font-medium text-[#5E5A56] mb-2">
                    Full Name *
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. Naledi Khumalo"
                    value={form.customerName}
                    onChange={(e) => updateField('customerName', e.target.value)}
                    aria-invalid={Boolean(errors.customerName)}
                    className={`w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border rounded-sm text-[#1A1817] ${
                      errors.customerName ? 'border-red-700' : 'border-[#E5E2DD]'
                    }`}
                  />
                  {errors.customerName && (
                    <p role="alert" className="mt-1.5 text-xs text-red-700">
                      {errors.customerName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="customer-email" className="block text-xs font-medium text-[#5E5A56] mb-2">
                    Email Address *
                  </label>
                  <input
                    id="customer-email"
                    type="email"
                    autoComplete="email"
                    placeholder="naledi@example.co.za"
                    value={form.customerEmail}
                    onChange={(e) => updateField('customerEmail', e.target.value)}
                    aria-invalid={Boolean(errors.customerEmail)}
                    className={`w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border rounded-sm text-[#1A1817] ${
                      errors.customerEmail ? 'border-red-700' : 'border-[#E5E2DD]'
                    }`}
                  />
                  {errors.customerEmail && (
                    <p role="alert" className="mt-1.5 text-xs text-red-700">
                      {errors.customerEmail}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="customer-phone" className="block text-xs font-medium text-[#5E5A56] mb-2">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    id="customer-phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+27 82 441 9021"
                    value={form.customerPhone}
                    onChange={(e) => updateField('customerPhone', e.target.value)}
                    aria-invalid={Boolean(errors.customerPhone)}
                    className={`w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border rounded-sm text-[#1A1817] ${
                      errors.customerPhone ? 'border-red-700' : 'border-[#E5E2DD]'
                    }`}
                  />
                  {errors.customerPhone && (
                    <p role="alert" className="mt-1.5 text-xs text-red-700">
                      {errors.customerPhone}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Live Itemized Quote */}
          <aside className="lg:col-span-5 lg:sticky lg:top-28 bg-white border border-[#E5E2DD] rounded-sm p-6 md:p-8">
            <p className="text-xs font-semibold text-[#5E5A56]">
              Live Order Estimate
            </p>
            <h2 className="mt-1 font-display text-3xl font-medium text-[#1A1817]">
              {selectedTier.name}
            </h2>
            <p className="mt-1 text-xs text-[#5E5A56]">
              {selectedSeason.name} · Serves {selectedTier.serves}
            </p>

            <dl className="mt-6 pt-6 border-t border-[#E5E2DD] space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-[#5E5A56]">Seasonal Tier Rate</dt>
                <dd className="tabular-nums font-medium text-[#1A1817]">
                  {formatRand(quote.seasonalTierPrice)}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#5E5A56]">Flavour ({selectedFlavour.name.split('&')[0].trim()})</dt>
                <dd className="tabular-nums text-[#1A1817]">
                  {quote.flavourSurcharge === 0 ? 'Included' : `+${formatRand(quote.flavourSurcharge)}`}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#5E5A56]">Finish ({selectedFinish.name.split('&')[0].trim()})</dt>
                <dd className="tabular-nums text-[#1A1817]">
                  {quote.finishSurcharge === 0 ? 'Included' : `+${formatRand(quote.finishSurcharge)}`}
                </dd>
              </div>
              {quote.dietarySurcharge > 0 && (
                <div className="flex justify-between gap-4">
                  <dt className="text-[#5E5A56]">{selectedDietary.name}</dt>
                  <dd className="tabular-nums text-[#1A1817]">
                    +{formatRand(quote.dietarySurcharge)}
                  </dd>
                </div>
              )}
              {quote.quantity > 1 && (
                <div className="flex justify-between gap-4">
                  <dt className="text-[#5E5A56]">Quantity</dt>
                  <dd className="tabular-nums text-[#1A1817]">× {quote.quantity}</dd>
                </div>
              )}
              <div className="flex justify-between gap-4 pt-3 border-t border-[#E5E2DD]">
                <dt className="text-[#5E5A56]">
                  {form.fulfillment === 'delivery' ? 'Johannesburg Delivery' : 'Studio Collection'}
                </dt>
                <dd className="tabular-nums text-[#1A1817]">
                  {quote.deliveryFee === 0 ? 'Complimentary' : formatRand(quote.deliveryFee)}
                </dd>
              </div>
            </dl>

            <div className="mt-6 pt-6 border-t border-[#E5E2DD]">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-sm font-medium text-[#1A1817]">Estimated Total</span>
                <span
                  data-testid="quote-total"
                  className="font-display text-3xl font-semibold text-[#1A1817] tabular-nums"
                >
                  {formatRand(quote.total)}
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between text-xs text-[#5E5A56] tabular-nums">
                <span>50% Deposit to Confirm Date</span>
                <span className="font-semibold text-[#6B2142]">{formatRand(quote.depositDue)}</span>
              </div>
              <div className="mt-1 flex items-center justify-between text-xs text-[#5E5A56] tabular-nums">
                <span>Balance Due on {form.fulfillment === 'delivery' ? 'Delivery' : 'Collection'}</span>
                <span>{formatRand(quote.balanceDue)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="mt-7 w-full py-3.5 px-6 bg-[#6B2142] text-white text-sm font-medium rounded-sm hover:bg-[#521832] transition-colors duration-150 cursor-pointer"
            >
              Submit Order Request
            </button>

            <p className="mt-3 text-xs leading-relaxed text-[#5E5A56]">
              No payment is charged online today. We confirm calendar availability within 4 studio
              hours and email your EFT / card deposit link.
            </p>
          </aside>
        </form>
      )}

      {/* Saved Orders Ledger */}
      {savedOrders.length > 0 && (
        <div className="mt-16 pt-12 border-t border-[#E5E2DD]">
          <h2 className="font-display text-3xl font-medium text-[#1A1817]">
            Your Recent Order Requests ({savedOrders.length})
          </h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {savedOrders.map((ord) => (
              <div
                key={ord.reference}
                className="bg-white border border-[#E5E2DD] rounded-sm p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 text-xs text-[#5E5A56]">
                    <span className="font-mono font-medium text-[#6B2142]">{ord.reference}</span>
                    <span>Event: {ord.eventDate}</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-medium text-[#1A1817]">
                    {ord.quantity} × {ord.tierName}
                  </h3>
                  <p className="mt-1 text-sm text-[#5E5A56]">
                    {ord.flavourName} · {ord.finishName}
                  </p>
                </div>
                <div className="pt-4 border-t border-[#E5E2DD] flex items-center justify-between text-sm tabular-nums">
                  <span className="text-[#5E5A56]">{ord.customerName}</span>
                  <span className="font-semibold text-[#1A1817]">{formatRand(ord.total)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
