import { useState, type ChangeEvent, type FormEvent } from 'react';
import { X, Upload, Check } from 'lucide-react';
import {
  formatNaira,
  type BodyArchetype,
  type VehicleCategory,
  type VehicleListing,
} from '../data/inventory';

interface SupplyInventoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetVehicle: VehicleListing | null;
  onSaveVehicle: (vehicle: VehicleListing) => void;
}

const CATEGORIES: VehicleCategory[] = ['Brand-New', 'Foreign-Used', 'Nigerian-Used'];
const BODY_TYPES: { value: BodyArchetype; label: string }[] = [
  { value: 'suv', label: 'SUV' },
  { value: 'sedan', label: 'Sedan' },
  { value: 'crossover', label: 'Crossover' },
  { value: 'pickup', label: 'Pickup / Utility' },
];

export function SupplyInventoryModal({
  isOpen,
  onClose,
  targetVehicle,
  onSaveVehicle,
}: SupplyInventoryModalProps) {
  const [brand, setBrand] = useState(
    targetVehicle && !targetVehicle.isPlaceholder ? targetVehicle.brand : ''
  );
  const [model, setModel] = useState(
    targetVehicle && !targetVehicle.isPlaceholder ? targetVehicle.model : ''
  );
  const [year, setYear] = useState(
    targetVehicle && !targetVehicle.isPlaceholder && targetVehicle.year !== 'Pending'
      ? targetVehicle.year
      : ''
  );
  const [category, setCategory] = useState<VehicleCategory>(
    targetVehicle?.category ?? 'Foreign-Used'
  );
  const [bodyType, setBodyType] = useState<BodyArchetype>(targetVehicle?.bodyType ?? 'suv');
  const [priceInput, setPriceInput] = useState(
    targetVehicle?.priceNaira ? String(targetVehicle.priceNaira) : ''
  );
  const [transmission, setTransmission] = useState('Automatic');
  const [fuelType, setFuelType] = useState('Petrol');
  const [mileage, setMileage] = useState('');
  const [imageUrls, setImageUrls] = useState<string[]>(targetVehicle?.images ?? []);
  const [urlInput, setUrlInput] = useState('');
  const [summary, setSummary] = useState(
    targetVehicle && !targetVehicle.isPlaceholder ? targetVehicle.summary : ''
  );
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    Array.from(files)
      .slice(0, 4)
      .forEach((file) => {
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === 'string') {
            setImageUrls((prev) => [...prev, reader.result as string].slice(0, 6));
          }
        };
        reader.readAsDataURL(file);
      });
  };

  const handleAddImageUrl = () => {
    const trimmed = urlInput.trim();
    if (!trimmed) return;
    setImageUrls((prev) => [...prev, trimmed].slice(0, 6));
    setUrlInput('');
  };

  const handleRemoveImage = (index: number) => {
    setImageUrls((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!brand.trim() || !model.trim()) {
      setError('Please enter both the verified vehicle brand and model.');
      return;
    }

    const numericPrice = priceInput.trim() ? Number(priceInput.replace(/[^0-9]/g, '')) : null;
    const validPrice = numericPrice && numericPrice > 0 ? numericPrice : null;
    const bodyLabel = BODY_TYPES.find((b) => b.value === bodyType)?.label ?? 'Automobile';
    const cleanYear = year.trim() || 'Verified';

    const nextVehicle: VehicleListing = {
      id:
        targetVehicle?.id ??
        `verified-${brand.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`,
      slotCode: targetVehicle?.slotCode ?? 'VERIFIED',
      isPlaceholder: false,
      title: `${cleanYear !== 'Verified' ? `${cleanYear} ` : ''}${brand.trim()} ${model.trim()}`,
      brand: brand.trim(),
      model: model.trim(),
      year: cleanYear,
      category,
      bodyType,
      bodyLabel,
      priceNaira: validPrice,
      priceLabel: validPrice ? formatNaira(validPrice) : 'Price Confirmed on Enquiry',
      images: imageUrls,
      summary:
        summary.trim() ||
        `Verified ${category} ${brand.trim()} ${model.trim()} available for inspection at Ashmaz Autos Limited, Katampe, Abuja.`,
      specs: [
        { label: 'Category', value: category },
        { label: 'Brand', value: brand.trim() },
        { label: 'Model', value: model.trim() },
        { label: 'Model Year', value: cleanYear },
        { label: 'Body Style', value: bodyLabel },
        { label: 'Transmission', value: transmission.trim() || 'Not specified' },
        { label: 'Fuel / Powertrain', value: fuelType.trim() || 'Not specified' },
        {
          label: 'Mileage',
          value: mileage.trim() || (category === 'Brand-New' ? 'Delivery Mileage' : 'On Inspection'),
        },
        { label: 'Showroom Location', value: 'Katampe Road, Katampe, Abuja' },
      ],
    };

    onSaveVehicle(nextVehicle);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="supply-modal-title"
    >
      <div className="relative w-full max-w-2xl bg-white text-[#0A0A0A] border border-neutral-200 p-6 sm:p-8 my-8">
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-neutral-200">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-[#8C6A28]">
              {targetVehicle ? `Replace ${targetVehicle.slotCode}` : 'Add Verified Listing'}
            </p>
            <h2 id="supply-modal-title" className="font-display text-2xl sm:text-3xl font-semibold mt-1">
              Supply Verified Ashmaz Vehicle
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-10 h-10 flex items-center justify-center text-neutral-500 hover:text-[#0A0A0A] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          {error && (
            <div className="p-3 border border-red-300 bg-red-50 text-xs text-red-800">{error}</div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="v-brand" className="block text-xs font-medium text-neutral-700 mb-1.5">
                Verified Brand *
              </label>
              <input
                id="v-brand"
                type="text"
                required
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                placeholder="e.g. Toyota"
                className="w-full px-3 py-2.5 text-sm border border-neutral-300 focus:outline-none focus:border-[#0A0A0A]"
              />
            </div>

            <div>
              <label htmlFor="v-model" className="block text-xs font-medium text-neutral-700 mb-1.5">
                Verified Model *
              </label>
              <input
                id="v-model"
                type="text"
                required
                value={model}
                onChange={(e) => setModel(e.target.value)}
                placeholder="e.g. Land Cruiser Prado"
                className="w-full px-3 py-2.5 text-sm border border-neutral-300 focus:outline-none focus:border-[#0A0A0A]"
              />
            </div>

            <div>
              <label htmlFor="v-year" className="block text-xs font-medium text-neutral-700 mb-1.5">
                Model Year
              </label>
              <input
                id="v-year"
                type="text"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                placeholder="e.g. 2022"
                className="w-full px-3 py-2.5 text-sm border border-neutral-300 focus:outline-none focus:border-[#0A0A0A]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="v-category" className="block text-xs font-medium text-neutral-700 mb-1.5">
                Category
              </label>
              <select
                id="v-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as VehicleCategory)}
                className="w-full px-3 py-2.5 text-sm border border-neutral-300 bg-white focus:outline-none focus:border-[#0A0A0A]"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="v-body" className="block text-xs font-medium text-neutral-700 mb-1.5">
                Body Style
              </label>
              <select
                id="v-body"
                value={bodyType}
                onChange={(e) => setBodyType(e.target.value as BodyArchetype)}
                className="w-full px-3 py-2.5 text-sm border border-neutral-300 bg-white focus:outline-none focus:border-[#0A0A0A]"
              >
                {BODY_TYPES.map((b) => (
                  <option key={b.value} value={b.value}>
                    {b.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="v-price" className="block text-xs font-medium text-neutral-700 mb-1.5">
                Price (NGN, optional)
              </label>
              <input
                id="v-price"
                type="text"
                inputMode="numeric"
                value={priceInput}
                onChange={(e) => setPriceInput(e.target.value)}
                placeholder="e.g. 28500000"
                className="w-full px-3 py-2.5 text-sm border border-neutral-300 font-mono focus:outline-none focus:border-[#0A0A0A]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="v-trans" className="block text-xs font-medium text-neutral-700 mb-1.5">
                Transmission
              </label>
              <input
                id="v-trans"
                type="text"
                value={transmission}
                onChange={(e) => setTransmission(e.target.value)}
                className="w-full px-3 py-2.5 text-sm border border-neutral-300 focus:outline-none focus:border-[#0A0A0A]"
              />
            </div>

            <div>
              <label htmlFor="v-fuel" className="block text-xs font-medium text-neutral-700 mb-1.5">
                Fuel Type
              </label>
              <input
                id="v-fuel"
                type="text"
                value={fuelType}
                onChange={(e) => setFuelType(e.target.value)}
                className="w-full px-3 py-2.5 text-sm border border-neutral-300 focus:outline-none focus:border-[#0A0A0A]"
              />
            </div>

            <div>
              <label htmlFor="v-mileage" className="block text-xs font-medium text-neutral-700 mb-1.5">
                Mileage
              </label>
              <input
                id="v-mileage"
                type="text"
                value={mileage}
                onChange={(e) => setMileage(e.target.value)}
                placeholder="e.g. 42,000 km"
                className="w-full px-3 py-2.5 text-sm border border-neutral-300 focus:outline-none focus:border-[#0A0A0A]"
              />
            </div>
          </div>

          {/* Authentic Photographs Upload or Verified URL */}
          <div className="space-y-2.5 pt-2 border-t border-neutral-200">
            <p className="text-xs font-medium text-neutral-800">
              Authentic Vehicle Photographs (Up to 6 images)
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <label className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium border border-neutral-300 bg-[#FAFAFA] hover:border-[#0A0A0A] cursor-pointer shrink-0">
                <Upload className="w-4 h-4" aria-hidden="true" />
                <span>Upload Local Photos</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>

              <div className="flex-1 flex gap-2">
                <input
                  type="url"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="Or paste verified image URL..."
                  className="flex-1 px-3 py-2 text-sm border border-neutral-300 focus:outline-none focus:border-[#0A0A0A]"
                />
                <button
                  type="button"
                  onClick={handleAddImageUrl}
                  className="px-3.5 py-2 text-xs font-medium border border-neutral-300 hover:border-[#0A0A0A] cursor-pointer"
                >
                  Add URL
                </button>
              </div>
            </div>

            {imageUrls.length > 0 && (
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 pt-2">
                {imageUrls.map((src, idx) => (
                  <div key={`${src.slice(0, 24)}-${idx}`} className="relative aspect-[4/3] border border-neutral-200 bg-neutral-100">
                    <img
                      src={src}
                      alt={`Uploaded vehicle preview ${idx + 1}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(idx)}
                      aria-label={`Remove photo ${idx + 1}`}
                      className="absolute top-1 right-1 w-5 h-5 bg-black/80 text-white text-[10px] flex items-center justify-center cursor-pointer"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <label htmlFor="v-summary" className="block text-xs font-medium text-neutral-700 mb-1.5">
              Verified Dealership Notes
            </label>
            <textarea
              id="v-summary"
              rows={2}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Verified trim, duty status, or condition notes..."
              className="w-full px-3 py-2.5 text-sm border border-neutral-300 focus:outline-none focus:border-[#0A0A0A]"
            />
          </div>

          <div className="pt-3 border-t border-neutral-200 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-xs font-medium border border-neutral-300 text-neutral-700 hover:text-[#0A0A0A] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#0A0A0A] text-white hover:bg-[#1E1E1E] cursor-pointer"
            >
              <Check className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
              <span>Save Verified Listing</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
