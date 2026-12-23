import { Link } from 'react-router-dom';
import {
  Thermometer,
  Droplet,
  HeartPulse,
  Activity,
  ClipboardCheck,
  MapPin,
} from 'lucide-react';
import { clinicConfig } from '../config/clinic.js';
import QuickActions from '../components/QuickActions.jsx';

const SERVICE_ICONS = {
  fever: Thermometer,
  diabetes: Droplet,
  bp: HeartPulse,
  thyroid: Activity,
  'health-checkup': ClipboardCheck,
};

export default function Services() {
  const { services } = clinicConfig;

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Services</h1>
        <p className="text-sm text-slate-700">
          Common consultations available at {clinicConfig.clinic.name}. Call or message
          us to check today&apos;s availability.
        </p>
      </div>

      <div className="space-y-3">
        {services.map((service) => {
          const Icon = SERVICE_ICONS[service.id] || ClipboardCheck;

          return (
            <article
              key={service.id}
              aria-labelledby={`service-${service.id}`}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-800">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <div className="min-w-0 flex-1">
                  <h2
                    id={`service-${service.id}`}
                    className="text-lg font-bold leading-tight text-slate-900"
                  >
                    {service.title}
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-slate-700">
                    {service.shortDescription}
                  </p>
                </div>
              </div>

              <div className="mt-3 rounded-xl bg-slate-50 px-3 py-2 text-xs leading-relaxed text-slate-700">
                <span className="font-semibold text-slate-900">When to visit: </span>
                <span>{service.whenToVisit}</span>
              </div>

              <div className="mt-3">
                <QuickActions
                  compact
                  whatsappMessage={service.whatsappMessage}
                />
              </div>
            </article>
          );
        })}
      </div>

      <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-4">
        <p className="text-sm font-semibold text-teal-950">
          Need clinic timings or directions?
        </p>
        <p className="mt-0.5 text-xs text-teal-900">
          Check live IST hours, map pin, and emergency contacts.
        </p>
        <Link
          to="/contact"
          className="mt-3 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-bold text-teal-900 shadow-xs transition hover:bg-teal-100/70"
        >
          <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Open Contact &amp; Map</span>
        </Link>
      </div>
    </div>
  );
}
