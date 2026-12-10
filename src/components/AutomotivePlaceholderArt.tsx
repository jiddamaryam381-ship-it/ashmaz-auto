import type { BodyArchetype, VehicleCategory } from '../data/inventory';

export type PlaceholderAngle = 'exterior' | 'interior' | 'rear';

interface AutomotivePlaceholderArtProps {
  bodyType: BodyArchetype;
  category: VehicleCategory;
  slotCode: string;
  angle?: PlaceholderAngle;
  compact?: boolean;
}

function renderVehicleSilhouette(bodyType: BodyArchetype, angle: PlaceholderAngle) {
  if (angle === 'interior') {
    return (
      <g stroke="currentColor" strokeWidth="1.25" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* Minimal steering wheel & dashboard architectural line */}
        <path d="M52 132 C84 96, 156 84, 210 84 C264 84, 336 96, 368 132" opacity="0.65" />
        <path d="M76 148 L344 148" opacity="0.35" />
        <circle cx="136" cy="116" r="34" />
        <circle cx="136" cy="116" r="10" opacity="0.7" />
        <path d="M104 116 L126 116 M146 116 L168 116 M136 126 L136 148" opacity="0.75" />
        {/* Center console display frame */}
        <rect x="206" y="96" width="56" height="32" rx="3" opacity="0.8" />
        <path d="M214 148 L224 176 L262 176 L268 148" opacity="0.45" />
      </g>
    );
  }

  if (angle === 'rear') {
    return (
      <g stroke="currentColor" strokeWidth="1.25" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* Symmetric rear stance architectural blueprint */}
        <path
          d={
            bodyType === 'suv' || bodyType === 'crossover'
              ? 'M118 142 L126 88 C130 74, 142 68, 162 68 L258 68 C278 68, 290 74, 294 88 L302 142 Z'
              : 'M110 144 L126 102 C132 88, 146 80, 168 80 L252 80 C274 80, 288 88, 294 102 L310 144 Z'
          }
        />
        <path d="M136 96 L284 96" opacity="0.45" />
        <rect x="126" y="108" width="38" height="10" rx="2" stroke="#C5A059" opacity="0.9" />
        <rect x="256" y="108" width="38" height="10" rx="2" stroke="#C5A059" opacity="0.9" />
        <rect x="184" y="114" width="52" height="18" rx="2" opacity="0.55" />
        <path d="M122 144 L122 162 L148 162 L148 144 M272 144 L272 162 L298 162 L298 144" opacity="0.65" />
      </g>
    );
  }

  // Exterior 3/4 side silhouette per bodyType
  if (bodyType === 'suv') {
    return (
      <g stroke="currentColor" strokeWidth="1.3" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M62 138 L66 112 C68 104, 78 96, 98 92 L134 64 C144 58, 158 56, 178 56 L296 56 C318 56, 334 66, 344 92 L354 114 C358 122, 358 132, 352 138 L326 138" />
        <path d="M144 138 L272 138" />
        <path d="M66 138 L92 138" />
        <path d="M142 66 L284 66 L296 92 L124 92 Z" opacity="0.55" />
        <path d="M212 66 L212 92" opacity="0.45" />
        <path d="M68 108 L94 108" stroke="#C5A059" />
        <circle cx="118" cy="140" r="24" />
        <circle cx="118" cy="140" r="13" opacity="0.45" />
        <circle cx="299" cy="140" r="24" />
        <circle cx="299" cy="140" r="13" opacity="0.45" />
      </g>
    );
  }

  if (bodyType === 'pickup') {
    return (
      <g stroke="currentColor" strokeWidth="1.3" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M58 138 L62 112 C66 102, 80 96, 104 92 L144 64 C154 58, 166 56, 184 56 L236 56 L242 96 L352 96 L356 136 L330 138" />
        <path d="M148 138 L276 138" />
        <path d="M60 138 L90 138" />
        <path d="M152 66 L226 66 L230 92 L128 92 Z" opacity="0.55" />
        <path d="M64 110 L90 110" stroke="#C5A059" />
        <circle cx="118" cy="140" r="24" />
        <circle cx="118" cy="140" r="13" opacity="0.45" />
        <circle cx="304" cy="140" r="24" />
        <circle cx="304" cy="140" r="13" opacity="0.45" />
      </g>
    );
  }

  if (bodyType === 'crossover') {
    return (
      <g stroke="currentColor" strokeWidth="1.3" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M64 140 L68 116 C72 106, 84 98, 108 94 L148 68 C160 62, 178 60, 204 60 L274 60 C298 60, 320 72, 338 96 L352 116 C356 124, 354 134, 348 140 L324 140" />
        <path d="M146 140 L272 140" />
        <path d="M68 140 L92 140" />
        <path d="M154 68 L272 68 L300 94 L132 94 Z" opacity="0.55" />
        <path d="M214 68 L214 94" opacity="0.45" />
        <path d="M72 112 L98 112" stroke="#C5A059" />
        <circle cx="120" cy="140" r="23" />
        <circle cx="120" cy="140" r="12" opacity="0.45" />
        <circle cx="298" cy="140" r="23" />
        <circle cx="298" cy="140" r="12" opacity="0.45" />
      </g>
    );
  }

  // Sedan default
  return (
    <g stroke="currentColor" strokeWidth="1.3" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M58 140 L64 118 C68 106, 86 98, 114 95 L156 68 C170 62, 192 60, 218 60 L256 60 C280 60, 302 72, 324 94 L350 104 C358 108, 360 124, 354 140 L324 140" />
      <path d="M144 140 L274 140" />
      <path d="M62 140 L92 140" />
      <path d="M162 68 L254 68 L288 94 L136 94 Z" opacity="0.55" />
      <path d="M214 68 L214 94" opacity="0.45" />
      <path d="M68 114 L96 114" stroke="#C5A059" />
      <circle cx="118" cy="140" r="22" />
      <circle cx="118" cy="140" r="11" opacity="0.45" />
      <circle cx="298" cy="140" r="22" />
      <circle cx="298" cy="140" r="11" opacity="0.45" />
    </g>
  );
}

