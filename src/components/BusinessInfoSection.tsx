import { useState } from 'react';
import { MapPin, Phone, Clock, Copy, Check, ExternalLink } from 'lucide-react';
import { BUSINESS_INFO, WEEKLY_OPENING_HOURS } from '../data/business';

export function BusinessInfoSection() {
  const [copied, setCopied] = useState(false);
  const todayIndex = new Date().getDay();

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(`${BUSINESS_INFO.name}, ${BUSINESS_INFO.fullAddress}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard is unavailable
      setCopied(false);
    }
  };

  return (
    <section
      id="business-info"
      className="py-16 lg:py-24 bg-[#F4F7FB]"
      aria-labelledby="business-info-heading"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#1769FF]">Business Information</p>
          <h2
            id="business-info-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#071426] [text-wrap:balance]"
          >
            Store Address & Weekly Opening Hours
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Find us at Main Bus Stand Maroth in Nawa, Rajasthan. Open Monday through Sunday from 7
            AM to 11 PM.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Address & Directions Card */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-2xl font-bold text-[#071426]">
                {BUSINESS_INFO.name}
              </h3>
              <p className="mt-1 text-sm text-slate-500">{BUSINESS_INFO.category}</p>

              <dl className="mt-6 space-y-5 divide-y divide-slate-100">
                <div className="pt-1 flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#1769FF] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">Address</dt>
                    <dd className="mt-1 text-base font-medium text-[#071426] leading-snug">
                      {BUSINESS_INFO.addressLine1},
                      <br />
                      {BUSINESS_INFO.addressLine2}
                    </dd>
                  </div>
                </div>

                <div className="pt-5 flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#1769FF] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">Phone</dt>
                    <dd className="mt-1">
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="text-base font-semibold text-[#1769FF] hover:underline font-mono tabular-nums"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="pt-5 flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#1769FF] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">Opening Hours</dt>
                    <dd className="mt-1 text-base font-medium text-[#071426] tabular-nums">
                      Monday to Sunday: 7 AM – 11 PM
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-3">
              <a
                href={BUSINESS_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1769FF] hover:bg-[#0F54D6] rounded-xl transition-colors duration-150 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1769FF]"
              >
                <span>Get Google Maps Directions</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#071426] bg-[#F4F7FB] hover:bg-slate-200/70 border border-slate-200 rounded-xl transition-colors duration-150 min-h-[44px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1769FF]"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#1769FF] shrink-0" aria-hidden="true" />
                    <span>Address Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-slate-600 shrink-0" aria-hidden="true" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Clean Weekly Opening-Hours Table */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-xl font-bold text-[#071426]">
                  Weekly Opening Hours
                </h3>
                <span className="text-xs font-semibold text-[#1769FF] tabular-nums">
                  7 Days a Week
                </span>
              </div>

              <div className="mt-5 overflow-hidden rounded-xl border border-slate-200/80">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-[#F4F7FB] border-b border-slate-200/80">
                    <tr>
                      <th
                        scope="col"
                        className="py-3 px-4 text-xs font-semibold text-slate-500"
                      >
                        Day
                      </th>
                      <th
                        scope="col"
                        className="py-3 px-4 text-xs font-semibold text-slate-500 text-right"
                      >
                        Hours
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {WEEKLY_OPENING_HOURS.map((row) => {
                      const isToday = row.dayIndex === todayIndex;
                      return (
                        <tr
                          key={row.day}
                          className={isToday ? 'bg-[#1769FF]/[0.05]' : 'bg-white'}
                        >
                          <td className="py-3.5 px-4 font-medium text-[#071426]">
                            <span>{row.day}</span>
                            {isToday && (
                              <span className="ml-2 text-xs font-semibold text-[#1769FF]">
                                (Today)
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-right font-mono text-xs sm:text-sm text-slate-700 tabular-nums">
                            {row.hours}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <p className="mt-5 text-xs text-slate-500 leading-relaxed">
              Hours listed for Main Bus Stand Maroth, Nawa, Rajasthan 341507. Call{' '}
              <a
                href={BUSINESS_INFO.phoneHref}
                className="font-mono font-medium text-[#071426] hover:underline tabular-nums"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>{' '}
              before visiting for urgent enquiries.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
