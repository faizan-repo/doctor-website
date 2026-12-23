import { BrowserRouter, Navigate, Route, Routes, Link } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Contact from './pages/Contact.jsx';
import { clinicConfig } from './config/clinic.js';

function HomePlaceholder() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
      <h1 className="text-2xl font-bold text-slate-900">{clinicConfig.clinic.name}</h1>
      <p className="mt-2 text-sm text-slate-600">
        Home page will be added in commit 3.
      </p>
      <Link
        to="/contact"
        className="mt-4 inline-flex min-h-12 items-center justify-center rounded-xl bg-teal-700 px-5 text-sm font-bold text-white"
      >
        Go to Contact
      </Link>
    </section>
  );
}

function ServicesPlaceholder() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
      <h1 className="text-2xl font-bold text-slate-900">Services</h1>
      <p className="mt-2 text-sm text-slate-600">
        Services cards will be added in commit 4.
      </p>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePlaceholder />} />
          <Route path="/services" element={<ServicesPlaceholder />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
