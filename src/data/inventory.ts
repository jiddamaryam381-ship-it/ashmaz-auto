import { buildWhatsAppUrl } from './dealership';

export type VehicleCategory = 'Brand-New' | 'Foreign-Used' | 'Nigerian-Used';
export type BodyArchetype = 'suv' | 'sedan' | 'crossover' | 'pickup';

export interface VehicleSpec {
  label: string;
  value: string;
}

export interface VehicleListing {
  id: string;
  slotCode: string;
  isPlaceholder: boolean;
  title: string;
  brand: string;
  model: string;
  year: string;
  category: VehicleCategory;
  bodyType: BodyArchetype;
  bodyLabel: string;
  priceNaira: number | null;
  priceLabel: string;
  /**
   * To replace placeholder graphics with authentic Ashmaz Autos photographs:
   * Add verified image paths (e.g. '/images/vehicles/your-car-front.jpg')
   * or data URLs into this array and set `isPlaceholder: false`.
   */
  images: string[];
  summary: string;
  specs: VehicleSpec[];
}

/**
 * TEMPORARY INVENTORY PLACEHOLDER SLOTS
 * ---------------------------------------------------------------------------
 * No fabricated Ashmaz Autos stock, fake Naira prices, or fictional vehicles
 * are invented here. Replace any slot below with verified photographs,
 * brand/model details, and confirmed prices when supplied by Ashmaz Autos.
 */
