import { useState } from 'react';
import { Phone, MessageCircle, Info } from 'lucide-react';
import { clinicConfig } from '../config/clinic.js';

export default function QuickActions({ whatsappMessage, layout = 'stack' }) {
  const { contact, isPlaceholder } = clinicConfig;
  const [demoNoticeVisible, setDemoNoticeVisible] = useState(false);

  const message = whatsappMessage || contact.whatsappDefaultMessage;
  const whatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
  const telUrl = `tel:${contact.phoneTel}`;

  const containerClass =
    layout === 'row'
      ? 'grid grid-cols-1 gap-3 sm:grid-cols-2'
      : 'flex flex-col gap-3';

  const callButtonClass =
    'flex min-h-14 w-full items-center justify-center gap-3 rounded-2xl bg-teal-700 px-5 py-3 text-white shadow-sm transition hover:bg-teal-800 active:scale-[0.99]';
  const whatsappButtonClass =
    'flex min-h-14 w-full items-center justify-center gap-3 rounded-2xl bg-emerald-700 px-5 py-3 text-white shadow-sm transition hover:bg-emerald-800 active:scale-[0.99]';

  if (isPlaceholder) {
    const handleDemoTap = () => {
      setDemoNoticeVisible(true);
    };

    return (
      <div className="space-y-3">
        <div className={containerClass}>
          <button
            type="button"
            onClick={handleDemoTap}
            className={`${callButtonClass} cursor-pointer`}
          >
            <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span className="text-left">
              <span className="block text-base font-bold leading-tight">Call Now</span>
              <span className="block text-xs leading-tight text-teal-50">
                {contact.phoneDisplay}
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={handleDemoTap}
            className={`${whatsappButtonClass} cursor-pointer`}
          >
            <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span className="text-left">
              <span className="block text-base font-bold leading-tight">WhatsApp</span>
              <span className="block text-xs leading-tight text-emerald-50">
                Message clinic on WhatsApp
              </span>
            </span>
          </button>
        </div>

        {demoNoticeVisible ? (
          <p
            role="status"
            aria-live="polite"
            className="flex items-center justify-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-center text-sm font-medium text-amber-950"
          >
            <Info className="h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
            <span>Demo mode: calling is disabled</span>
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <div className={containerClass}>
      <a href={telUrl} className={callButtonClass}>
        <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="text-left">
          <span className="block text-base font-bold leading-tight">Call Now</span>
          <span className="block text-xs leading-tight text-teal-50">
            {contact.phoneDisplay}
          </span>
        </span>
      </a>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={whatsappButtonClass}
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="text-left">
          <span className="block text-base font-bold leading-tight">WhatsApp</span>
          <span className="block text-xs leading-tight text-emerald-50">
            Message clinic on WhatsApp
          </span>
        </span>
      </a>
    </div>
  );
}
