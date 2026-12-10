import { useMemo, useState } from 'react';
import {
  Search,
  Plus,
  RotateCcw,
  MessageSquare,
  ArrowRight,
  Info,
  Bookmark,
} from 'lucide-react';
import {
  getShortlistWhatsAppLink,
  getVehicleWhatsAppLink,
  type BodyArchetype,
  type VehicleCategory,
  type VehicleListing,
} from '../data/inventory';
import { VehicleMediaFrame } from '../components/VehicleMediaFrame';

type CategoryFilter = 'All' | VehicleCategory;
type BodyFilter = 'all' | BodyArchetype;
type PriceFilter = 'all' | 'enquiry' | 'under-15m' | '15m-35m' | '35m-70m' | 'above-70m';
type SortOption = 'default' | 'price-asc' | 'price-desc' | 'category';

interface InventoryPageProps {
  inventory: VehicleListing[];
  selectedCategory: CategoryFilter;
  shortlistIds: string[];
  onToggleShortlist: (id: string) => void;
  onCategoryChange: (category: CategoryFilter) => void;
  onSelectVehicle: (id: string) => void;
  onOpenSupplyModal: (targetVehicle: VehicleListing | null) => void;
  onResetInventory: () => void;
}

const CATEGORY_TABS: CategoryFilter[] = ['All', 'Brand-New', 'Foreign-Used', 'Nigerian-Used'];

