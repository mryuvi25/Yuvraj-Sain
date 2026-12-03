import {
  Smartphone,
  Monitor,
  BatteryCharging,
  Zap,
  Cpu,
  Headphones,
  MessageCircle,
  Phone,
  ArrowUpRight,
} from 'lucide-react';
import {
  SERVICE_ENQUIRY_CATEGORIES,
  BUSINESS_INFO,
  buildWhatsAppUrl,
  type ServiceEnquiryItem,
} from '../data/business';

function ServiceIcon({ name }: { name: ServiceEnquiryItem['iconName'] }) {
  const cls = 'w-5 h-5 text-[#1769FF] shrink-0';
  switch (name) {
    case 'smartphone':
      return <Smartphone className={cls} aria-hidden="true" />;
    case 'monitor':
      return <Monitor className={cls} aria-hidden="true" />;
    case 'battery':
      return <BatteryCharging className={cls} aria-hidden="true" />;
    case 'zap':
      return <Zap className={cls} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={cls} aria-hidden="true" />;
    case 'headphones':
      return <Headphones className={cls} aria-hidden="true" />;
  }
}

export function ServicesSection() {
  return (
    <section
      id="services"
      className="py-16 lg:py-24 bg-[#F4F7FB]"
      aria-labelledby="services-heading"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#1769FF]">Service Enquiry Categories</p>
          <h2
            id="services-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#071426] [text-wrap:balance]"
          >
            Enquire About Mobile Repair & Accessories
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Select a category below to message us on WhatsApp or call directly. Part availability,
            device compatibility, and service details are confirmed on enquiry.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICE_ENQUIRY_CATEGORIES.map((service) => (
            <article
              key={service.id}
              className="group bg-white rounded-2xl border border-slate-200/90 p-6 flex flex-col justify-between transition-all duration-150 hover:border-[#1769FF]/40 hover:shadow-[0_10px_30px_-12px_rgba(7,20,38,0.12)]"
            >
              <div>
                {/* Clean unboxed editorial header row — no pill badges */}
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#F4F7FB] border border-slate-200/80 flex items-center justify-center">
                      <ServiceIcon name={service.iconName} />
                    </div>
                    <span className="font-mono text-xs font-semibold text-slate-400 tabular-nums">
                      {service.number}
                    </span>
                  </div>

                  <span className="text-xs font-semibold text-[#1769FF]">
                    {service.availabilityLabel}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-[#071426]">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <a
                  href={buildWhatsAppUrl(service.enquiryPrompt)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1769FF] hover:text-[#0F54D6] transition-colors whitespace-nowrap min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1769FF] rounded"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Ask on WhatsApp</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={BUSINESS_INFO.phoneHref}
                  aria-label={`Call to enquire about ${service.title}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-[#071426] hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1769FF]"
                >
                  <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Call</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
