import { contact } from "@/data/profile";

export function PhoneIcon({ size = 18 }: { size?: number }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.6a1 1 0 01-.25 1z" />
    </svg>
  );
}

export function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 004.74 1.21c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.8 14.02c-.24.68-1.42 1.3-1.96 1.35-.5.05-.97.23-3.27-.68-2.77-1.09-4.52-3.93-4.66-4.11-.13-.18-1.11-1.48-1.11-2.82 0-1.34.7-2 .95-2.28.25-.27.54-.34.72-.34l.52.01c.17 0 .39-.06.61.47.24.57.79 1.96.86 2.1.07.14.11.3.02.48-.09.18-.14.3-.27.46-.14.16-.29.36-.41.48-.14.14-.28.29-.12.56.16.27.71 1.17 1.52 1.9 1.05.93 1.93 1.22 2.2 1.36.27.14.43.11.59-.07.16-.18.68-.79.86-1.06.18-.27.36-.23.61-.14.25.09 1.59.75 1.86.89.27.14.45.2.52.32.07.11.07.66-.17 1.34z" />
    </svg>
  );
}

const btn =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-medium shadow-sm transition-colors";

/** Primary "book by call / WhatsApp" button pair. */
export function BookButtons({ onDark = false, className = "flex flex-wrap gap-3" }: { onDark?: boolean; className?: string }) {
  return (
    <div className={className}>
      <a href={contact.tel} className={`${btn} ${onDark ? "bg-white text-brand hover:bg-brand-tint" : "bg-brand text-white hover:bg-brand-dark"}`}>
        <PhoneIcon />
        Call now
      </a>
      <a href={contact.whatsapp} target="_blank" rel="noopener" className={`${btn} bg-[#25D366] text-[#073b1e] hover:bg-[#1ebe5b]`}>
        <WhatsAppIcon />
        WhatsApp
      </a>
    </div>
  );
}

/** Fixed buttons: Call on the bottom-left, WhatsApp on the bottom-right. */
export function FloatingContact() {
  const fab =
    "fixed bottom-4 z-50 inline-flex items-center gap-2 rounded-full p-3.5 font-semibold shadow-lg ring-1 ring-black/5 transition-transform hover:scale-105 sm:bottom-6 sm:px-5";
  return (
    <>
      <a href={contact.tel} aria-label={`Call now: ${contact.phoneDisplay}`} className={`${fab} left-4 bg-brand text-white sm:left-6`}>
        <PhoneIcon size={22} />
        <span className="hidden sm:inline">Call now</span>
      </a>
      <a href={contact.whatsapp} target="_blank" rel="noopener" aria-label="Book on WhatsApp" className={`${fab} right-4 bg-[#25D366] text-white sm:right-6`}>
        <WhatsAppIcon size={24} />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </>
  );
}
