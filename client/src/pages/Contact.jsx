import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import {
  MapPin,
  Navigation,
  Clock,
  Ambulance,
  Phone,
  Hospital,
  AlertTriangle,
  Info,
} from 'lucide-react';
import { clinicConfig } from '../config/clinic.js';
import {
  ORDERED_WEEKDAYS,
  WEEKDAY_LABELS,
  formatDayRange,
} from '../utils/clinicHours.js';
import OpenStatusBadge from '../components/OpenStatusBadge.jsx';
import QuickActions from '../components/QuickActions.jsx';

export default function Contact() {
  const { status } = useOutletContext();
  const [hospitalDemoNotice, setHospitalDemoNotice] = useState(false);
  const { clinic, hours, location, emergency, isPlaceholder } = clinicConfig;
  const hospital = emergency.nearestHospital;

  return (
    <div className="space-y-5">
      {/* Top heading row + small Emergency? jump link */}
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Contact</h1>
          <p className="text-sm text-slate-700">{clinic.name}</p>
        </div>

        <a
          href="#emergency"
          className="inline-flex min-h-10 shrink-0 items-center gap-1 rounded-full border border-rose-300 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-800 transition hover:bg-rose-100"
        >
          <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Emergency?</span>
        </a>
      </div>

      {/* Live IST Open / Closed banner */}
      <OpenStatusBadge status={status} variant="banner" />

      {/* Primary one-tap Call Now & WhatsApp actions */}
      <section aria-labelledby="quick-reach-heading">
        <h2 id="quick-reach-heading" className="sr-only">
          Call or WhatsApp the clinic
        </h2>
        <QuickActions />
      </section>

      {/* Embedded Google Maps + Address + Get Directions */}
      <section
        aria-labelledby="location-heading"
        className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs"
      >
        <div className="space-y-2 p-4">
          <div className="flex items-center gap-2">
            <MapPin className="h-5 w-5 shrink-0 text-teal-700" aria-hidden="true" />
            <h2 id="location-heading" className="text-lg font-bold text-slate-900">
              Location &amp; Directions
            </h2>
          </div>

          <address className="not-italic text-sm leading-relaxed text-slate-700">
            <p className="font-medium text-slate-900">{location.addressLine1}</p>
            <p>{location.landmark}</p>
            <p>{location.cityStatePin}</p>
          </address>
          {isPlaceholder ? (
            <p className="text-xs font-medium text-amber-900">
              Map pin below uses placeholder coordinates.
            </p>
          ) : null}
        </div>

        <div className="aspect-[4/3] w-full border-y border-slate-200 bg-slate-100">
          <iframe
            title={`Map showing ${clinic.name}`}
            src={location.mapEmbedUrl}
            className="h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>

        <div className="p-4">
          <a
            href={location.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-13 w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-base font-bold text-white transition hover:bg-slate-800 active:scale-[0.99]"
          >
            <Navigation className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Get Directions</span>
          </a>
        </div>
      </section>

      {/* Weekly Clinic Hours */}
      <section
        aria-labelledby="hours-heading"
        className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
      >
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 shrink-0 text-teal-700" aria-hidden="true" />
            <h2 id="hours-heading" className="text-lg font-bold text-slate-900">
              Clinic Hours
            </h2>
          </div>
          <span className="text-xs font-semibold text-slate-700">IST</span>
        </div>

        {status.reason === 'temporary_closure' ? (
          <p className="mb-3 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-900">
            {status.message}
          </p>
        ) : null}

        {status.reason === 'closed_date' ? (
          <p className="mb-3 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-950">
            The clinic is closed today ({status.dateKey}).{' '}
            {status.nextOpeningText ? `${status.nextOpeningText}.` : ''}
          </p>
        ) : null}

        <dl className="divide-y divide-slate-100 text-sm">
          {ORDERED_WEEKDAYS.map((day) => {
            const isToday = status.todayKey === day;
            const rangeText = formatDayRange(hours.weekly[day]);
            const isClosedDay = rangeText === 'Closed';
            const shifts = isClosedDay ? ['Closed'] : rangeText.split(', ');

            return (
              <div
                key={day}
                className={`flex items-start justify-between gap-3 px-2 py-2.5 ${
                  isToday ? 'rounded-lg bg-teal-50/80 font-semibold text-teal-950' : ''
                }`}
              >
                <dt className="flex shrink-0 items-center gap-2">
                  <span>{WEEKDAY_LABELS[day]}</span>
                  {isToday ? (
                    <span className="rounded-full bg-teal-700 px-2 py-0.5 text-[10px] font-semibold text-white">
                      Today
                    </span>
                  ) : null}
                </dt>
                <dd
                  className={`text-right ${
                    isClosedDay
                      ? 'text-slate-600'
                      : isToday
                        ? 'text-teal-900'
                        : 'text-slate-700'
                  }`}
                >
                  {shifts.map((shift, index) => (
                    <span key={shift} className="block whitespace-nowrap">
                      {shift}
                      {index < shifts.length - 1 ? ',' : ''}
                    </span>
                  ))}
                </dd>
              </div>
            );
          })}
        </dl>
      </section>

      {/* Emergency section */}
      <section
        id="emergency"
        aria-labelledby="emergency-heading"
        className="scroll-mt-20 rounded-2xl border-2 border-rose-200 bg-rose-50/60 p-4 shadow-xs"
      >
        <div className="flex items-start gap-2.5">
          <Ambulance className="mt-0.5 h-6 w-6 shrink-0 text-rose-700" aria-hidden="true" />
          <div>
            <h2 id="emergency-heading" className="text-lg font-bold text-rose-950">
              Emergency
            </h2>
            <p className="mt-0.5 text-sm leading-snug text-rose-900">{emergency.note}</p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <a
            href={`tel:${emergency.ambulanceNumber}`}
            className="flex min-h-14 flex-col items-center justify-center rounded-xl bg-rose-700 px-3 py-2.5 text-white transition hover:bg-rose-800 active:scale-[0.99]"
          >
            <span className="text-xs font-medium text-rose-100">Ambulance</span>
            <span className="flex items-center gap-1.5 text-lg font-bold leading-tight">
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{emergency.ambulanceNumber}</span>
            </span>
          </a>

          <a
            href={`tel:${emergency.emergencyNumber}`}
            className="flex min-h-14 flex-col items-center justify-center rounded-xl bg-rose-900 px-3 py-2.5 text-white transition hover:bg-rose-950 active:scale-[0.99]"
          >
            <span className="text-xs font-medium text-rose-200">Emergency</span>
            <span className="flex items-center gap-1.5 text-lg font-bold leading-tight">
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{emergency.emergencyNumber}</span>
            </span>
          </a>
        </div>

        <div className="mt-4 rounded-xl border border-rose-200 bg-white p-3.5">
          <div className="flex items-start gap-2.5">
            <Hospital className="mt-0.5 h-5 w-5 shrink-0 text-rose-700" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold uppercase tracking-wide text-rose-700">
                Nearest Hospital
              </p>
              <p className="mt-0.5 text-base font-bold text-slate-900">{hospital.name}</p>
              <p className="text-xs text-slate-700">{hospital.distanceNote}</p>
              <p className="mt-1 text-sm text-slate-700">{hospital.address}</p>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {isPlaceholder ? (
              <button
                type="button"
                onClick={() => setHospitalDemoNotice(true)}
                className="flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-800 transition hover:bg-rose-100"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{hospital.phoneDisplay}</span>
              </button>
            ) : (
              <a
                href={`tel:${hospital.phoneTel}`}
                className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-800 transition hover:bg-rose-100"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{hospital.phoneDisplay}</span>
              </a>
            )}

            <a
              href={hospital.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
            >
              <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Hospital Directions</span>
            </a>
          </div>

          {isPlaceholder && hospitalDemoNotice ? (
            <p
              role="status"
              aria-live="polite"
              className="mt-2.5 flex items-center justify-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-center text-xs font-medium text-amber-950"
            >
              <Info className="h-3.5 w-3.5 shrink-0 text-amber-700" aria-hidden="true" />
              <span>Demo mode: calling is disabled</span>
            </p>
          ) : null}
        </div>
      </section>
    </div>
  );
}