export function AutomotivePlaceholderArt({
  bodyType,
  category,
  slotCode,
  angle = 'exterior',
  compact = false,
}: AutomotivePlaceholderArtProps) {
  const angleLabel =
    angle === 'exterior'
      ? 'Exterior Frame Placeholder'
      : angle === 'interior'
        ? 'Cabin Frame Placeholder'
        : 'Rear Profile Placeholder';

  return (
    <div className="relative w-full h-full bg-[#111111] text-white/85 flex flex-col justify-between p-4 sm:p-5 overflow-hidden select-none">
      {/* Subtle architectural floor gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(197,160,89,0.10),transparent_68%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent"
      />

      {/* Top technical placeholder caption (unboxed text, zero pill badges) */}
      <div className="relative z-10 flex items-center justify-between gap-3 text-[11px] font-mono tracking-wider text-white/60">
        <span className="truncate">
          {slotCode} · {category}
        </span>
        {!compact && <span className="text-[#D4AF67] shrink-0">{angleLabel}</span>}
      </div>

      {/* Vehicle architectural line silhouette */}
      <div className="relative z-10 flex-1 flex items-center justify-center my-1">
        <svg
          viewBox="0 0 420 200"
          className="w-full max-w-[340px] h-auto text-white/80"
          role="img"
          aria-label={`Temporary automotive placeholder silhouette for ${slotCode}`}
        >
          {/* Ground datum hairline */}
          <line
            x1="36"
            y1="164"
            x2="384"
            y2="164"
            stroke="rgba(197,160,89,0.35)"
            strokeWidth="1"
          />
          {renderVehicleSilhouette(bodyType, angle)}
        </svg>
      </div>

      {/* Bottom unambiguous placeholder notice */}
      <div className="relative z-10 flex items-center justify-between gap-2 pt-2 border-t border-white/10 text-[11px] text-white/65">
        <span className="truncate">Temporary Automotive Placeholder</span>
        <span className="text-white/45 shrink-0">Awaiting Verified Photo</span>
      </div>
    </div>
  );
}
