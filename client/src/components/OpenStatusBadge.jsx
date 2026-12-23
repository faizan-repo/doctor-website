import { Clock, AlertCircle } from 'lucide-react';

export default function OpenStatusBadge({ status, variant = 'compact' }) {
  const isTemporaryClosure = status.reason === 'temporary_closure';

  if (variant === 'banner') {
    const toneClasses = status.isOpen
      ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
      : isTemporaryClosure
        ? 'border-rose-200 bg-rose-50 text-rose-950'
        : 'border-amber-200 bg-amber-50 text-amber-950';

    const dotClass = status.isOpen
      ? 'bg-emerald-600'
      : isTemporaryClosure
        ? 'bg-rose-600'
        : 'bg-amber-600';

    const subText = status.isOpen
      ? 'Clinic timings shown in IST (Asia/Kolkata)'
      : status.reason === 'temporary_closure'
        ? status.message
        : status.nextOpeningText || 'Check timings below before visiting.';

    return (
      <div
        role="status"
        aria-live="polite"
        className={`rounded-2xl border px-4 py-3.5 shadow-xs ${toneClasses}`}
      >
        <div className="flex items-start gap-3">
          <span
            className={`mt-1.5 h-3 w-3 shrink-0 rounded-full ring-4 ring-white/70 ${dotClass}`}
            aria-hidden="true"
          />
          <div className="min-w-0 flex-1">
            <p className="text-lg font-bold leading-tight tracking-tight">
              {status.statusText}
            </p>
            <p className="mt-1 flex items-start gap-1.5 text-sm leading-snug">
              {isTemporaryClosure ? (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              ) : (
                <Clock className="mt-0.5 h-4 w-4 shrink-0" />
              )}
              <span>{subText}</span>
            </p>
          </div>
        </div>
      </div>
    );
  }

  const pillClasses = status.isOpen
    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
    : isTemporaryClosure
      ? 'border-rose-200 bg-rose-50 text-rose-800'
      : 'border-amber-200 bg-amber-50 text-amber-900';

  const pillDot = status.isOpen
    ? 'bg-emerald-600'
    : isTemporaryClosure
      ? 'bg-rose-600'
      : 'bg-amber-600';

  return (
    <span
      role="status"
      aria-live="polite"
      className={`inline-flex max-w-full shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold leading-none whitespace-nowrap ${pillClasses}`}
    >
      <span className={`h-2 w-2 shrink-0 rounded-full ${pillDot}`} aria-hidden="true" />
      <span>{status.isOpen ? 'Open now' : isTemporaryClosure ? 'Paused' : 'Closed'}</span>
    </span>
  );
}
