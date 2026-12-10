export interface WorkingHoursState {
  schedule: string;
  sundayNote: string;
  isConfirmed: boolean;
  lastUpdatedNote: string;
}

export const DEALERSHIP = {
  name: 'Ashmaz Autos Limited',
  shortName: 'Ashmaz Autos',
  category: 'Automobile Dealership',
  address: 'After Total Energy Filling Station, Katampe Road, Katampe, Abuja, Nigeria.',
  shortAddress: 'Katampe Road, Katampe, Abuja',
  phoneDisplay: '0803 587 4985',
  phoneTel: '+2348035874985',
  whatsappNumber: '2348035874985',
  description:
    'Ashmaz Autos Limited is an automobile hub offering sales of brand-new, Nigerian-used and foreign-used cars at affordable prices.',
  defaultWorkingHours: {
    schedule: 'Monday to Saturday, 24 hours',
    sundayNote: 'Sunday availability subject to confirmation',
    isConfirmed: false,
    lastUpdatedNote: 'Directory-listed schedule — editable for dealership confirmation',
  } satisfies WorkingHoursState,
  conceptDisclosure:
    'Independent website redesign concept created by AutoLeadWebs. This site is a design and functional prototype and is not presented as an officially commissioned or approved Ashmaz Autos Limited website.',
  heroPavilionImage: '/src/assets/images/hero_flagship_suv_showroom_1796910359643.jpg',
} as const;

export const VEHICLE_CATEGORIES = [
  {
    id: 'Brand-New' as const,
    index: '01',
    title: 'Brand-New Vehicles',
    summary:
      'Factory-fresh automobiles offered through Ashmaz Autos Limited for buyers seeking zero-mileage delivery in Abuja.',
    highlight: 'Zero-mileage dealership stock category',
  },
  {
    id: 'Foreign-Used' as const,
    index: '02',
    title: 'Foreign-Used Vehicles',
    summary:
      'Imported pre-owned vehicles sourced for Nigerian road conditions and inspected ahead of showroom presentation.',
    highlight: 'Imported pre-owned dealership category',
  },
  {
    id: 'Nigerian-Used' as const,
    index: '03',
    title: 'Nigerian-Used Vehicles',
    summary:
      'Locally registered, previously owned cars curated to offer accessible pricing across trusted models.',
    highlight: 'Locally owned value dealership category',
  },
];

const HOURS_STORAGE_KEY = 'ashmaz_working_hours_v1';

export function loadWorkingHours(): WorkingHoursState {
  if (typeof window === 'undefined') {
    return DEALERSHIP.defaultWorkingHours;
  }
  try {
    const raw = window.localStorage.getItem(HOURS_STORAGE_KEY);
    if (!raw) return DEALERSHIP.defaultWorkingHours;
    const parsed = JSON.parse(raw) as Partial<WorkingHoursState>;
    if (!parsed.schedule) return DEALERSHIP.defaultWorkingHours;
    return {
      schedule: parsed.schedule,
      sundayNote: parsed.sundayNote ?? DEALERSHIP.defaultWorkingHours.sundayNote,
      isConfirmed: Boolean(parsed.isConfirmed),
      lastUpdatedNote:
        parsed.lastUpdatedNote ?? DEALERSHIP.defaultWorkingHours.lastUpdatedNote,
    };
  } catch {
    return DEALERSHIP.defaultWorkingHours;
  }
}

export function saveWorkingHours(next: WorkingHoursState): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(HOURS_STORAGE_KEY, JSON.stringify(next));
}

export function resetWorkingHours(): WorkingHoursState {
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(HOURS_STORAGE_KEY);
  }
  return DEALERSHIP.defaultWorkingHours;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${DEALERSHIP.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
