import { MapPin, Clock, Phone, Navigation, Star, ExternalLink } from 'lucide-react';
import { BUSINESS_INFO, WHY_VISIT_ITEMS } from '../data/business';

function ReasonIcon({ index }: { index: number }) {
  const cls = 'w-5 h-5 text-[#1769FF] shrink-0';
  switch (index) {
    case 0:
      return <MapPin className={cls} aria-hidden="true" />;
    case 1:
      return <Clock className={cls} aria-hidden="true" />;
    case 2:
      return <Phone className={cls} aria-hidden="true" />;
    default:
      return <Navigation className={cls} aria-hidden="true" />;
  }
}

export function WhyVisitSection() {
  return (
    <section
      id="why-visit"
      className="py-16 lg:py-24 bg-white border-y border-slate-200/80"
      aria-labelledby="why-visit-heading"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 7 Cols: Verified Shop Highlights */}
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#1769FF]">Why Visit Us</p>
            <h2
              id="why-visit-heading"
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#071426] [text-wrap:balance]"
            >
              Clear Location, Daily Hours, Direct Contact
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-xl">
              Reach Choudhary Mobile Point Maroth easily at Main Bus Stand or call ahead during daily
              operating hours to confirm your repair enquiry.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {WHY_VISIT_ITEMS.map((item, idx) => (
                <div
                  key={item.title}
                  className="p-5 rounded-2xl bg-[#F4F7FB] border border-slate-200/80 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="w-9 h-9 rounded-lg bg-white border border-slate-200/80 flex items-center justify-center">
                        <ReasonIcon index={idx} />
                      </div>
                      <span className="text-xs font-medium text-slate-500 tabular-nums">
                        {item.detail}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-[#071426]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right 5 Cols: Verified Google Rating Card (No Invented Testimonials) */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#071426] text-white p-7 sm:p-8 border border-[#071426]">
              <p className="text-sm font-semibold text-[#00D4FF]">Google Business Rating</p>

              <div className="mt-5 flex items-baseline gap-3">
                <span className="font-display text-5xl sm:text-6xl font-bold tracking-tight tabular-nums text-white">
                  {BUSINESS_INFO.googleRating}
                </span>
                <span className="text-lg text-slate-400 font-medium tabular-nums">/ 5.0</span>
              </div>

              <div
                className="mt-3 flex items-center gap-1.5"
                role="img"
                aria-label="4.0 out of 5 stars Google rating"
              >
                {[1, 2, 3, 4].map((star) => (
                  <Star
                    key={star}
                    className="w-5 h-5 fill-[#00D4FF] text-[#00D4FF]"
                    aria-hidden="true"
                  />
                ))}
                <Star className="w-5 h-5 text-slate-600" aria-hidden="true" />
              </div>

              <h3 className="mt-5 font-display text-xl font-bold text-white">
                {BUSINESS_INFO.name}
              </h3>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                Google listing rating as provided for {BUSINESS_INFO.name} at Main Bus Stand
                Maroth, Nawa, Rajasthan. Open the Google Maps listing for directions and shop
                details.
              </p>

              <div className="mt-6 pt-6 border-t border-white/10 space-y-3">
                <a
                  href={BUSINESS_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#071426] bg-white hover:bg-slate-100 rounded-xl transition-colors duration-150 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]"
                >
                  <span>Open Google Maps Listing</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1769FF] hover:bg-[#0F54D6] rounded-xl transition-colors duration-150 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
