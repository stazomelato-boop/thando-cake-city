import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type AppView = 'home' | 'gallery' | 'pricing' | 'social' | 'contact' | 'order';

interface HeaderProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  savedOrdersCount: number;
}

const NAV_ITEMS: { id: Exclude<AppView, 'order'>; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'social', label: 'Social' },
  { id: 'contact', label: 'Contact' },
];

export function Header({ activeView, onNavigate, savedOrdersCount }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (view: AppView) => {
    setMobileOpen(false);
    onNavigate(view);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAFAFA]/95 backdrop-blur-sm border-b border-[#E5E2DD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 h-16 md:h-20 flex items-center justify-between gap-3 md:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleSelect('home');
          }}
          className="font-display text-xl sm:text-2xl md:text-[26px] font-semibold tracking-tight text-[#1A1817] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          Thando’s Cake City
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect(item.id);
                }}
                className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-150 ${
                  isActive
                    ? 'text-[#1A1817] border-[#6B2142]'
                    : 'text-[#5E5A56] border-transparent hover:text-[#1A1817] hover:border-[#E5E2DD]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('order')}
            className={`px-3.5 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === 'order'
                ? 'bg-[#1A1817] text-white'
                : 'bg-[#6B2142] text-white hover:bg-[#521832]'
            }`}
          >
            <span className="sm:hidden">
              {savedOrdersCount > 0 ? `Order (${savedOrdersCount})` : 'Order'}
            </span>
            <span className="hidden sm:inline">
              {savedOrdersCount > 0 ? `Order a Cake (${savedOrdersCount})` : 'Order a Cake'}
            </span>
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#1A1817] border border-[#E5E2DD] rounded-sm hover:bg-[#F4F3F1] transition-colors shrink-0 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#E5E2DD] bg-[#FAFAFA] px-6 py-4 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleSelect(item.id)}
                className={`w-full text-left py-3 px-2 text-base font-medium border-b border-[#E5E2DD]/60 last:border-b-0 transition-colors cursor-pointer ${
                  isActive ? 'text-[#6B2142]' : 'text-[#1A1817]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
