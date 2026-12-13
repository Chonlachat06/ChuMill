import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_CONTENT } from '../config/brandConfig';
import { NAV_ITEMS } from '../utils/navigation';

interface HeaderProps {
  activeNavId: string;
  onOpenInquiry: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeNavId, onOpenInquiry }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="navbar_component sticky top-0 z-40 w-full bg-[#FFF7D6]/95 backdrop-blur-md border-b border-[#482719]/8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#hero"
          className="font-heading text-2xl font-semibold tracking-tight text-[#F15B98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F15B98] rounded-md"
        >
          {BRAND_CONTENT.brandName}
        </a>

        {/* Zone 2: 5 Clean Single-Line Nav Links with Active Highlight */}
        <nav
          aria-label="เมนูหลัก"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#482719]/80"
        >
          {NAV_ITEMS.map((link) => {
            const isActive = link.id === activeNavId;
            return (
              <a
                key={link.id}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F15B98] rounded-xs ${
                  isActive
                    ? 'border-[#F15B98] text-[#D63B7B] font-semibold'
                    : 'border-transparent hover:border-[#F15B98]/60 hover:text-[#482719]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenInquiry}
            className="hidden md:inline-flex items-center justify-center rounded-full bg-[#D63B7B] hover:bg-[#C02E6B] text-white text-sm font-medium px-5 py-2.5 min-h-[42px] whitespace-nowrap shrink-0 transition-all duration-200 shadow-sm hover:shadow cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#482719]"
          >
            สอบถามสินค้า
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'ปิดเมนูนำทาง' : 'เปิดเมนูนำทาง'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-[#482719] hover:bg-[#482719]/6 transition-colors focus-visible:outline-2 focus-visible:outline-[#F15B98]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden bg-[#FFFBEB] border-t border-[#482719]/10 px-4 py-4 shadow-lg"
        >
          <nav aria-label="เมนูนำทางมือถือ" className="flex flex-col gap-1">
            {NAV_ITEMS.map((link) => {
              const isActive = link.id === activeNavId;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={handleLinkClick}
                  aria-current={isActive ? 'location' : undefined}
                  className={`flex items-center px-4 min-h-[44px] rounded-2xl text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#FFF7D6] text-[#D63B7B] font-semibold'
                      : 'text-[#482719] hover:bg-[#FFF7D6]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <div className="pt-3 mt-2 border-t border-[#482719]/10">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenInquiry();
                }}
                className="w-full rounded-full bg-[#D63B7B] hover:bg-[#C02E6B] text-white font-medium text-base min-h-[44px] px-6 py-2.5 transition-colors cursor-pointer"
              >
                สอบถามสินค้า
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
