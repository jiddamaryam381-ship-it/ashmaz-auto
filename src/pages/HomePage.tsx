import { ArrowRight, MapPin, Phone, MessageSquare, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import {
  DEALERSHIP,
  VEHICLE_CATEGORIES,
  buildWhatsAppUrl,
  type WorkingHoursState,
} from '../data/dealership';
import type { VehicleCategory, VehicleListing } from '../data/inventory';
import { VehicleMediaFrame } from '../components/VehicleMediaFrame';
import { WorkingHoursControl } from '../components/WorkingHoursControl';
import type { AppRoute } from '../components/Header';

interface HomePageProps {
  inventory: VehicleListing[];
  workingHours: WorkingHoursState;
  onUpdateHours: (next: WorkingHoursState) => void;
  onResetHours: () => void;
  onNavigate: (route: AppRoute) => void;
  onSelectCategory: (category: VehicleCategory) => void;
  onSelectVehicle: (id: string) => void;
}

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Total+Energy+Filling+Station+Katampe+Road+Katampe+Abuja+Nigeria';

export function HomePage({
  inventory,
  workingHours,
  onUpdateHours,
  onResetHours,
  onNavigate,
  onSelectCategory,
  onSelectVehicle,
}: HomePageProps) {
  const featuredSlots = inventory.slice(0, 3);
  const whatsappGeneralUrl = buildWhatsAppUrl(
    'Hello Ashmaz Autos Limited, I would like to enquire about available vehicles in Katampe, Abuja.'
  );

  const getCategoryCountLabel = (categoryId: VehicleCategory) => {
    const matching = inventory.filter((item) => item.category === categoryId);
    const verifiedCount = matching.filter((item) => !item.isPlaceholder).length;
    if (verifiedCount > 0) {
      return `${verifiedCount} verified · ${matching.length} total`;
    }
    return `${matching.length} showcase ${matching.length === 1 ? 'slot' : 'slots'}`;
  };

  return (
    <div>
      {/* 1. Hero Section — Full-Bleed Architectural Showroom & Luxury SUV Backdrop */}
      <section className="relative bg-[#080808] text-white overflow-hidden">
        <div className="relative min-h-[580px] lg:min-h-[680px] flex items-center">
          <div className="absolute inset-0 bg-[#0D0D0D]">
            <img
              src={DEALERSHIP.heroPavilionImage}
              alt="Illustrative luxury SUV showroom concept for Ashmaz Autos Limited"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-[64%_center] lg:object-center opacity-85"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/80 to-[#080808]/15"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#080808] to-transparent"
            />
          </div>

          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl space-y-6"
            >
              <div className="flex items-center gap-3 text-xs font-medium tracking-[0.16em] uppercase text-[#D4AF67]">
                <span className="w-8 h-px bg-[#C5A059]" aria-hidden="true" />
                <span>{DEALERSHIP.name}</span>
                <span aria-hidden="true" className="text-white/35">
                  ·
                </span>
                <span className="text-white/75">{DEALERSHIP.shortAddress}</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[4rem] font-semibold leading-[1.06] tracking-tight text-white">
                Curated Mobility Across Abuja,{' '}
                <span className="italic font-medium text-[#E5D4B3]">Built on Direct Trust</span>
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-white/80 max-w-xl">
                {DEALERSHIP.description}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-3">
                <button
                  type="button"
                  onClick={() => onNavigate('inventory')}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 text-xs sm:text-sm font-semibold tracking-wide bg-[#C5A059] text-[#080808] hover:bg-[#D4AF67] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Explore Vehicles</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 text-xs sm:text-sm font-semibold tracking-wide border border-white/30 bg-black/25 backdrop-blur-xs text-white hover:border-white hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Contact Dealership</span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Full-Width Showroom Anchor Strip below Hero */}
        <div className="border-t border-white/10 bg-[#0C0C0C]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 text-xs">
            <div className="space-y-1">
              <p className="uppercase tracking-widest text-[#D4AF67] font-medium">
                Katampe Showroom
              </p>
              <p className="text-white/80 leading-relaxed">{DEALERSHIP.address}</p>
            </div>

            <div className="space-y-1 md:border-l md:border-white/10 md:pl-8">
              <p className="uppercase tracking-widest text-[#D4AF67] font-medium">
                Vehicle Categories
              </p>
              <p className="text-white/80">Brand-New · Foreign-Used · Nigerian-Used</p>
            </div>

            <div className="space-y-1 md:border-l md:border-white/10 md:pl-8">
              <p className="uppercase tracking-widest text-[#D4AF67] font-medium">
                Direct Desk & Schedule
              </p>
              <p className="text-white/85 font-mono tabular-nums">
                <a
                  href={`tel:${DEALERSHIP.phoneTel}`}
                  className="hover:text-[#D4AF67] transition-colors"
                >
                  {DEALERSHIP.phoneDisplay}
                </a>
                <span className="text-white/40 mx-2">·</span>
                <span className="font-sans text-white/75">{workingHours.schedule}</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Three Vehicle Categories Showcase */}
      <section className="bg-[#FAFAFA] py-20 sm:py-24 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-neutral-200">
            <div className="max-w-xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8C6A28]">
                Dealership Categories
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-[#0A0A0A] leading-tight">
                Three Distinct Pathways to Ownership
              </h2>
            </div>
            <p className="text-sm text-neutral-600 max-w-md leading-relaxed">
              Whether sourcing a zero-mileage delivery, an imported foreign-used model, or a
              dependable Nigerian-used vehicle, Ashmaz Autos structures every acquisition clearly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 pt-12">
            {VEHICLE_CATEGORIES.map((category) => (
              <article
                key={category.id}
                className="group relative bg-white border border-neutral-200 hover:border-[#C5A059]/80 p-8 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-16px_rgba(10,10,10,0.12)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] bg-[#C5A059] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                />

                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-[#8C6A28] font-medium">{category.index}</span>
                    <span className="text-neutral-500 tabular-nums">
                      {getCategoryCountLabel(category.id)}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-[1.75rem] font-semibold text-[#0A0A0A]">
                    {category.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-600">{category.summary}</p>
                </div>

                <div className="pt-8 mt-8 border-t border-neutral-100 flex items-center justify-between gap-4">
                  <span className="text-xs text-neutral-500">{category.highlight}</span>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(category.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A0A0A] group-hover:text-[#8C6A28] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Explore</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Inventory Preview */}
      <section className="bg-white py-20 sm:py-24 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8C6A28]">
                Showroom Catalog Preview
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-[#0A0A0A] leading-tight">
                Featured Showcase Slots
              </h2>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Illustrative vehicle photography is shown below as temporary placeholders until
                verified Ashmaz Autos Limited stock sheets are supplied.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('inventory')}
              className="inline-flex items-center gap-2.5 px-6 py-3 text-xs font-semibold tracking-wide bg-[#0A0A0A] text-white hover:bg-[#1F1F1F] transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <span>View Full Inventory</span>
              <ArrowRight className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {featuredSlots.map((vehicle) => (
              <article
                key={vehicle.id}
                className="group bg-[#FAFAFA] border border-neutral-200 hover:border-[#C5A059]/70 flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-16px_rgba(10,10,10,0.12)]"
              >
                <button
                  type="button"
                  onClick={() => onSelectVehicle(vehicle.id)}
                  className="aspect-[4/3] w-full overflow-hidden bg-[#111111] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]"
                >
                  <VehicleMediaFrame
                    src={vehicle.images[0]}
                    alt={vehicle.title}
                    bodyType={vehicle.bodyType}
                    category={vehicle.category}
                    slotCode={vehicle.slotCode}
                    compact
                    hoverZoom
                  />
                </button>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs text-neutral-500">
                      <span className="font-semibold text-[#8C6A28]">{vehicle.category}</span>
                      <span className="font-mono text-[11px] text-neutral-500">
                        {vehicle.isPlaceholder ? `${vehicle.slotCode} · Placeholder` : vehicle.year}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold text-[#0A0A0A] leading-snug">
                      <button
                        type="button"
                        onClick={() => onSelectVehicle(vehicle.id)}
                        className="text-left hover:text-[#8C6A28] transition-colors cursor-pointer"
                      >
                        {vehicle.title}
                      </button>
                    </h3>
                    <p className="text-xs text-neutral-600 line-clamp-2 leading-relaxed">
                      {vehicle.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-neutral-200 flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold tabular-nums text-[#0A0A0A]">
                      {vehicle.priceLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectVehicle(vehicle.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0A0A0A] group-hover:text-[#8C6A28] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Abuja Showroom Location & Editable Directory Hours */}
      <section className="bg-[#F4F3F0] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8C6A28]">
                  Visit the Dealership
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0A0A0A]">
                  Katampe Road, Abuja
                </h2>
                <p className="text-sm leading-relaxed text-neutral-700 max-w-lg">
                  Speak directly with the dealership desk or arrange an in-person vehicle
                  inspection at Ashmaz Autos Limited in Katampe.
                </p>
              </div>

              <div className="space-y-3 pt-2 text-sm text-[#0A0A0A]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#8C6A28] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p>{DEALERSHIP.address}</p>
                    <a
                      href={MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#8C6A28] hover:text-[#0A0A0A] mt-1 transition-colors"
                    >
                      <span>Open Katampe Road in Maps</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#8C6A28] shrink-0" aria-hidden="true" />
                  <a
                    href={`tel:${DEALERSHIP.phoneTel}`}
                    className="font-mono tabular-nums font-semibold hover:text-[#8C6A28] transition-colors"
                  >
                    {DEALERSHIP.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={whatsappGeneralUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold bg-[#0A0A0A] text-white hover:bg-[#1F1F1F] transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageSquare className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
                <a
                  href={`tel:${DEALERSHIP.phoneTel}`}
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold border border-neutral-300 bg-white text-[#0A0A0A] hover:border-[#0A0A0A] transition-colors whitespace-nowrap shrink-0"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call {DEALERSHIP.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <WorkingHoursControl
                hours={workingHours}
                onUpdate={onUpdateHours}
                onReset={onResetHours}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
