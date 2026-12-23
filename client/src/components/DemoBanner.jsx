import { AlertTriangle } from 'lucide-react';
import { clinicConfig } from '../config/clinic.js';

export default function DemoBanner() {
  if (!clinicConfig.isPlaceholder) {
    return null;
  }

  return (
    <div
      role="note"
      aria-label="Demo site notice"
      className="border-b border-amber-300 bg-amber-100 px-3 py-1.5 text-amber-950"
    >
      <div className="mx-auto flex max-w-2xl items-center justify-center gap-1.5 text-xs font-semibold leading-tight whitespace-nowrap">
        <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-800" aria-hidden="true" />
        <span>Demo site: placeholder details</span>
      </div>
    </div>
  );
}
