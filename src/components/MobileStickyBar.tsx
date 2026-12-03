import { Phone, MessageCircle, MapPin } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';

export function MobileStickyBar() {
  return (
    <>
      {/* Mobile Sticky Bottom Navigation (Compact 56px bar, <= 15% mobile viewport height) */}
      <nav
        aria-label="Quick contact actions"
        className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-[#071426] border-t border-white/15 px-2 py-1.5"
      >
        <div className="grid grid-cols-3 gap-1.5 max-w-md mx-auto">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="flex items-center justify-center gap-1.5 rounded-lg bg-[#1769FF] text-white text-xs font-semibold min-h-[44px] px-2 whitespace-nowrap active:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Call Now</span>
          </a>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 rounded-lg bg-white text-[#071426] text-xs font-semibold min-h-[44px] px-2 whitespace-nowrap active:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]"
          >
            <MessageCircle className="w-4 h-4 shrink-0 text-[#1769FF]" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <a
            href={BUSINESS_INFO.mapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 rounded-lg bg-[#0D1E38] border border-white/15 text-white text-xs font-semibold min-h-[44px] px-2 whitespace-nowrap active:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]"
          >
            <MapPin className="w-4 h-4 shrink-0 text-[#00D4FF]" aria-hidden="true" />
            <span>Directions</span>
          </a>
        </div>
      </nav>

      {/* Desktop & Tablet Floating WhatsApp Action */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Enquiry"
        className="hidden md:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 px-4 py-3 rounded-xl bg-[#071426] hover:bg-[#0D1E38] text-white border border-white/15 shadow-[0_12px_28px_-8px_rgba(7,20,38,0.45)] transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]"
      >
        <MessageCircle className="w-5 h-5 text-[#00D4FF] shrink-0" aria-hidden="true" />
        <span className="text-sm font-semibold">WhatsApp Enquiry</span>
      </a>
    </>
  );
}
