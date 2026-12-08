import React, { useState, useEffect, useMemo } from 'react';
import { ArrowLeft, ExternalLink, Loader2 } from 'lucide-react';

export const TEBRA_BOOKING_URL =
  'https://d2oe0ra32qx05a.cloudfront.net/?practiceKey=k_1_117645';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefillCondition?: string;
  onNavigateToPortal?: () => void;
}

export const AppointmentModal: React.FC<AppointmentModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [iframeLoaded, setIframeLoaded] = useState<boolean>(false);

  const tebraEmbedUrl = useMemo(() => {
    const origin =
      typeof window !== 'undefined' && window.location?.origin
        ? window.location.origin
        : 'https://goldenmindpsychiatry.org';
    const params = new URLSearchParams({
      practiceKey: 'k_1_117645',
      notWidgetManagerUsage: '1',
      showCloseButton: '1',
      originHost: origin,
    });
    return `https://d2oe0ra32qx05a.cloudfront.net/?${params.toString()}`;
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    setIframeLoaded(false);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const handleMessage = (event: MessageEvent) => {
      if (
        !event.origin ||
        (!event.origin.includes('cloudfront.net') &&
          !event.origin.includes('patientpop.com') &&
          !event.origin.includes('tebra.com'))
      ) {
        return;
      }

      const data = event.data;
      const eventType =
        typeof data === 'string'
          ? data
          : data && typeof data === 'object'
          ? data.eventType || data.type || data.action
          : '';

      if (
        eventType === 'bookclose' ||
        eventType === 'closeModal' ||
        eventType === 'close_widget'
      ) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('message', handleMessage);

    const loadSafetyTimer = window.setTimeout(() => {
      setIframeLoaded(true);
    }, 5000);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('message', handleMessage);
      window.clearTimeout(loadSafetyTimer);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Golden Mind Psychiatry Online Appointment Scheduler"
      data-lenis-prevent
      className="fixed inset-0 z-50 h-[100dvh] w-full flex flex-col bg-white text-[#1C1917]"
    >
      {/* Slim Full-Width Return Bar (48px) */}
      <header className="h-12 shrink-0 bg-[#0A0A0A] border-b border-[#D4AF37]/35 px-3 sm:px-5 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-2 h-9 px-3 rounded-lg text-xs sm:text-sm font-medium text-[#F3E5AB] hover:text-white hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>Back to Golden Mind</span>
        </button>

        <span className="hidden md:inline text-xs text-stone-400 truncate">
          Golden Mind Psychiatry PLLC · Online Appointment Scheduling
        </span>

        <a
          href={TEBRA_BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg text-xs font-medium text-stone-200 hover:text-white hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
          title="Open Tebra scheduler in a new tab"
        >
          <span>Open in New Tab</span>
          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
        </a>
      </header>

      {/* Edge-to-Edge Full-Height Tebra Scheduler */}
      <div className="relative flex-1 min-h-0 w-full bg-white">
        {!iframeLoaded && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-white text-center px-6">
            <Loader2 className="w-7 h-7 text-[#9E7206] animate-spin" />
            <p className="text-sm font-medium text-[#1C1917]">
              Opening Online Appointment Scheduler...
            </p>
          </div>
        )}

        <iframe
          src={tebraEmbedUrl}
          title="Golden Mind Psychiatry PLLC Online Appointment Scheduler"
          onLoad={() => setIframeLoaded(true)}
          className="absolute inset-0 w-full h-full border-0 bg-white"
          allow="geolocation; clipboard-write; payment"
        />
      </div>
    </div>
  );
};
