import { ArrowRight, MapPin, Phone, Info } from 'lucide-react';
import { DEALERSHIP, VEHICLE_CATEGORIES } from '../data/dealership';
import type { VehicleCategory } from '../data/inventory';
import type { AppRoute } from '../components/Header';

interface AboutPageProps {
  onNavigate: (route: AppRoute) => void;
  onSelectCategory: (category: VehicleCategory) => void;
}

export function AboutPage({ onNavigate, onSelectCategory }: AboutPageProps) {
  return (
    <div className="bg-[#FAFAFA] min-h-screen">
      {/* Editorial Header */}
      <section className="bg-[#080808] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF67]">
              <span className="w-7 h-px bg-[#C5A059]" aria-hidden="true" />
              <span>About the Dealership</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-white">
              {DEALERSHIP.name}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-white/80">
              {DEALERSHIP.description}
            </p>
          </div>
        </div>
      </section>

      {/* Dealership Overview & Katampe Presence */}
      <section className="py-16 sm:py-20 border-b border-neutral-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#8C6A28]">
                Verified Business Overview
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0A0A0A]">
                Accessible Vehicle Acquisition in Katampe, Abuja
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-neutral-700">
                Operating as an automobile dealership in Katampe, Abuja, Ashmaz Autos Limited
                focuses on making three core vehicle segments—brand-new, foreign-used, and
                Nigerian-used cars—accessible at competitive pricing.
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-neutral-700">
                Customers can visit the Katampe Road location near the Total Energy Filling Station
                or reach the dealership desk directly by phone and WhatsApp to confirm current stock
                availability, vehicle specifications, and inspection times.
              </p>
            </div>

            <div className="lg:col-span-5 bg-[#F4F3F0] border border-neutral-200 p-7 space-y-5">
              <h3 className="font-display text-2xl font-semibold text-[#0A0A0A]">
                Dealership Record
              </h3>
              <dl className="space-y-4 text-sm">
                <div className="pb-3 border-b border-neutral-300/70">
                  <dt className="text-xs uppercase tracking-wider text-neutral-500">
                    Business Name
                  </dt>
                  <dd className="mt-1 font-medium text-[#0A0A0A]">{DEALERSHIP.name}</dd>
                </div>
                <div className="pb-3 border-b border-neutral-300/70">
                  <dt className="text-xs uppercase tracking-wider text-neutral-500">Category</dt>
                  <dd className="mt-1 font-medium text-[#0A0A0A]">{DEALERSHIP.category}</dd>
                </div>
                <div className="pb-3 border-b border-neutral-300/70">
                  <dt className="text-xs uppercase tracking-wider text-neutral-500">Location</dt>
                  <dd className="mt-1 font-medium text-[#0A0A0A] flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#8C6A28] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{DEALERSHIP.address}</span>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-neutral-500">Telephone</dt>
                  <dd className="mt-1">
                    <a
                      href={`tel:${DEALERSHIP.phoneTel}`}
                      className="inline-flex items-center gap-2 font-mono tabular-nums font-medium text-[#0A0A0A] hover:text-[#8C6A28]"
                    >
                      <Phone className="w-4 h-4 text-[#8C6A28]" aria-hidden="true" />
                      <span>{DEALERSHIP.phoneDisplay}</span>
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Three Vehicle Categories Explained */}
      <section className="py-16 sm:py-20 border-b border-neutral-200 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#8C6A28]">
              Vehicle Categories
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0A0A0A]">
              Brand-New, Foreign-Used & Nigerian-Used
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {VEHICLE_CATEGORIES.map((category) => (
              <div
                key={category.id}
                className="bg-white border border-neutral-200 p-7 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <p className="text-xs font-mono text-[#8C6A28]">{category.index}</p>
                  <h3 className="font-display text-2xl font-semibold text-[#0A0A0A]">
                    {category.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-600">{category.summary}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectCategory(category.id)}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#0A0A0A] hover:text-[#8C6A28] transition-colors cursor-pointer self-start"
                >
                  <span>Browse {category.title}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transparent Concept Notice */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border border-neutral-200 bg-[#FAFAFA] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-3 max-w-2xl">
              <Info className="w-5 h-5 text-[#8C6A28] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-[#0A0A0A]">
                  Independent Redesign Concept Disclosure
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  {DEALERSHIP.conceptDisclosure}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-5 py-3 text-xs font-semibold bg-[#0A0A0A] text-white hover:bg-[#1F1F1F] transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              Go to Contact Page
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
