import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  MessageSquare,
  Phone,
  MapPin,
  Upload,
  CheckCircle2,
  AlertCircle,
  Share2,
  Check,
  Bookmark,
  Calendar,
} from 'lucide-react';
import { DEALERSHIP, buildWhatsAppUrl } from '../data/dealership';
import { getVehicleWhatsAppLink, type VehicleListing } from '../data/inventory';
import {
  AutomotivePlaceholderArt,
  type PlaceholderAngle,
} from '../components/AutomotivePlaceholderArt';
import { VehicleMediaFrame } from '../components/VehicleMediaFrame';

interface VehicleDetailPageProps {
  vehicle: VehicleListing;
  allVehicles: VehicleListing[];
  isShortlisted: boolean;
  onToggleShortlist: (id: string) => void;
  onSelectVehicle: (id: string) => void;
  onBackToInventory: () => void;
  onOpenSupplyModal: (vehicle: VehicleListing) => void;
}

const PLACEHOLDER_ANGLES: { id: PlaceholderAngle; label: string }[] = [
  { id: 'exterior', label: 'Exterior Profile' },
  { id: 'interior', label: 'Cabin View' },
  { id: 'rear', label: 'Rear Profile' },
];

const INSPECTION_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const INSPECTION_WINDOWS = ['Morning (9 AM – 12 PM)', 'Afternoon (12 PM – 4 PM)', 'Evening (4 PM – 7 PM)'];

