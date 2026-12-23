import { clinicConfig } from './config/clinic.js';
import { getClinicOpenStatus } from './utils/clinicHours.js';

export default function App() {
  const status = getClinicOpenStatus(clinicConfig.hours);

  return (
    <main className="mx-auto max-w-md px-4 py-8">
      <h1 className="text-2xl font-bold text-slate-900">{clinicConfig.clinic.name}</h1>
      <p className="mt-2 text-sm text-slate-600">{status.statusText}</p>
      {status.nextOpeningText ? (
        <p className="mt-1 text-sm text-slate-500">{status.nextOpeningText}</p>
      ) : null}
    </main>
  );
}
