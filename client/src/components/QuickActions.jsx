import { useState } from 'react';
import { Phone, MessageCircle, Info } from 'lucide-react';
import { clinicConfig } from '../config/clinic.js';

export default function QuickActions({
  whatsappMessage,
  layout = 'stack',
  compact = false,
}) {
  const { contact, isPlaceholder } = clinicConfig;
  const [demoNoticeVisible, setDemoNoticeVisible] = useState(false);

  const message = whatsappMessage || contact.whatsappDefaultMessage;
  const whatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
  const telUrl = `tel:${contact.phoneTel}`;

  const containerClass = compact
    ? 'grid grid-cols-2 gap-2.5'
    : layout === 'row'
      ? 'grid grid-cols-1 gap-3 sm:grid-cols-2'
      : 'flex flex-col gap-3';

  const baseButtonClass = compact
    ? 'flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-bold text-white shadow-xs transition active:scale-[0.99]'
    : 'flex min-h-14 w-full items-center justify-center gap-3 rounded-2xl px-5 py-3 text-white shadow-sm transition active:scale-[0.99]';

  const callButtonClass = `${baseButtonClass} bg-teal-700 hover:bg-teal-800`;
  const whatsappButtonClass = `${baseButtonClass} bg-emerald-700 hover:bg-emerald-800`;

  const renderCallContent = () =>
    compact ? (
      <>
        <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Call</span>
      </>
    ) : (
      <>
        <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="text-left">
          <span className="block text-base font-bold leading-tight">Call Now</span>
          <span className="block text-xs leading-tight text-teal-50">
            {contact.phoneDisplay}
          </span>
        </span>
      </>
    );

  const renderWhatsappContent = () =>
    compact ? (
      <>
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>WhatsApp</span>
      </>
    ) : (
      <>
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="text-left">
          <span className="block text-base font-bold leading-tight">WhatsApp</span>
          <span className="block text-xs leading-tight text-emerald-50">
            Message clinic on WhatsApp
          </span>
        </span>
      </>
    );

  if (isPlaceholder) {
    const handleDemoTap = () => {
      setDemoNoticeVisible(true);
    };

    return (
      <div className={compact ? 'space-y-2' : 'space-y-3'}>
        <div className={containerClass}>
          <button
            type="button"
            onClick={handleDemoTap}
            className={`${callButtonClass} cursor-pointer`}
          >
            {renderCallContent()}
          </button>

          <button
            type="button"
            onClick={handleDemoTap}
            className={`${whatsappButtonClass} cursor-pointer`}
          >
            {renderWhatsappContent()}
          </button>
        </div>

        {demoNoticeVisible ? (
          <p
            role="status"
            aria-live="polite"
            className={`flex items-center justify-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-center font-medium text-amber-950 ${
              compact ? 'text-xs' : 'text-sm'
            }`}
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
        {renderCallContent()}
      </a>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={whatsappButtonClass}
      >
        {renderWhatsappContent()}
      </a>
    </div>
  );
}