export function VehicleDetailPage({
  vehicle,
  allVehicles,
  isShortlisted,
  onToggleShortlist,
  onSelectVehicle,
  onBackToInventory,
  onOpenSupplyModal,
}: VehicleDetailPageProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [activeAngle, setActiveAngle] = useState<PlaceholderAngle>('exterior');
  const [copiedLink, setCopiedLink] = useState(false);
  const [showBookingPanel, setShowBookingPanel] = useState(false);
  const [preferredDay, setPreferredDay] = useState('Saturday');
  const [preferredWindow, setPreferredWindow] = useState('Morning (9 AM – 12 PM)');

  const hasRealImages = vehicle.images.length > 0;
  const whatsappUrl = getVehicleWhatsAppLink(vehicle);

  const currentIndex = allVehicles.findIndex((item) => item.id === vehicle.id);
  const prevVehicle =
    currentIndex > 0 ? allVehicles[currentIndex - 1] : allVehicles[allVehicles.length - 1];
  const nextVehicle =
    currentIndex >= 0 && currentIndex < allVehicles.length - 1
      ? allVehicles[currentIndex + 1]
      : allVehicles[0];

  const relatedVehicles = allVehicles
    .filter((item) => item.id !== vehicle.id)
    .slice(0, 3);

  const inspectionWhatsAppUrl = buildWhatsAppUrl(
    `Hello Ashmaz Autos Limited, I would like to book an inspection at your Katampe Road showroom for ${
      vehicle.isPlaceholder
        ? `${vehicle.category} (${vehicle.bodyLabel} · ${vehicle.slotCode})`
        : `${vehicle.title} (${vehicle.category})`
    } on ${preferredDay}, ${preferredWindow}.`
  );

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      setCopiedLink(false);
    }
  };

  return (
    <div className="bg-[#FAFAFA] min-h-screen pb-24 md:pb-20">
      {/* Top Breadcrumb & Prev/Next Navigation Bar */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToInventory}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#0A0A0A] hover:text-[#8C6A28] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Vehicle Inventory</span>
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            {allVehicles.length > 1 && (
              <div className="hidden sm:flex items-center border border-neutral-200 bg-[#FAFAFA]">
                <button
                  type="button"
                  onClick={() => onSelectVehicle(prevVehicle.id)}
                  aria-label="Previous vehicle"
                  className="px-3 py-2 text-xs font-medium text-neutral-700 hover:text-[#0A0A0A] border-r border-neutral-200 inline-flex items-center gap-1 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectVehicle(nextVehicle.id)}
                  aria-label="Next vehicle"
                  className="px-3 py-2 text-xs font-medium text-neutral-700 hover:text-[#0A0A0A] inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Next</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => onToggleShortlist(vehicle.id)}
              aria-pressed={isShortlisted}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                isShortlisted
                  ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                  : 'bg-white text-[#0A0A0A] border-neutral-300 hover:border-[#0A0A0A]'
              }`}
            >
              <Bookmark
                className="w-3.5 h-3.5 text-[#C5A059]"
                fill={isShortlisted ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
              <span>{isShortlisted ? 'Shortlisted' : 'Shortlist'}</span>
            </button>

            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-neutral-300 bg-white text-[#0A0A0A] hover:border-[#0A0A0A] transition-colors cursor-pointer"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5 text-neutral-600" aria-hidden="true" />
                  <span>Share</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onOpenSupplyModal(vehicle)}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium border border-neutral-300 bg-white text-[#0A0A0A] hover:border-[#0A0A0A] transition-colors cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5 text-[#8C6A28]" aria-hidden="true" />
              <span>
                {vehicle.isPlaceholder ? 'Replace Photo & Specs' : 'Update Listing'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Main 2-Column Sticky PDP Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Image Gallery */}
          <div className="lg:col-span-7 space-y-4 lg:sticky lg:top-24">
            <div className="aspect-[4/3] w-full bg-[#111111] border border-neutral-200 overflow-hidden">
              {hasRealImages && (!vehicle.isPlaceholder || activeAngle === 'exterior') ? (
                <VehicleMediaFrame
                  src={vehicle.images[activeImageIndex] ?? vehicle.images[0]}
                  alt={`${vehicle.title} — photo ${activeImageIndex + 1}`}
                  bodyType={vehicle.bodyType}
                  category={vehicle.category}
                  slotCode={vehicle.slotCode}
                  angle={activeAngle}
                />
              ) : (
                <AutomotivePlaceholderArt
                  bodyType={vehicle.bodyType}
                  category={vehicle.category}
                  slotCode={vehicle.slotCode}
                  angle={activeAngle}
                />
              )}
            </div>

            {/* Gallery Thumbnails */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              {!vehicle.isPlaceholder && hasRealImages
                ? vehicle.images.map((src, idx) => (
                    <button
                      key={`${src.slice(0, 20)}-${idx}`}
                      type="button"
                      onClick={() => setActiveImageIndex(idx)}
                      className={`aspect-[4/3] border overflow-hidden cursor-pointer transition-opacity ${
                        activeImageIndex === idx
                          ? 'border-[#C5A059] opacity-100'
                          : 'border-neutral-200 opacity-65 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={src}
                        alt={`${vehicle.title} thumbnail ${idx + 1}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))
                : PLACEHOLDER_ANGLES.map((angle) => {
                    const active = activeAngle === angle.id;
                    return (
                      <button
                        key={angle.id}
                        type="button"
                        onClick={() => {
                          setActiveAngle(angle.id);
                          setActiveImageIndex(0);
                        }}
                        className={`p-3.5 border text-left transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                            : 'bg-white text-neutral-700 border-neutral-200 hover:border-neutral-400'
                        }`}
                      >
                        <p className="text-[11px] font-mono text-[#C5A059]">{vehicle.slotCode}</p>
                        <p className="text-xs font-medium mt-0.5">{angle.label}</p>
                        <p
                          className={`text-[11px] mt-0.5 ${
                            active ? 'text-white/60' : 'text-neutral-500'
                          }`}
                        >
                          {angle.id === 'exterior' && hasRealImages ? 'Illustrative Photo' : 'Placeholder'}
                        </p>
                      </button>
                    );
                  })}
            </div>
          </div>

          {/* Right Column: Contiguous Enquiry & Specification Module */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white border border-neutral-200 p-6 sm:p-8 space-y-6">
              <div className="flex items-center gap-2 text-xs">
                {vehicle.isPlaceholder ? (
                  <>
                    <AlertCircle className="w-4 h-4 text-[#C5A059] shrink-0" aria-hidden="true" />
                    <span className="text-neutral-700 font-medium">
                      Illustrative Placeholder · Awaiting Verified Ashmaz Stock
                    </span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                    <span className="text-neutral-800 font-medium">
                      Verified Listing Supplied
                    </span>
                  </>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-neutral-500">
                  <span className="font-semibold text-[#8C6A28]">{vehicle.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{vehicle.bodyLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">{vehicle.slotCode}</span>
                </div>

                <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0A0A0A]">
                  {vehicle.title}
                </h1>

                <p className="text-xl sm:text-2xl font-semibold tabular-nums text-[#0A0A0A] pt-1">
                  {vehicle.priceLabel}
                </p>
              </div>

              <p className="text-sm text-neutral-600 leading-relaxed">{vehicle.summary}</p>

              {/* Primary Enquiry Actions */}
              <div className="space-y-3 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 text-sm font-semibold bg-[#0A0A0A] text-white hover:bg-[#1F1F1F] transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
                  <span>Enquire via WhatsApp</span>
                </a>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={`tel:${DEALERSHIP.phoneTel}`}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold border border-neutral-300 bg-white text-[#0A0A0A] hover:border-[#0A0A0A] transition-colors font-mono tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#8C6A28]" aria-hidden="true" />
                    <span>{DEALERSHIP.phoneDisplay}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setShowBookingPanel((prev) => !prev)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold border border-neutral-300 bg-white text-[#0A0A0A] hover:border-[#0A0A0A] transition-colors cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#8C6A28]" aria-hidden="true" />
                    <span>Book Inspection</span>
                  </button>
                </div>
              </div>

              {/* Inline Inspection Booking Scheduler */}
              {showBookingPanel && (
                <div className="p-4 bg-[#FAFAFA] border border-neutral-200 space-y-3.5">
                  <p className="text-xs font-semibold text-[#0A0A0A]">
                    Request Katampe Showroom Viewing
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="inspect-day" className="block text-[11px] text-neutral-600 mb-1">
                        Preferred Day
                      </label>
                      <select
                        id="inspect-day"
                        value={preferredDay}
                        onChange={(e) => setPreferredDay(e.target.value)}
                        className="w-full px-2.5 py-2 text-xs bg-white border border-neutral-300 text-[#0A0A0A]"
                      >
                        {INSPECTION_DAYS.map((d) => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="inspect-time" className="block text-[11px] text-neutral-600 mb-1">
                        Preferred Window
                      </label>
                      <select
                        id="inspect-time"
                        value={preferredWindow}
                        onChange={(e) => setPreferredWindow(e.target.value)}
                        className="w-full px-2.5 py-2 text-xs bg-white border border-neutral-300 text-[#0A0A0A]"
                      >
                        {INSPECTION_WINDOWS.map((w) => (
                          <option key={w} value={w}>
                            {w}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <a
                    href={inspectionWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#C5A059] text-[#080808] hover:bg-[#D4AF67] transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Confirm Viewing via WhatsApp</span>
                  </a>
                </div>
              )}

              <div className="pt-4 border-t border-neutral-100 flex items-start gap-2.5 text-xs text-neutral-600">
                <MapPin className="w-4 h-4 text-[#8C6A28] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{DEALERSHIP.address}</span>
              </div>
            </div>

            {/* Specification Ledger */}
            <div className="bg-white border border-neutral-200 p-6 sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-[#0A0A0A] pb-4 border-b border-neutral-200">
                Vehicle Specifications
              </h2>

              <dl className="divide-y divide-neutral-100">
                {vehicle.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="py-3.5 flex items-baseline justify-between gap-4 text-sm"
                  >
                    <dt className="text-neutral-500">{spec.label}</dt>
                    <dd
                      className={`text-right font-medium tabular-nums ${
                        spec.value === 'Pending Verification'
                          ? 'text-neutral-400 italic'
                          : 'text-[#0A0A0A]'
                      }`}
                    >
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Related Showroom Slots */}
        {relatedVehicles.length > 0 && (
          <section className="pt-12 border-t border-neutral-200 space-y-8">
            <div className="flex items-end justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8C6A28]">
                  Continue Exploring
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0A0A0A]">
                  More Showroom Slots
                </h2>
              </div>
              <button
                type="button"
                onClick={onBackToInventory}
                className="text-xs font-semibold text-[#0A0A0A] hover:text-[#8C6A28] transition-colors cursor-pointer"
              >
                All Inventory
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedVehicles.map((rel) => (
                <article
                  key={rel.id}
                  className="group bg-white border border-neutral-200 hover:border-[#C5A059]/70 flex flex-col transition-all duration-200 hover:-translate-y-0.5"
                >
                  <button
                    type="button"
                    onClick={() => onSelectVehicle(rel.id)}
                    className="aspect-[4/3] w-full overflow-hidden bg-[#111111] cursor-pointer"
                  >
                    <VehicleMediaFrame
                      src={rel.images[0]}
                      alt={rel.title}
                      bodyType={rel.bodyType}
                      category={rel.category}
                      slotCode={rel.slotCode}
                      compact
                      hoverZoom
                    />
                  </button>
                  <div className="p-5 space-y-2">
                    <div className="flex items-center justify-between text-xs text-neutral-500">
                      <span className="font-semibold text-[#8C6A28]">{rel.category}</span>
                      <span className="font-mono text-[11px]">{rel.slotCode}</span>
                    </div>
                    <h3 className="text-sm font-semibold text-[#0A0A0A]">
                      <button
                        type="button"
                        onClick={() => onSelectVehicle(rel.id)}
                        className="text-left hover:text-[#8C6A28] transition-colors cursor-pointer"
                      >
                        {rel.title}
                      </button>
                    </h3>
                    <p className="text-xs font-semibold tabular-nums text-neutral-700">
                      {rel.priceLabel}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Compact Sticky Mobile Bottom Bar (<= 15% mobile height) */}
      <div className="md:hidden fixed inset-x-0 bottom-0 z-30 bg-[#0A0A0A] border-t border-white/15 px-4 py-2.5">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={`tel:${DEALERSHIP.phoneTel}`}
            className="inline-flex items-center justify-center gap-2 py-2.5 text-xs font-semibold border border-white/25 text-white"
          >
            <Phone className="w-3.5 h-3.5 text-[#C5A059]" aria-hidden="true" />
            <span>Call Desk</span>
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 py-2.5 text-xs font-semibold bg-[#C5A059] text-[#0A0A0A]"
          >
            <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
