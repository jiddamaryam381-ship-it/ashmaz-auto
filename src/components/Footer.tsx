import { Phone, MessageSquare, MapPin } from 'lucide-react';
import { DEALERSHIP, buildWhatsAppUrl, type WorkingHoursState } from '../data/dealership';
import type { AppRoute } from './Header';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
  workingHours: WorkingHoursState;
}

export function Footer({ onNavigate, workingHours }: FooterProps) {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello Ashmaz Autos Limited, I found your dealership listing in Katampe, Abuja and would like to enquire.'
  );

  return (
    <footer className="bg-[#0A0A0A] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand & Verified Description */}
          <div className="md:col-span-5 space-y-4">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-white">
              {DEALERSHIP.name}
            </h2>
            <p className="text-sm leading-relaxed text-white/70 max-w-md">
              {DEALERSHIP.description}
            </p>
            <div className="flex items-start gap-2.5 text-sm text-white/75 pt-1">
              <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{DEALERSHIP.address}</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#D4AF67]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('inventory')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Vehicle Inventory
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About Ashmaz Autos
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact & Location
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#D4AF67]">
              Direct Enquiries
            </h3>
            <div className="space-y-2.5 text-sm">
              <a
                href={`tel:${DEALERSHIP.phoneTel}`}
                className="flex items-center gap-2.5 text-white/85 hover:text-[#D4AF67] transition-colors font-mono tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#C5A059] shrink-0" aria-hidden="true" />
                <span>{DEALERSHIP.phoneDisplay}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-white/85 hover:text-[#D4AF67] transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-[#C5A059] shrink-0" aria-hidden="true" />
                <span>WhatsApp Dealership Desk</span>
              </a>
            </div>
            <div className="pt-3 border-t border-white/10 text-xs text-white/65 space-y-1">
              <p className="text-white/85 font-medium">{workingHours.schedule}</p>
              <p>
                {workingHours.isConfirmed
                  ? 'Confirmed dealership schedule'
                  : 'Directory-listed hours (editable for confirmation)'}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Legal / Concept Disclosure */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/55">
          <p>{DEALERSHIP.conceptDisclosure}</p>
          <p className="shrink-0 font-medium text-white/70">Concept by AutoLeadWebs</p>
        </div>
      </div>
    </footer>
  );
}