export function InventoryPage({
  inventory,
  selectedCategory,
  shortlistIds,
  onToggleShortlist,
  onCategoryChange,
  onSelectVehicle,
  onOpenSupplyModal,
  onResetInventory,
}: InventoryPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [bodyFilter, setBodyFilter] = useState<BodyFilter>('all');
  const [priceFilter, setPriceFilter] = useState<PriceFilter>('all');
  const [sortOption, setSortOption] = useState<SortOption>('default');
  const [shortlistOnly, setShortlistOnly] = useState(false);

  const verifiedBrands = useMemo(() => {
    const brands = new Set<string>();
    inventory.forEach((item) => {
      if (!item.isPlaceholder && item.brand && item.brand !== 'Pending Verification') {
        brands.add(item.brand);
      }
    });
    return Array.from(brands).sort((a, b) => a.localeCompare(b));
  }, [inventory]);

  const hasVerifiedListings = useMemo(
    () => inventory.some((item) => !item.isPlaceholder),
    [inventory]
  );

  const shortlistedVehicles = useMemo(
    () => inventory.filter((item) => shortlistIds.includes(item.id)),
    [inventory, shortlistIds]
  );

  const filteredVehicles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = inventory.filter((item) => {
      if (shortlistOnly && !shortlistIds.includes(item.id)) {
        return false;
      }

      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }

      if (selectedBrand !== 'all' && item.brand !== selectedBrand) {
        return false;
      }

      if (bodyFilter !== 'all' && item.bodyType !== bodyFilter) {
        return false;
      }

      if (priceFilter === 'enquiry' && item.priceNaira !== null) {
        return false;
      }
      if (priceFilter === 'under-15m' && (item.priceNaira === null || item.priceNaira >= 15_000_000)) {
        return false;
      }
      if (
        priceFilter === '15m-35m' &&
        (item.priceNaira === null || item.priceNaira < 15_000_000 || item.priceNaira > 35_000_000)
      ) {
        return false;
      }
      if (
        priceFilter === '35m-70m' &&
        (item.priceNaira === null || item.priceNaira <= 35_000_000 || item.priceNaira > 70_000_000)
      ) {
        return false;
      }
      if (priceFilter === 'above-70m' && (item.priceNaira === null || item.priceNaira <= 70_000_000)) {
        return false;
      }

      if (q) {
        const haystack = [
          item.title,
          item.brand,
          item.model,
          item.category,
          item.bodyLabel,
          item.slotCode,
          item.summary,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    if (sortOption === 'category') {
      return [...filtered].sort((a, b) => a.category.localeCompare(b.category));
    }
    if (sortOption === 'price-asc') {
      return [...filtered].sort((a, b) => {
        if (a.priceNaira === null && b.priceNaira === null) return 0;
        if (a.priceNaira === null) return 1;
        if (b.priceNaira === null) return -1;
        return a.priceNaira - b.priceNaira;
      });
    }
    if (sortOption === 'price-desc') {
      return [...filtered].sort((a, b) => {
        if (a.priceNaira === null && b.priceNaira === null) return 0;
        if (a.priceNaira === null) return 1;
        if (b.priceNaira === null) return -1;
        return b.priceNaira - a.priceNaira;
      });
    }
    return filtered;
  }, [
    inventory,
    searchQuery,
    selectedCategory,
    selectedBrand,
    bodyFilter,
    priceFilter,
    sortOption,
    shortlistOnly,
    shortlistIds,
  ]);

  const handleClearFilters = () => {
    setSearchQuery('');
    onCategoryChange('All');
    setSelectedBrand('all');
    setBodyFilter('all');
    setPriceFilter('all');
    setSortOption('default');
    setShortlistOnly(false);
  };

  return (
    <div className="bg-[#FAFAFA] min-h-screen">
      {/* Page Header */}
      <section className="bg-[#080808] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF67]">
                <span className="w-7 h-px bg-[#C5A059]" aria-hidden="true" />
                <span>Ashmaz Autos Limited · Inventory</span>
              </div>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
                Showroom & Category Catalog
              </h1>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                Filter across Brand-New, Foreign-Used, and Nigerian-Used categories, shortlist
                options to enquire together, or supply verified Ashmaz Autos stock.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onOpenSupplyModal(null)}
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold bg-[#C5A059] text-[#080808] hover:bg-[#D4AF67] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Supply Verified Listing</span>
              </button>

              {hasVerifiedListings && (
                <button
                  type="button"
                  onClick={onResetInventory}
                  className="inline-flex items-center gap-1.5 px-4 py-3 text-xs font-medium border border-white/25 text-white/85 hover:text-white hover:border-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Restore Placeholders</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-8">
        {/* Authentic Inventory Notice */}
        <div className="bg-white border border-neutral-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs sm:text-sm text-neutral-700">
          <div className="flex items-start gap-3">
            <Info className="w-4 h-4 text-[#8C6A28] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <p className="font-medium text-[#0A0A0A]">
                {hasVerifiedListings
                  ? 'Showing supplied verified listings alongside temporary placeholder slots.'
                  : 'Illustrative placeholder car photos are active — zero fictional Ashmaz stock invented.'}
              </p>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Brand and Naira price bracket filters activate dynamically as verified Ashmaz Autos
                Limited stock is supplied via &ldquo;Supply Verified Listing&rdquo; or in{' '}
                <code className="font-mono text-[11px] text-[#0A0A0A]">src/data/inventory.ts</code>.
              </p>
            </div>
          </div>

          {shortlistedVehicles.length > 0 && (
            <a
              href={getShortlistWhatsAppLink(shortlistedVehicles)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#0A0A0A] text-white hover:bg-[#1E1E1E] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#C5A059]" aria-hidden="true" />
              <span>Enquire Shortlist ({shortlistedVehicles.length})</span>
            </a>
          )}
        </div>

        {/* Search & Filter Toolbar */}
        <div className="bg-white border border-neutral-200 p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter by vehicle category"
              className="flex flex-wrap items-center gap-1 p-1 bg-[#F4F3F0] border border-neutral-200"
            >
              {CATEGORY_TABS.map((cat) => {
                const active = selectedCategory === cat && !shortlistOnly;
                return (
                  <button
                    key={cat}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => {
                      setShortlistOnly(false);
                      onCategoryChange(cat);
                    }}
                    className={`px-4 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#0A0A0A] text-white'
                        : 'text-neutral-700 hover:text-[#0A0A0A]'
                    }`}
                  >
                    {cat === 'All' ? 'All Categories' : cat}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setShortlistOnly((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  shortlistOnly
                    ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                    : 'bg-[#FAFAFA] text-neutral-700 border-neutral-300 hover:border-[#0A0A0A]'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5 text-[#C5A059]" aria-hidden="true" />
                <span className="tabular-nums">Shortlisted ({shortlistIds.length})</span>
              </button>

              <p className="text-xs font-mono tabular-nums text-neutral-500">
                {filteredVehicles.length}/{inventory.length} slots
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5">
            <div className="lg:col-span-4 relative">
              <label htmlFor="inventory-search" className="sr-only">
                Search vehicles
              </label>
              <Search
                className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="inventory-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search category, body style, brand..."
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#FAFAFA] border border-neutral-300 text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A]"
              />
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="body-filter" className="sr-only">
                Filter by body style
              </label>
              <select
                id="body-filter"
                value={bodyFilter}
                onChange={(e) => setBodyFilter(e.target.value as BodyFilter)}
                className="w-full px-3 py-2.5 text-sm bg-[#FAFAFA] border border-neutral-300 text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A]"
              >
                <option value="all">All Body Styles</option>
                <option value="suv">SUV</option>
                <option value="sedan">Sedan</option>
                <option value="crossover">Crossover</option>
                <option value="pickup">Pickup / Utility</option>
              </select>
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="brand-filter" className="sr-only">
                Filter by vehicle brand
              </label>
              <select
                id="brand-filter"
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full px-3 py-2.5 text-sm bg-[#FAFAFA] border border-neutral-300 text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A]"
              >
                <option value="all">
                  {verifiedBrands.length > 0 ? 'All Brands' : 'Brands (Pending)'}
                </option>
                {verifiedBrands.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="price-filter" className="sr-only">
                Filter by price range
              </label>
              <select
                id="price-filter"
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value as PriceFilter)}
                className="w-full px-3 py-2.5 text-sm bg-[#FAFAFA] border border-neutral-300 text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A]"
              >
                <option value="all">All Prices</option>
                <option value="enquiry">On Enquiry</option>
                <option value="under-15m">Under ₦15M</option>
                <option value="15m-35m">₦15M – ₦35M</option>
                <option value="35m-70m">₦35M – ₦70M</option>
                <option value="above-70m">Above ₦70M</option>
              </select>
            </div>

            <div className="lg:col-span-2 flex gap-2">
              <label htmlFor="sort-order" className="sr-only">
                Sort inventory
              </label>
              <select
                id="sort-order"
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value as SortOption)}
                className="flex-1 min-w-0 px-3 py-2.5 text-sm bg-[#FAFAFA] border border-neutral-300 text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A]"
              >
                <option value="default">Sort: Default</option>
                <option value="category">Category (A–Z)</option>
                <option value="price-asc">Price: Low–High</option>
                <option value="price-desc">Price: High–Low</option>
              </select>

              <button
                type="button"
                onClick={handleClearFilters}
                className="px-3 py-2.5 text-xs font-medium border border-neutral-300 text-neutral-700 hover:border-[#0A0A0A] hover:text-[#0A0A0A] transition-colors cursor-pointer shrink-0"
              >
                Reset
              </button>
            </div>
          </div>
        </div>

        {/* Vehicle Cards Grid */}
        {filteredVehicles.length === 0 ? (
          <div className="bg-white border border-neutral-200 p-12 text-center space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#0A0A0A]">
              No matching vehicles or placeholder slots
            </h2>
            <p className="text-sm text-neutral-600 max-w-md mx-auto">
              Adjust your category, body style, brand, or shortlist filters—or supply a verified
              listing to populate this criteria.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={handleClearFilters}
                className="px-5 py-2.5 text-xs font-semibold bg-[#0A0A0A] text-white hover:bg-[#1F1F1F] cursor-pointer"
              >
                Clear All Filters
              </button>
              <button
                type="button"
                onClick={() => onOpenSupplyModal(null)}
                className="px-5 py-2.5 text-xs font-semibold border border-neutral-300 text-[#0A0A0A] hover:border-[#0A0A0A] cursor-pointer"
              >
                Supply Verified Listing
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredVehicles.map((vehicle) => {
              const isShortlisted = shortlistIds.includes(vehicle.id);

              return (
                <article
                  key={vehicle.id}
                  className="group bg-white border border-neutral-200 hover:border-[#C5A059]/70 flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-16px_rgba(10,10,10,0.12)]"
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
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[11px] text-neutral-500">
                            {vehicle.isPlaceholder
                              ? `${vehicle.slotCode} · Placeholder`
                              : vehicle.year}
                          </span>
                          <button
                            type="button"
                            onClick={() => onToggleShortlist(vehicle.id)}
                            aria-label={
                              isShortlisted ? 'Remove from shortlist' : 'Save to shortlist'
                            }
                            aria-pressed={isShortlisted}
                            className={`p-1 transition-colors cursor-pointer ${
                              isShortlisted
                                ? 'text-[#8C6A28]'
                                : 'text-neutral-400 hover:text-[#0A0A0A]'
                            }`}
                          >
                            <Bookmark
                              className="w-4 h-4"
                              fill={isShortlisted ? 'currentColor' : 'none'}
                            />
                          </button>
                        </div>
                      </div>

                      <h2 className="text-lg font-semibold text-[#0A0A0A] leading-snug">
                        <button
                          type="button"
                          onClick={() => onSelectVehicle(vehicle.id)}
                          className="text-left hover:text-[#8C6A28] transition-colors cursor-pointer"
                        >
                          {vehicle.title}
                        </button>
                      </h2>

                      <p className="text-xs text-neutral-600 leading-relaxed line-clamp-2">
                        {vehicle.summary}
                      </p>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-neutral-100">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold tabular-nums text-[#0A0A0A]">
                          {vehicle.priceLabel}
                        </span>
                        <button
                          type="button"
                          onClick={() => onOpenSupplyModal(vehicle)}
                          className="text-[11px] font-medium text-neutral-500 hover:text-[#0A0A0A] underline underline-offset-4 cursor-pointer"
                        >
                          {vehicle.isPlaceholder ? 'Replace Photo' : 'Edit Listing'}
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => onSelectVehicle(vehicle.id)}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold bg-[#0A0A0A] text-white hover:bg-[#1E1E1E] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <span>Details</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#C5A059]" aria-hidden="true" />
                        </button>

                        <a
                          href={getVehicleWhatsAppLink(vehicle)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold border border-neutral-300 text-[#0A0A0A] hover:border-[#0A0A0A] transition-colors whitespace-nowrap"
                        >
                          <MessageSquare className="w-3.5 h-3.5 text-[#8C6A28]" aria-hidden="true" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
