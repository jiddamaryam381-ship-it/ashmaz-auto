import { useState } from 'react';
import type { BodyArchetype, VehicleCategory } from '../data/inventory';
import { AutomotivePlaceholderArt, type PlaceholderAngle } from './AutomotivePlaceholderArt';

interface VehicleMediaFrameProps {
  src?: string;
  alt: string;
  bodyType: BodyArchetype;
  category: VehicleCategory;
  slotCode: string;
  angle?: PlaceholderAngle;
  compact?: boolean;
  hoverZoom?: boolean;
}

export function VehicleMediaFrame({
  src,
  alt,
  bodyType,
  category,
  slotCode,
  angle = 'exterior',
  compact = false,
  hoverZoom = false,
}: VehicleMediaFrameProps) {
  const [imgError, setImgError] = useState(false);

  if (!src || imgError) {
    return (
      <AutomotivePlaceholderArt
        bodyType={bodyType}
        category={category}
        slotCode={slotCode}
        angle={angle}
        compact={compact}
      />
    );
  }

  return (
    <div className="relative w-full h-full bg-[#111111] overflow-hidden">
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`w-full h-full object-cover ${
          hoverZoom ? 'transition-transform duration-500 ease-out group-hover:scale-[1.03]' : ''
        }`}
      />
      {/* Subtle architectural vignette preserving unobstructed vehicle photography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/10"
      />
    </div>
  );
}