export const INITIAL_INVENTORY: VehicleListing[] = [
  {
    id: 'slot-01-brand-new-suv',
    slotCode: 'SLOT-01',
    isPlaceholder: true,
    title: 'Temporary Slot 01 — Brand-New SUV',
    brand: 'Pending Verification',
    model: 'Awaiting Verified Brand-New SUV Listing',
    year: 'Pending',
    category: 'Brand-New',
    bodyType: 'suv',
    bodyLabel: 'Full-Size / Executive SUV',
    priceNaira: null,
    priceLabel: 'Confirmed on Enquiry',
    images: ['/src/assets/images/hero_flagship_suv_showroom_1796910359643.jpg'],
    summary:
      'Temporary showcase placeholder reserved for a verified Brand-New SUV photograph and specification sheet from Ashmaz Autos Limited.',
    specs: [
      { label: 'Availability Category', value: 'Brand-New' },
      { label: 'Body Style Slot', value: 'Executive SUV' },
      { label: 'Brand & Model', value: 'Pending Verification' },
      { label: 'Model Year', value: 'Pending Verification' },
      { label: 'Transmission', value: 'Pending Verification' },
      { label: 'Fuel / Powertrain', value: 'Pending Verification' },
      { label: 'Mileage', value: 'Pending Verification' },
      { label: 'Showroom Location', value: 'Katampe Road, Katampe, Abuja' },
    ],
  },
  {
    id: 'slot-02-foreign-used-sedan',
    slotCode: 'SLOT-02',
    isPlaceholder: true,
    title: 'Temporary Slot 02 — Foreign-Used Sedan',
    brand: 'Pending Verification',
    model: 'Awaiting Verified Foreign-Used Sedan Listing',
    year: 'Pending',
    category: 'Foreign-Used',
    bodyType: 'sedan',
    bodyLabel: 'Executive Sedan',
    priceNaira: null,
    priceLabel: 'Confirmed on Enquiry',
    images: ['/src/assets/images/slot_foreign_used_sedan_1796910360029.jpg'],
    summary:
      'Temporary showcase placeholder reserved for a verified Foreign-Used executive sedan photograph and inspection record from Ashmaz Autos Limited.',
    specs: [
      { label: 'Availability Category', value: 'Foreign-Used' },
      { label: 'Body Style Slot', value: 'Executive Sedan' },
      { label: 'Brand & Model', value: 'Pending Verification' },
      { label: 'Model Year', value: 'Pending Verification' },
      { label: 'Transmission', value: 'Pending Verification' },
      { label: 'Fuel / Powertrain', value: 'Pending Verification' },
      { label: 'Customs / Duty Status', value: 'Pending Verification' },
      { label: 'Showroom Location', value: 'Katampe Road, Katampe, Abuja' },
    ],
  },
  {
    id: 'slot-03-nigerian-used-crossover',
    slotCode: 'SLOT-03',
    isPlaceholder: true,
    title: 'Temporary Slot 03 — Nigerian-Used Crossover',
    brand: 'Pending Verification',
    model: 'Awaiting Verified Nigerian-Used Crossover Listing',
    year: 'Pending',
    category: 'Nigerian-Used',
    bodyType: 'crossover',
    bodyLabel: 'Midsize Crossover',
    priceNaira: null,
    priceLabel: 'Confirmed on Enquiry',
    images: ['/src/assets/images/slot_nigerian_used_crossover_1796910359908.jpg'],
    summary:
      'Temporary showcase placeholder reserved for a verified Nigerian-Used crossover photograph and documentation status from Ashmaz Autos Limited.',
    specs: [
      { label: 'Availability Category', value: 'Nigerian-Used' },
      { label: 'Body Style Slot', value: 'Midsize Crossover' },
      { label: 'Brand & Model', value: 'Pending Verification' },
      { label: 'Model Year', value: 'Pending Verification' },
      { label: 'Transmission', value: 'Pending Verification' },
      { label: 'Fuel / Powertrain', value: 'Pending Verification' },
      { label: 'Registration Status', value: 'Pending Verification' },
      { label: 'Showroom Location', value: 'Katampe Road, Katampe, Abuja' },
    ],
  },
  {
    id: 'slot-04-brand-new-sedan',
    slotCode: 'SLOT-04',
    isPlaceholder: true,
    title: 'Temporary Slot 04 — Brand-New Sedan',
    brand: 'Pending Verification',
    model: 'Awaiting Verified Brand-New Sedan Listing',
    year: 'Pending',
    category: 'Brand-New',
    bodyType: 'sedan',
    bodyLabel: 'Luxury Sedan',
    priceNaira: null,
    priceLabel: 'Confirmed on Enquiry',
    images: ['/src/assets/images/slot_brand_new_luxury_sedan_1796910361028.jpg'],
    summary:
      'Temporary showcase placeholder reserved for a verified Brand-New luxury or executive sedan photograph from Ashmaz Autos Limited.',
    specs: [
      { label: 'Availability Category', value: 'Brand-New' },
      { label: 'Body Style Slot', value: 'Luxury Sedan' },
      { label: 'Brand & Model', value: 'Pending Verification' },
      { label: 'Model Year', value: 'Pending Verification' },
      { label: 'Transmission', value: 'Pending Verification' },
      { label: 'Fuel / Powertrain', value: 'Pending Verification' },
      { label: 'Mileage', value: 'Pending Verification' },
      { label: 'Showroom Location', value: 'Katampe Road, Katampe, Abuja' },
    ],
  },
  {
    id: 'slot-05-foreign-used-pickup',
    slotCode: 'SLOT-05',
    isPlaceholder: true,
    title: 'Temporary Slot 05 — Foreign-Used Utility',
    brand: 'Pending Verification',
    model: 'Awaiting Verified Foreign-Used Pickup / SUV Listing',
    year: 'Pending',
    category: 'Foreign-Used',
    bodyType: 'pickup',
    bodyLabel: 'Pickup / Utility Truck',
    priceNaira: null,
    priceLabel: 'Confirmed on Enquiry',
    images: ['/src/assets/images/slot_foreign_used_pickup_1796910361334.jpg'],
    summary:
      'Temporary showcase placeholder reserved for a verified Foreign-Used pickup or utility vehicle photograph from Ashmaz Autos Limited.',
    specs: [
      { label: 'Availability Category', value: 'Foreign-Used' },
      { label: 'Body Style Slot', value: 'Pickup / Utility' },
      { label: 'Brand & Model', value: 'Pending Verification' },
      { label: 'Model Year', value: 'Pending Verification' },
      { label: 'Drivetrain', value: 'Pending Verification' },
      { label: 'Fuel / Powertrain', value: 'Pending Verification' },
      { label: 'Customs / Duty Status', value: 'Pending Verification' },
      { label: 'Showroom Location', value: 'Katampe Road, Katampe, Abuja' },
    ],
  },
  {
    id: 'slot-06-nigerian-used-sedan',
    slotCode: 'SLOT-06',
    isPlaceholder: true,
    title: 'Temporary Slot 06 — Nigerian-Used Sedan',
    brand: 'Pending Verification',
    model: 'Awaiting Verified Nigerian-Used Sedan Listing',
    year: 'Pending',
    category: 'Nigerian-Used',
    bodyType: 'sedan',
    bodyLabel: 'Compact / Midsize Sedan',
    priceNaira: null,
    priceLabel: 'Confirmed on Enquiry',
    images: ['/src/assets/images/slot_nigerian_used_compact_sedan_1796910362355.jpg'],
    summary:
      'Temporary showcase placeholder reserved for a verified Nigerian-Used sedan photograph and vehicle condition summary from Ashmaz Autos Limited.',
    specs: [
      { label: 'Availability Category', value: 'Nigerian-Used' },
      { label: 'Body Style Slot', value: 'Compact / Midsize Sedan' },
      { label: 'Brand & Model', value: 'Pending Verification' },
      { label: 'Model Year', value: 'Pending Verification' },
      { label: 'Transmission', value: 'Pending Verification' },
      { label: 'Fuel / Powertrain', value: 'Pending Verification' },
      { label: 'Registration Status', value: 'Pending Verification' },
      { label: 'Showroom Location', value: 'Katampe Road, Katampe, Abuja' },
    ],
  },
];

