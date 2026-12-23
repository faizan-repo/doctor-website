import { UserRound } from 'lucide-react';
import { clinicConfig } from '../config/clinic.js';

export default function DoctorAvatar({ className = '' }) {
  const { photoUrl, photoAlt } = clinicConfig.doctor;

  if (photoUrl) {
    return (
      <img
        src={photoUrl}
        alt={photoAlt}
        className={`h-22 w-22 shrink-0 rounded-2xl border border-slate-200 object-cover object-top ${className}`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={photoAlt}
      className={`flex h-22 w-22 shrink-0 flex-col items-center justify-center rounded-2xl border border-teal-200 bg-teal-50 text-teal-800 ${className}`}
    >
      <UserRound className="h-10 w-10 stroke-[1.75]" aria-hidden="true" />
      <span className="mt-1 rounded bg-white/90 px-1.5 py-0.5 text-[10px] font-semibold leading-none text-teal-900">
        Photo
      </span>
    </div>
  );
}
