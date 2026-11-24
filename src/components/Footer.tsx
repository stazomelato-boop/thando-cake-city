import { STUDIO_INFO } from '../data/catalog';
import type { AppView } from './Header';

interface FooterProps {
  onNavigate: (view: AppView) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#E5E2DD] bg-[#F4F3F1] mt-24">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#E5E2DD]">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-semibold text-[#1A1817]">
              {STUDIO_INFO.name}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#5E5A56] max-w-md">
              Small-batch celebration cakes, seasonal patisserie menus, and architectural wedding
              tiers crafted to order in our Rosebank studio by {STUDIO_INFO.founder} and team.
            </p>
            <p className="mt-4 text-xs text-[#5E5A56]">
              {STUDIO_INFO.addressLine1} · {STUDIO_INFO.addressLine2}
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-sans text-xs font-semibold text-[#5E5A56]">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {(
                [
                  ['gallery', 'Photo Gallery'],
                  ['pricing', 'Seasonal Pricing'],
                  ['order', 'Online Order Form'],
                  ['social', 'Social Feed'],
                  ['contact', 'Contact & Tastings'],
                ] as const
              ).map(([view, label]) => (
                <li key={view}>
                  <button
                    type="button"
                    onClick={() => onNavigate(view)}
                    className="text-[#1A1817] hover:text-[#6B2142] transition-colors cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-sans text-xs font-semibold text-[#5E5A56]">
              Studio Hours & Direct Line
            </h2>
            <dl className="mt-4 space-y-2 text-sm text-[#1A1817]">
              {STUDIO_INFO.hours.map((row) => (
                <div key={row.days} className="flex justify-between gap-4">
                  <dt className="text-[#5E5A56]">{row.days}</dt>
                  <dd className="tabular-nums text-right">{row.time}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-[#5E5A56]">
              {STUDIO_INFO.phone} · {STUDIO_INFO.email}
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#5E5A56]">
          <p>© {new Date().getFullYear()} {STUDIO_INFO.name}. Handcrafted in Johannesburg.</p>
          <p>Instagram & TikTok: {STUDIO_INFO.instagram}</p>
        </div>
      </div>
    </footer>
  );
}
