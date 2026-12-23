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
      className="border-b border-amber-300 bg-amber-100 px-4 py-2 text-amber-950"
    >
      <div className="mx-auto flex max-w-2xl items-start gap-2 text-xs leading-snug sm:items-center sm:justify-center sm:text-sm">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 sm:mt-0" />
        <p className="min-w-0">
          <span className="font-semibold">Demo site, placeholder details.</span>{' '}
          <span className="text-amber-900">
            Clinic Call and WhatsApp buttons are disabled until real details are added.
          </span>
        </p>
      </div>
    </div>
  );
}
