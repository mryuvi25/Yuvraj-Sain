import { useState } from 'react';
import { Phone, MessageCircle, MapPin, Wrench } from 'lucide-react';
import { motion } from 'motion/react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';

export function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="bg-[#071426] text-white border-b border-white/10"
      aria-labelledby="hero-heading"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Core Proposition & High-Converting CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-medium text-[#00D4FF] tracking-wide mb-4">
              Main Bus Stand Maroth · Nawa, Rajasthan · Open Daily 7 AM – 11 PM
            </p>

            <h1
              id="hero-heading"
              className="font-display text-[clamp(2.15rem,4.2vw,3.5rem)] font-bold leading-[1.12] tracking-tight text-white [text-wrap:balance]"
            >
              Your Trusted Mobile Repair Destination in Maroth
            </h1>

            <p
              lang="hi"
              className="mt-4 text-xl sm:text-2xl font-semibold text-[#00D4FF] leading-snug"
              style={{ fontFamily: 'var(--font-hindi)' }}
            >
              आपके मोबाइल की मरम्मत का भरोसेमंद ठिकाना
            </p>

            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed max-w-[60ch]">
              Visit Choudhary Mobile Point at Main Bus Stand, Maroth for mobile repair enquiries and
              service assistance.
            </p>

            {/* Three Prominent Conversion Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#1769FF] hover:bg-[#0F54D6] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Call Now</span>
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#071426] bg-white hover:bg-slate-100 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]"
              >
                <MessageCircle className="w-4 h-4 shrink-0 text-[#1769FF]" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>

              <a
                href={BUSINESS_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 text-sm sm:text-base font-semibold text-white border border-white/25 hover:bg-white/10 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]"
              >
                <MapPin className="w-4 h-4 shrink-0 text-[#00D4FF]" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>

            {/* Clean unboxed metadata bar */}
            <div className="mt-7 pt-6 border-t border-white/10 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-300">
              <span className="font-mono tabular-nums text-white font-medium">
                {BUSINESS_INFO.phoneDisplay}
              </span>
              <span aria-hidden="true" className="text-slate-500">
                ·
              </span>
              <span>Google Rating {BUSINESS_INFO.googleRating} / 5.0</span>
              <span aria-hidden="true" className="text-slate-500">
                ·
              </span>
              <span>Main Bus Stand Maroth</span>
            </div>
          </div>

          {/* Right Column: High-Impact Smartphone Repair Studio Visual */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <div className="relative w-full min-h-[260px] sm:min-h-[340px] lg:min-h-full rounded-2xl overflow-hidden border border-white/15 bg-[#0D1E38]">
              {!imgError ? (
                <img
                  src={BUSINESS_INFO.heroImage}
                  alt="Precision smartphone repair workbench with opened phone chassis and repair tools at Choudhary Mobile Point Maroth"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover lg:h-full"
                />
              ) : (
                <div className="w-full h-full min-h-[280px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#0D1E38] to-[#071426]">
                  <Wrench className="w-12 h-12 text-[#00D4FF] mb-4" aria-hidden="true" />
                  <p className="font-display text-lg font-semibold text-white">
                    Choudhary Mobile Point Maroth
                  </p>
                  <p className="text-sm text-slate-300 mt-1">
                    Mobile Phone Repair Enquiries & Service Assistance
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071426]/65 via-transparent to-transparent"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 text-xs text-slate-200">
                <span className="font-medium">Choudhary Mobile Point Maroth</span>
                <span className="font-mono tabular-nums text-[#00D4FF]">PIN 341507</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Verified Business Strip */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 rounded-xl overflow-hidden border border-white/10">
          <div className="bg-[#0B1B33] px-5 py-4">
            <p className="text-xs text-slate-400">Location</p>
            <p className="mt-1 text-sm font-semibold text-white">Main Bus Stand Maroth</p>
          </div>
          <div className="bg-[#0B1B33] px-5 py-4">
            <p className="text-xs text-slate-400">Opening Hours</p>
            <p className="mt-1 text-sm font-semibold text-white tabular-nums">
              Every Day · 7:00 AM – 11:00 PM
            </p>
          </div>
          <div className="bg-[#0B1B33] px-5 py-4">
            <p className="text-xs text-slate-400">Direct Phone</p>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="mt-1 inline-block text-sm font-semibold text-[#00D4FF] hover:underline font-mono tabular-nums"
            >
              {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>
          <div className="bg-[#0B1B33] px-5 py-4">
            <p className="text-xs text-slate-400">Google Rating</p>
            <p className="mt-1 text-sm font-semibold text-white tabular-nums">
              {BUSINESS_INFO.googleRating} / 5.0 Listed Rating
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
