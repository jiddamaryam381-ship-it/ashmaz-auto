import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  loadWorkingHours,
  resetWorkingHours,
  saveWorkingHours,
  type WorkingHoursState,
} from './data/dealership';
import {
  loadInventory,
  loadShortlist,
  resetInventoryToPlaceholders,
  saveInventory,
  saveShortlist,
  type VehicleCategory,
  type VehicleListing,
} from './data/inventory';
import { Header, type AppRoute } from './components/Header';
import { Footer } from './components/Footer';
import { SupplyInventoryModal } from './components/SupplyInventoryModal';
import { HomePage } from './pages/HomePage';
import { InventoryPage } from './pages/InventoryPage';
import { VehicleDetailPage } from './pages/VehicleDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  const [route, setRoute] = useState<AppRoute>('home');
  const [selectedCategory, setSelectedCategory] = useState<'All' | VehicleCategory>('All');
  const [selectedVehicleId, setSelectedVehicleId] = useState<string | null>(null);

  const [inventory, setInventory] = useState<VehicleListing[]>(() => loadInventory());
  const [shortlistIds, setShortlistIds] = useState<string[]>(() => loadShortlist());
  const [workingHours, setWorkingHours] = useState<WorkingHoursState>(() => loadWorkingHours());

  const [supplyModalOpen, setSupplyModalOpen] = useState(false);
  const [supplyTargetVehicle, setSupplyTargetVehicle] = useState<VehicleListing | null>(null);

  // Sync URL hash for back/forward browser navigation
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace(/^#/, '');
      if (!hash || hash === 'home') {
        setRoute('home');
        return;
      }
      if (hash === 'inventory') {
        setRoute('inventory');
        return;
      }
      if (hash === 'about') {
        setRoute('about');
        return;
      }
      if (hash === 'contact') {
        setRoute('contact');
        return;
      }
      if (hash.startsWith('vehicle/')) {
        const id = hash.slice('vehicle/'.length);
        setSelectedVehicleId(id);
        setRoute('vehicle');
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const navigate = (nextRoute: AppRoute, vehicleId?: string) => {
    setRoute(nextRoute);
    if (nextRoute === 'vehicle' && vehicleId) {
      setSelectedVehicleId(vehicleId);
      window.location.hash = `vehicle/${vehicleId}`;
    } else {
      window.location.hash = nextRoute;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (category: VehicleCategory) => {
    setSelectedCategory(category);
    navigate('inventory');
  };

  const handleSelectVehicle = (id: string) => {
    navigate('vehicle', id);
  };

  const handleToggleShortlist = (id: string) => {
    setShortlistIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      saveShortlist(next);
      return next;
    });
  };

  const handleUpdateHours = (next: WorkingHoursState) => {
    setWorkingHours(next);
    saveWorkingHours(next);
  };

  const handleResetHours = () => {
    const defaults = resetWorkingHours();
    setWorkingHours(defaults);
  };

  const handleOpenSupplyModal = (target: VehicleListing | null) => {
    setSupplyTargetVehicle(target);
    setSupplyModalOpen(true);
  };

  const handleSaveVehicle = (saved: VehicleListing) => {
    setInventory((prev) => {
      const exists = prev.some((item) => item.id === saved.id);
      const next = exists
        ? prev.map((item) => (item.id === saved.id ? saved : item))
        : [saved, ...prev];
      saveInventory(next);
      return next;
    });
  };

  const handleResetInventory = () => {
    const defaults = resetInventoryToPlaceholders();
    setInventory(defaults);
  };

  const activeVehicle =
    inventory.find((item) => item.id === selectedVehicleId) ?? inventory[0];

  const transitionKey = route === 'vehicle' ? `vehicle-${activeVehicle?.id}` : route;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#0A0A0A]">
      <Header currentRoute={route} onNavigate={(next) => navigate(next)} />

      <main className="flex-1">
        <motion.div
          key={transitionKey}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        >
          {route === 'home' && (
            <HomePage
              inventory={inventory}
              workingHours={workingHours}
              onUpdateHours={handleUpdateHours}
              onResetHours={handleResetHours}
              onNavigate={(next) => navigate(next)}
              onSelectCategory={handleSelectCategory}
              onSelectVehicle={handleSelectVehicle}
            />
          )}

          {route === 'inventory' && (
            <InventoryPage
              inventory={inventory}
              selectedCategory={selectedCategory}
              shortlistIds={shortlistIds}
              onToggleShortlist={handleToggleShortlist}
              onCategoryChange={setSelectedCategory}
              onSelectVehicle={handleSelectVehicle}
              onOpenSupplyModal={handleOpenSupplyModal}
              onResetInventory={handleResetInventory}
            />
          )}

          {route === 'vehicle' && activeVehicle && (
            <VehicleDetailPage
              key={activeVehicle.id}
              vehicle={activeVehicle}
              allVehicles={inventory}
              isShortlisted={shortlistIds.includes(activeVehicle.id)}
              onToggleShortlist={handleToggleShortlist}
              onSelectVehicle={handleSelectVehicle}
              onBackToInventory={() => navigate('inventory')}
              onOpenSupplyModal={handleOpenSupplyModal}
            />
          )}

          {route === 'about' && (
            <AboutPage
              onNavigate={(next) => navigate(next)}
              onSelectCategory={handleSelectCategory}
            />
          )}

          {route === 'contact' && (
            <ContactPage
              workingHours={workingHours}
              onUpdateHours={handleUpdateHours}
              onResetHours={handleResetHours}
            />
          )}
        </motion.div>
      </main>

      <Footer onNavigate={(next) => navigate(next)} workingHours={workingHours} />

      <SupplyInventoryModal
        key={supplyTargetVehicle?.id ?? (supplyModalOpen ? 'new' : 'closed')}
        isOpen={supplyModalOpen}
        onClose={() => setSupplyModalOpen(false)}
        targetVehicle={supplyTargetVehicle}
        onSaveVehicle={handleSaveVehicle}
      />
    </div>
  );
}
