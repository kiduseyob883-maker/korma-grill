import { whatsappUrl } from "@/lib/site";

export function WhatsappFab() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noreferrer"
      aria-label="Reserve via WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-2xl shadow-black/40 ring-1 ring-black/10 transition hover:scale-105"
    >
      <svg viewBox="0 0 32 32" width="22" height="22" fill="currentColor" aria-hidden="true">
        <path d="M19.11 17.55c-.28-.14-1.66-.82-1.92-.91-.26-.1-.45-.14-.63.14-.19.28-.72.91-.88 1.1-.16.19-.32.21-.6.07-.28-.14-1.18-.43-2.25-1.38-.83-.74-1.39-1.66-1.55-1.94-.16-.28-.02-.43.12-.57.13-.12.28-.32.42-.48.14-.16.19-.28.28-.46.09-.19.05-.35-.02-.49-.07-.14-.63-1.52-.86-2.08-.23-.55-.46-.47-.63-.48h-.54c-.19 0-.49.07-.75.35-.26.28-.98.96-.98 2.34 0 1.38 1 2.71 1.14 2.9.14.19 1.98 3.02 4.79 4.24.67.29 1.19.46 1.6.59.67.21 1.29.18 1.77.11.54-.08 1.66-.68 1.9-1.33.23-.66.23-1.22.16-1.33-.07-.11-.26-.19-.54-.33zM16 3C9.37 3 4 8.37 4 15c0 2.16.57 4.19 1.56 5.94L4 29l8.2-1.54A11.95 11.95 0 0016 27c6.63 0 12-5.37 12-12S22.63 3 16 3zm0 21.8c-1.68 0-3.31-.45-4.73-1.31l-.34-.2-4.87.91.98-4.74-.22-.36A9.77 9.77 0 016.2 15 9.8 9.8 0 0116 5.2c2.62 0 5.08 1.02 6.93 2.87A9.75 9.75 0 0125.8 15c0 5.4-4.4 9.8-9.8 9.8z" />
      </svg>
      <span className="hidden sm:inline">Reserve on WhatsApp</span>
    </a>
  );
}