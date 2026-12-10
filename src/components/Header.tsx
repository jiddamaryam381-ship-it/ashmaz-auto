import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion } from 'motion/react';
import { DEALERSHIP, buildWhatsAppUrl } from '../data/dealership';

export type AppRoute = 'home' | 'inventory' | 'about' | 'contact' | 'vehicle';

interface HeaderProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

const NAV_ITEMS: { route: Exclude<AppRoute, 'vehicle'>; label: string }[] = [
  { route: 'home', label: 'Home' },
  { route: 'inventory', label: 'Inventory' },
  { route: 'about', label: 'About' },
  { route: 'contact', label: 'Contact' },
];

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (route: AppRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  const whatsappUrl = buildWhatsAppUrl(
    'Hello Ashmaz Autos Limited, I would like to make an enquiry about your vehicles in Katampe, Abuja.'
  );

  return (
    <header className="sticky top-0 z-40 bg-[#080808]/95 backdrop-blur-md border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-element clean brand wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display text-2xl sm:text-[1.7rem] font-semibold tracking-tight text-white hover:text-[#D4AF67] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A059]"
        >
          {DEALERSHIP.shortName}
        </button>

        {/* Zone 2: 4 concise single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-[13px] font-medium tracking-wide text-white/70"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              currentRoute === item.route ||
              (currentRoute === 'vehicle' && item.route === 'inventory');
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`relative py-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A059] ${
                  isActive ? 'text-white' : 'hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="header-active-underline"
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#C5A059]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-wide text-[#080808] bg-[#C5A059] hover:bg-[#D4AF67] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
          >
            WhatsApp Enquiry
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-white/85 hover:text-white transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#080808] px-4 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive =
              currentRoute === item.route ||
              (currentRoute === 'vehicle' && item.route === 'inventory');
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`w-full text-left px-3 py-3 text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#D4AF67] bg-white/5'
                    : 'text-white/80 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="pt-3 border-t border-white/10">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center px-4 py-3 text-sm font-semibold text-[#080808] bg-[#C5A059] hover:bg-[#D4AF67] transition-colors"
            >
              WhatsApp Enquiry
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
