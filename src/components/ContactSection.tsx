import { useState, type FormEvent } from 'react';
import { Phone, MessageCircle, MapPin, Send } from 'lucide-react';
import {
  BUSINESS_INFO,
  SERVICE_ENQUIRY_CATEGORIES,
  buildWhatsAppUrl,
} from '../data/business';

export function ContactSection() {
  const [deviceModel, setDeviceModel] = useState('');
  const [selectedService, setSelectedService] = useState('Mobile Phone Repair');
  const [issueNote, setIssueNote] = useState('');
  const [formError, setFormError] = useState('');
  const [launchFeedback, setLaunchFeedback] = useState('');

  const handleWhatsAppSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError('');

    const trimmedDevice = deviceModel.trim();
    const trimmedNote = issueNote.trim();

    if (trimmedDevice.length > 80) {
      setFormError('Please keep the phone model name under 80 characters.');
      return;
    }

    const parts = [
      'Hello Choudhary Mobile Point, I want to enquire about mobile repair services.',
      `Service category: ${selectedService}.`,
    ];

    if (trimmedDevice) {
      parts.push(`Phone model: ${trimmedDevice}.`);
    }
    if (trimmedNote) {
      parts.push(`Details: ${trimmedNote}.`);
    }

    const url = buildWhatsAppUrl(parts.join(' '));
    setLaunchFeedback('Opening WhatsApp with your enquiry details...');
    window.location.assign(url);
  };

  return (
    <section
      id="contact"
      className="py-16 lg:py-24 bg-white border-t border-slate-200/80"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Conversion Options */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#1769FF]">Contact & Store Visit</p>
            <h2
              id="contact-heading"
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#071426] [text-wrap:balance]"
            >
              Call, Message on WhatsApp, or Visit Today
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Reach Choudhary Mobile Point Maroth directly for repair availability, accessory
              enquiries, and store directions.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="w-full p-4 rounded-xl bg-[#071426] hover:bg-[#0D1E38] text-white flex items-center justify-between gap-4 transition-colors duration-150 min-h-[60px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1769FF]"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#1769FF] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-white" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-300">Click to Call</p>
                    <p className="font-mono text-base font-semibold text-white tabular-nums">
                      {BUSINESS_INFO.phoneDisplay}
                    </p>
                  </div>
                </div>
                <span className="text-sm font-semibold text-[#00D4FF] whitespace-nowrap">
                  Call Now
                </span>
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full p-4 rounded-xl bg-[#F4F7FB] hover:bg-slate-200/70 border border-slate-200 text-[#071426] flex items-center justify-between gap-4 transition-colors duration-150 min-h-[60px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1769FF]"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5 text-[#1769FF]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Quick Messaging</p>
                    <p className="text-base font-semibold text-[#071426]">WhatsApp Enquiry</p>
                  </div>
                </div>
                <span className="text-sm font-semibold text-[#1769FF] whitespace-nowrap">
                  Message
                </span>
              </a>

              <a
                href={BUSINESS_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full p-4 rounded-xl bg-[#F4F7FB] hover:bg-slate-200/70 border border-slate-200 text-[#071426] flex items-center justify-between gap-4 transition-colors duration-150 min-h-[60px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1769FF]"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#1769FF]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Main Bus Stand Maroth</p>
                    <p className="text-base font-semibold text-[#071426]">
                      Nawa, Rajasthan 341507
                    </p>
                  </div>
                </div>
                <span className="text-sm font-semibold text-[#1769FF] whitespace-nowrap">
                  Directions
                </span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive WhatsApp Enquiry Builder */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleWhatsAppSubmit}
              className="rounded-2xl bg-[#F4F7FB] border border-slate-200/90 p-6 sm:p-8"
              noValidate
            >
              <h3 className="font-display text-xl font-bold text-[#071426]">
                Send a Repair Enquiry via WhatsApp
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Prepare your device details below and open WhatsApp directly with your prefilled
                message.
              </p>

              <div className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="enquiry-category"
                    className="block text-sm font-semibold text-[#071426]"
                  >
                    Service Category
                  </label>
                  <select
                    id="enquiry-category"
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="mt-2 w-full rounded-xl bg-white border border-slate-300 px-4 py-3 text-sm text-[#071426] focus:border-[#1769FF] focus:outline-none focus:ring-2 focus:ring-[#1769FF]/20 min-h-[46px]"
                  >
                    {SERVICE_ENQUIRY_CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.title}>
                        {cat.title} (Ask for availability)
                      </option>
                    ))}
                    <option value="General Mobile Enquiry">General Mobile Enquiry</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="device-model"
                    className="block text-sm font-semibold text-[#071426]"
                  >
                    Phone Brand & Model (Optional)
                  </label>
                  <input
                    id="device-model"
                    type="text"
                    value={deviceModel}
                    onChange={(e) => setDeviceModel(e.target.value)}
                    placeholder="e.g., Redmi Note 12, Samsung Galaxy A15, Vivo"
                    className="mt-2 w-full rounded-xl bg-white border border-slate-300 px-4 py-3 text-sm text-[#071426] placeholder:text-slate-400 focus:border-[#1769FF] focus:outline-none focus:ring-2 focus:ring-[#1769FF]/20 min-h-[46px]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="issue-note"
                    className="block text-sm font-semibold text-[#071426]"
                  >
                    Issue or Enquiry Note (Optional)
                  </label>
                  <textarea
                    id="issue-note"
                    rows={3}
                    value={issueNote}
                    onChange={(e) => setIssueNote(e.target.value)}
                    placeholder="Briefly describe what you want to ask about..."
                    className="mt-2 w-full rounded-xl bg-white border border-slate-300 px-4 py-3 text-sm text-[#071426] placeholder:text-slate-400 focus:border-[#1769FF] focus:outline-none focus:ring-2 focus:ring-[#1769FF]/20"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-sm font-medium text-red-600">
                    {formError}
                  </p>
                )}

                {launchFeedback && (
                  <p role="status" className="text-sm font-medium text-[#1769FF]">
                    {launchFeedback}
                  </p>
                )}

                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#1769FF] hover:bg-[#0F54D6] rounded-xl transition-colors duration-150 min-h-[48px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1769FF]"
                  >
                    <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Open WhatsApp Enquiry</span>
                  </button>

                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#071426] bg-white hover:bg-slate-100 border border-slate-300 rounded-xl transition-colors duration-150 min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1769FF]"
                  >
                    <Phone className="w-4 h-4 shrink-0 text-[#1769FF]" aria-hidden="true" />
                    <span>Or Call Instead</span>
                  </a>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
