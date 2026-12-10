import { useState, type FormEvent } from 'react';
import {
  MapPin,
  Phone,
  MessageSquare,
  CheckCircle2,
  Send,
  Copy,
  Check,
  ExternalLink,
} from 'lucide-react';
import {
  DEALERSHIP,
  buildWhatsAppUrl,
  type WorkingHoursState,
} from '../data/dealership';
import { WorkingHoursControl } from '../components/WorkingHoursControl';

interface ContactPageProps {
  workingHours: WorkingHoursState;
  onUpdateHours: (next: WorkingHoursState) => void;
  onResetHours: () => void;
}

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Total+Energy+Filling+Station+Katampe+Road+Katampe+Abuja+Nigeria';

export function ContactPage({
  workingHours,
  onUpdateHours,
  onResetHours,
}: ContactPageProps) {
  const [name, setName] = useState('');
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [categoryInterest, setCategoryInterest] = useState('General Enquiry');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [submittedPayload, setSubmittedPayload] = useState<{
    name: string;
    phoneOrEmail: string;
    categoryInterest: string;
    message: string;
  } | null>(null);

  const generalWhatsAppUrl = buildWhatsAppUrl(
    'Hello Ashmaz Autos Limited, I would like to schedule a showroom visit or enquire about available vehicles.'
  );

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(DEALERSHIP.address);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2000);
    } catch {
      setCopiedAddress(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phoneOrEmail.trim() || !message.trim()) {
      setFormError('Please fill in your name, phone or email, and enquiry message.');
      return;
    }
    setFormError('');
    setSubmittedPayload({
      name: name.trim(),
      phoneOrEmail: phoneOrEmail.trim(),
      categoryInterest,
      message: message.trim(),
    });
  };

  const handleResetForm = () => {
    setName('');
    setPhoneOrEmail('');
    setCategoryInterest('General Enquiry');
    setMessage('');
    setSubmittedPayload(null);
  };

  return (
    <div className="bg-[#FAFAFA] min-h-screen">
      {/* Header */}
      <section className="bg-[#080808] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF67]">
              <span className="w-7 h-px bg-[#C5A059]" aria-hidden="true" />
              <span>Contact & Showroom Desk</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-white">
              Reach Ashmaz Autos Limited
            </h1>
            <p className="text-sm sm:text-base text-white/75 leading-relaxed">
              Visit our Katampe Road location in Abuja, call our direct line, or start an instant
              WhatsApp enquiry regarding brand-new, foreign-used, or Nigerian-used vehicles.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Details + Enquiry Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Verified Address, Phone, WhatsApp, Editable Hours */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-neutral-200 p-6 sm:p-8 space-y-6">
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#8C6A28]">
                  Showroom Information
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0A0A0A]">
                  {DEALERSHIP.name}
                </h2>
              </div>

              <div className="space-y-4 text-sm text-neutral-700 pt-2">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#8C6A28] shrink-0 mt-1" aria-hidden="true" />
                  <div className="space-y-2">
                    <p className="font-medium text-[#0A0A0A]">Address</p>
                    <p className="leading-relaxed">{DEALERSHIP.address}</p>
                    <div className="flex flex-wrap items-center gap-4 pt-1">
                      <a
                        href={MAPS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#8C6A28] hover:text-[#0A0A0A] transition-colors"
                      >
                        <span>Open in Maps</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyAddress}
                        className="inline-flex items-center gap-1 text-xs font-medium text-neutral-600 hover:text-[#0A0A0A] transition-colors cursor-pointer"
                      >
                        {copiedAddress ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                            <span>Address Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Copy Address</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-neutral-100">
                  <Phone className="w-4 h-4 text-[#8C6A28] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#0A0A0A]">Phone</p>
                    <a
                      href={`tel:${DEALERSHIP.phoneTel}`}
                      className="mt-0.5 inline-block font-mono tabular-nums font-semibold text-[#0A0A0A] hover:text-[#8C6A28] transition-colors"
                    >
                      {DEALERSHIP.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-100 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={`tel:${DEALERSHIP.phoneTel}`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold bg-[#0A0A0A] text-white hover:bg-[#1F1F1F] transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
                  <span>Call {DEALERSHIP.phoneDisplay}</span>
                </a>

                <a
                  href={generalWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold bg-[#C5A059] text-[#0A0A0A] hover:bg-[#D4AF67] transition-colors whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>

            <WorkingHoursControl
              hours={workingHours}
              onUpdate={onUpdateHours}
              onReset={onResetHours}
            />
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7 bg-white border border-neutral-200 p-6 sm:p-8 lg:p-10">
            {submittedPayload ? (
              <div className="space-y-6 py-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0A0A0A]">
                      Enquiry Prepared
                    </h2>
                    <p className="text-sm text-neutral-600">
                      Your message details have been recorded locally. For immediate response from{' '}
                      {DEALERSHIP.name}, forward this enquiry directly to their WhatsApp desk or
                      call <span className="font-mono">{DEALERSHIP.phoneDisplay}</span>.
                    </p>
                  </div>
                </div>

                <div className="bg-[#FAFAFA] border border-neutral-200 p-5 space-y-2 text-xs sm:text-sm text-neutral-700">
                  <p>
                    <span className="font-semibold text-[#0A0A0A]">Name:</span>{' '}
                    {submittedPayload.name}
                  </p>
                  <p>
                    <span className="font-semibold text-[#0A0A0A]">Contact:</span>{' '}
                    {submittedPayload.phoneOrEmail}
                  </p>
                  <p>
                    <span className="font-semibold text-[#0A0A0A]">Interest:</span>{' '}
                    {submittedPayload.categoryInterest}
                  </p>
                  <p>
                    <span className="font-semibold text-[#0A0A0A]">Message:</span>{' '}
                    {submittedPayload.message}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Ashmaz Autos Limited, my name is ${submittedPayload.name} (${submittedPayload.phoneOrEmail}). Category: ${submittedPayload.categoryInterest}. Enquiry: ${submittedPayload.message}`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold bg-[#0A0A0A] text-white hover:bg-[#1F1F1F] transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
                    <span>Send Directly via WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="px-5 py-3 text-xs font-semibold border border-neutral-300 text-[#0A0A0A] hover:border-[#0A0A0A] transition-colors cursor-pointer"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div className="space-y-2 pb-4 border-b border-neutral-200">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#8C6A28]">
                    Enquiry Form
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0A0A0A]">
                    Request Vehicle Availability or Inspection
                  </h2>
                </div>

                {formError && (
                  <div className="p-3.5 border border-red-300 bg-red-50 text-xs text-red-800">
                    {formError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-neutral-700 mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-3.5 py-3 text-sm bg-[#FAFAFA] border border-neutral-300 text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone-email"
                      className="block text-xs font-medium text-neutral-700 mb-1.5"
                    >
                      Phone Number or Email *
                    </label>
                    <input
                      id="contact-phone-email"
                      type="text"
                      required
                      value={phoneOrEmail}
                      onChange={(e) => setPhoneOrEmail(e.target.value)}
                      placeholder="e.g. 0803 000 0000"
                      className="w-full px-3.5 py-3 text-sm bg-[#FAFAFA] border border-neutral-300 text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-category"
                    className="block text-xs font-medium text-neutral-700 mb-1.5"
                  >
                    Vehicle Category of Interest
                  </label>
                  <select
                    id="contact-category"
                    value={categoryInterest}
                    onChange={(e) => setCategoryInterest(e.target.value)}
                    className="w-full px-3.5 py-3 text-sm bg-[#FAFAFA] border border-neutral-300 text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A]"
                  >
                    <option value="General Enquiry">General Dealership Enquiry</option>
                    <option value="Brand-New Vehicles">Brand-New Vehicles</option>
                    <option value="Foreign-Used Vehicles">Foreign-Used Vehicles</option>
                    <option value="Nigerian-Used Vehicles">Nigerian-Used Vehicles</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-neutral-700 mb-1.5"
                  >
                    Enquiry Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share the vehicle type, budget range, or preferred inspection schedule..."
                    className="w-full px-3.5 py-3 text-sm bg-[#FAFAFA] border border-neutral-300 text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A]"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-neutral-500">
                    Direct phone support:{' '}
                    <span className="font-mono text-[#0A0A0A]">{DEALERSHIP.phoneDisplay}</span>
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold bg-[#0A0A0A] text-white hover:bg-[#1F1F1F] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Send className="w-3.5 h-3.5 text-[#C5A059]" aria-hidden="true" />
                    <span>Submit Enquiry</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
