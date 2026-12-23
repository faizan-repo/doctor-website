import { Link, useOutletContext } from 'react-router-dom';
import {
  Clock,
  CheckCircle2,
  Stethoscope,
  MapPin,
  ChevronRight,
  Languages,
  ShieldCheck,
} from 'lucide-react';
import { clinicConfig } from '../config/clinic.js';
import DoctorAvatar from '../components/DoctorAvatar.jsx';
import QuickActions from '../components/QuickActions.jsx';

export default function Home() {
  const { status } = useOutletContext();
  const { clinic, doctor } = clinicConfig;

  const isTemporaryClosure = status.reason === 'temporary_closure';
  const statusLine = status.isOpen
    ? status.statusText
    : isTemporaryClosure
      ? `${status.statusText} — ${status.message}`
      : status.nextOpeningText
        ? `${status.statusText} · ${status.nextOpeningText}`
        : status.statusText;

  const statusTone = status.isOpen
    ? 'text-emerald-800'
    : isTemporaryClosure
      ? 'text-rose-800'
      : 'text-amber-900';

  return (
    <div className="space-y-4">
      {/* Above-the-fold doctor trust card + one-tap Call / WhatsApp */}
      <section
        aria-labelledby="doctor-heading"
        className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
      >
        <div className="flex items-start gap-3.5">
          <DoctorAvatar />

          <div className="min-w-0 flex-1">
            <h1
              id="doctor-heading"
              className="text-xl font-bold leading-tight tracking-tight text-slate-900"
            >
              {doctor.name}
            </h1>
            <p className="mt-0.5 text-sm font-semibold leading-snug text-teal-800">
              {doctor.degree}
            </p>
            <p className="mt-1 text-xs font-medium text-slate-700">
              {doctor.experience}
            </p>
            <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-600">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-teal-700" aria-hidden="true" />
              <span className="truncate">{doctor.registrationNumber}</span>
            </p>
          </div>
        </div>

        <p
          className={`mt-3 flex items-start gap-1.5 border-t border-slate-100 pt-2.5 text-xs font-semibold leading-snug ${statusTone}`}
        >
          <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{statusLine}</span>
        </p>

        <div className="mt-3">
          <QuickActions />
        </div>
      </section>

      {/* Problems treated */}
      <section
        aria-labelledby="problems-heading"
        className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
      >
        <h2 id="problems-heading" className="text-lg font-bold text-slate-900">
          Problems Treated
        </h2>
        <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {doctor.problemsTreated.map((problem) => (
            <li
              key={problem}
              className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2 text-sm font-medium text-slate-800"
            >
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-teal-700"
                aria-hidden="true"
              />
              <span>{problem}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Quick navigation cards */}
      <section aria-label="Explore clinic pages" className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Link
          to="/services"
          className="flex min-h-14 items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xs transition hover:border-teal-300 hover:bg-teal-50/40"
        >
          <span className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
              <Stethoscope className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-sm font-bold text-slate-900">
                Services
              </span>
              <span className="block text-xs text-slate-600">
                Fever, diabetes, BP, thyroid &amp; more
              </span>
            </span>
          </span>
          <ChevronRight className="h-5 w-5 shrink-0 text-slate-600" aria-hidden="true" />
        </Link>

        <Link
          to="/contact"
          className="flex min-h-14 items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xs transition hover:border-teal-300 hover:bg-teal-50/40"
        >
          <span className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-sm font-bold text-slate-900">
                Directions &amp; Hours
              </span>
              <span className="block text-xs text-slate-600">
                Map, clinic timings &amp; emergency
              </span>
            </span>
          </span>
          <ChevronRight className="h-5 w-5 shrink-0 text-slate-600" aria-hidden="true" />
        </Link>
      </section>

      {/* About clinic & doctor */}
      <section
        aria-labelledby="about-heading"
        className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
      >
        <h2 id="about-heading" className="text-lg font-bold text-slate-900">
          About {clinic.name}
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{doctor.bio}</p>
        <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-slate-700">
          <Languages className="h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
          <span>Languages: {doctor.languages.join(', ')}</span>
        </p>
      </section>
    </div>
  );
}
