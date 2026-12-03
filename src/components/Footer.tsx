import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#071426] text-slate-300 border-t border-white/10 pt-12 pb-24 md:pb-12">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          <div className="md:col-span-5">
            <p className="font-display text-lg font-bold text-white">{BUSINESS_INFO.name}</p>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed max-w-sm">
              {BUSINESS_INFO.category} at {BUSINESS_INFO.fullAddress}.
            </p>
            <p className="mt-3 text-sm text-slate-300 tabular-nums">
              Opening Hours: {BUSINESS_INFO.hoursSummary}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-white">Navigation</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#why-visit" className="hover:text-white transition-colors">
                  Why Visit Us
                </a>
              </li>
              <li>
                <a href="#business-info" className="hover:text-white transition-colors">
                  Hours & Location
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-white">Direct Actions</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-mono tabular-nums text-[#00D4FF] hover:underline"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp Enquiry
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Google Maps Directions
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            &copy; {year} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>Main Bus Stand Maroth, Nawa, Rajasthan 341507</p>
        </div>
      </div>
    </footer>
  );
}