const INVENTORY_STORAGE_KEY = 'ashmaz_inventory_v2';

export function loadInventory(): VehicleListing[] {
  if (typeof window === 'undefined') {
    return INITIAL_INVENTORY;
  }
  try {
    const raw = window.localStorage.getItem(INVENTORY_STORAGE_KEY);
    if (!raw) return INITIAL_INVENTORY;
    const parsed = JSON.parse(raw) as VehicleListing[];
    if (!Array.isArray(parsed) || parsed.length === 0) return INITIAL_INVENTORY;
    return parsed;
  } catch {
    return INITIAL_INVENTORY;
  }
}

export function saveInventory(items: VehicleListing[]): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(INVENTORY_STORAGE_KEY, JSON.stringify(items));
}

export function resetInventoryToPlaceholders(): VehicleListing[] {
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(INVENTORY_STORAGE_KEY);
  }
  return INITIAL_INVENTORY;
}

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}

export function getVehicleWhatsAppLink(vehicle: VehicleListing): string {
  const description = vehicle.isPlaceholder
    ? `available ${vehicle.category} vehicles (${vehicle.bodyLabel}) at Ashmaz Autos Limited, Katampe`
    : `${vehicle.year !== 'Pending' ? `${vehicle.year} ` : ''}${vehicle.brand} ${vehicle.model} (${vehicle.category}) — ${vehicle.priceLabel}`;
  const message = `Hello Ashmaz Autos Limited, I would like to enquire about ${description}.`;
  return buildWhatsAppUrl(message);
}

const SHORTLIST_STORAGE_KEY = 'ashmaz_shortlist_v1';

export function loadShortlist(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(SHORTLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

export function saveShortlist(ids: string[]): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(SHORTLIST_STORAGE_KEY, JSON.stringify(ids));
}

export function getShortlistWhatsAppLink(vehicles: VehicleListing[]): string {
  const summaryLines = vehicles.map((v, idx) =>
    v.isPlaceholder
      ? `${idx + 1}. ${v.category} (${v.bodyLabel} · ${v.slotCode})`
      : `${idx + 1}. ${v.year !== 'Pending' ? `${v.year} ` : ''}${v.brand} ${v.model} (${v.category} · ${v.priceLabel})`
  );
  const message = `Hello Ashmaz Autos Limited, I would like to enquire about these shortlisted options:\n${summaryLines.join('\n')}`;
  return buildWhatsAppUrl(message);
}

