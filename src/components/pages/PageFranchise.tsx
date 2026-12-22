import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  Check,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Store,
  TrendingUp,
  User,
} from 'lucide-react';
import { CustomCheckbox } from '../FormFields';
import type { PageId } from '../SiteHeader';
import { buildWhatsAppUrl, submitLead } from '../../utils/submitLead';

interface PageFranchiseProps {
  onNavigate: (page: PageId) => void;
}

const WHY_PARTNER = [
  {
    icon: Briefcase,
    title: 'ROCO — Run & Operate by Company',
    desc: 'You invest in the outlet while our team manages daily operations, trained staff, inventory, and quality control.',
  },
  {
    icon: Store,
    title: 'Store & Premium Café Formats',
    desc: 'Flexible models starting from ₹10–₹15 Lakhs* (Store Format) or ₹20–₹30 Lakhs* approx. (Premium Café Concept).',
  },
  {
    icon: Award,
    title: 'Standardized SOPs & Proven Menu',
    desc: 'Consistent taste across Belgian waffles, mini pancakes, sundaes & warm brownies — 100% pure veg.',
  },
  {
    icon: TrendingUp,
    title: 'Marketing & Repeat Demand',
    desc: 'Strong repeat customer base backed by brand marketing support and scalable store economics.',
  },
];

const INVESTMENT_MODELS = [
  {
    name: 'Store Format',
    range: '₹10 – ₹15 Lakhs*',
    note: 'Investment Starting From',
    highlights: ['Compact Setup', 'Fast ROI', 'High Footfall Areas'],
  },
  {
    name: 'Premium Café Concept',
    range: '₹20 – ₹30 Lakhs*',
    note: 'Investment Starting From (Approx.)',
    highlights: ['Premium Ambience', 'More Seating Capacity', 'Higher Revenue Potential'],
  },
];

const FRANCHISE_STEPS = [
  {
    step: '01',
    title: 'Submit Enquiry',
    desc: 'Share your city, preferred investment format, and background below.',
  },
  {
    step: '02',
    title: 'Discovery & Site Review',
    desc: 'Connect with our team to review ROCO economics and short-listed locations.',
  },
  {
    step: '03',
    title: 'Onboarding & Design',
    desc: 'Finalize the outlet format, agreement, and brand-standard layout.',
  },
  {
    step: '04',
    title: 'ROCO Setup & Launch',
    desc: 'We deploy trained staff, standardized SOPs, and launch marketing.',
  },
];

const MARQUEE_ITEMS = [
  'Belgian Waffles',
  'Mini Pancakes',
  'Waffle Sundaes',
  'Warm Brownies',
];

const INPUT_CLASS =
  'w-full rounded-2xl border border-[#EAD6BA] bg-[#FFF8EE] py-3 pl-10 pr-4 text-sm font-semibold text-[#4E230B] placeholder:font-medium placeholder:text-[#9C765A] transition-all hover:border-[#1A66FF]/50 hover:bg-white focus:border-[#1A66FF] focus:bg-white focus:ring-4 focus:ring-[#1A66FF]/12 focus:outline-none';

export const PageFranchise: React.FC<PageFranchiseProps> = ({ onNavigate }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deliveryMode, setDeliveryMode] = useState<'webhook' | 'unconfigured' | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Single-form Personal & Location fields
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [currentCity, setCurrentCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [targetCity, setTargetCity] = useState('');
  const [botField, setBotField] = useState('');
  const [agreed, setAgreed] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !fullName.trim() ||
      !phone.trim() ||
      !email.trim() ||
      !currentCity.trim() ||
      !stateName.trim() ||
      !targetCity.trim()
    ) {
      setErrorMsg('Please fill in all mandatory fields marked with *.');
      return;
    }
    if (!agreed) {
      setErrorMsg('Please agree to the terms and conditions checkbox before submitting.');
      return;
    }

    setErrorMsg(null);
    setIsSubmitting(true);

    const result = await submitLead({
      formType: 'franchise',
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      currentCity: currentCity.trim(),
      state: stateName.trim(),
      targetCity: targetCity.trim(),
      botField,
    });

    setIsSubmitting(false);
    if (!result.ok) {
      setErrorMsg(result.error ?? 'Could not submit your application. Please try again.');
      return;
    }

    setDeliveryMode(result.mode);
    setSubmitted(true);
  };

  return (
    <div>
      {/* SECTION 1: BECOME A franchise partner */}
      <section className="mx-auto w-full max-w-[1440px] px-5 pt-8 pb-12 sm:px-8 lg:px-12">
        <header className="text-center max-w-2xl mx-auto">
          <div className="in-fade inline-flex items-center gap-2 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-1 text-xs font-bold text-[#1A66FF] shadow-xs">
            <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
            ESTD. 2021 &bull; WAFFLE ISLAND FRANCHISE
          </div>

          <h1 className="in-blur mt-3 font-[Fredoka] text-[clamp(2.2rem,4.5vw,3.5rem)] leading-[1.08] font-bold tracking-tight text-[#4E230B]">
            <span className="block">OWN A</span>
            <span className="mt-1.5 block font-script text-[#1A66FF] text-[clamp(2rem,4.2vw,3.2rem)]">
              waffle island franchise
            </span>
          </h1>
        </header>

        <div className="mt-12 sm:mt-14 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-8">
          {/* Left: Why Partner With Waffle Island */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-5">
            <div>
              <h2 className="font-[Fredoka] text-2xl font-bold text-[#4E230B]">
                Be a Part of Our Sweet Success Story
              </h2>
              <p className="mt-2 text-sm font-medium leading-relaxed text-[#6B3A1F] sm:text-base">
                Established in 2021 with thriving outlets across Pondicherry &amp; Kottakuppam, Waffle Island offers a hassle-free <strong className="text-[#4E230B]">ROCO (Run &amp; Operate by Company)</strong> model backed by trained staff, standardized SOPs, and strong repeat customer demand.
              </p>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#1A66FF]">
                Why Partner With Waffle Island
              </p>
              {WHY_PARTNER.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-[#EAD6BA] bg-[#FFFDF9] p-4 shadow-xs"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1A66FF]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-[Fredoka] text-base font-bold text-[#4E230B]">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#6B3A1F] sm:text-sm">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Storefront Showcase + Compact Investment Models (aligned top-to-bottom with Left column) */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4">
            <div className="overflow-hidden rounded-[2rem] border border-[#EAD6BA] bg-[#FFFDF9] p-3 shadow-[0_14px_36px_rgba(78,35,11,0.08)]">
              <div className="overflow-hidden rounded-2xl bg-[#FFF8EE]">
                <img
                  src="/assets/Franchise page/image.png"
                  alt="Waffle Island flagship café storefront with signage and coastal blue interior"
                  className="block h-auto w-full object-contain"
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-2.5 text-xs font-bold text-[#4E230B]">
                <span>ROCO Model &bull; Store &amp; Café Formats</span>
                <span className="rounded-full bg-[#1A66FF] px-3 py-1 text-[11px] font-extrabold text-white">
                  100% Pure Veg
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {INVESTMENT_MODELS.map((model) => (
                <div
                  key={model.name}
                  className="flex flex-col justify-between rounded-3xl border border-[#EAD6BA] bg-[#FFFDF9] p-4 sm:p-5 shadow-xs"
                >
                  <div>
                    <span className="inline-block rounded-full bg-[#EFF6FF] px-3 py-1 font-[Fredoka] text-xs font-bold text-[#1A66FF]">
                      {model.range}
                    </span>
                    <h3 className="mt-2.5 font-[Fredoka] text-lg font-bold leading-snug text-[#4E230B]">
                      {model.name}
                    </h3>
                    <p className="mt-0.5 text-[11px] font-semibold text-[#8A5A3C]">
                      {model.note}
                    </p>
                  </div>
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {model.highlights.map((hl) => (
                      <span
                        key={hl}
                        className="inline-flex items-center gap-1 rounded-full border border-[#EAD6BA]/75 bg-[#FFF8EE] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#6B3A1F]"
                      >
                        <Check className="h-3 w-3 text-[#1A66FF]" aria-hidden="true" />
                        {hl}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Full-Width 4 Simple Steps */}
        <div className="mt-8 rounded-3xl border border-[#EAD6BA] bg-[#FFFDF9] p-5 sm:p-6 shadow-xs">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#1A66FF]">
                How to Get Started
              </span>
              <h3 className="mt-1 font-[Fredoka] text-xl font-bold text-[#4E230B] sm:text-2xl">
                4 Simple Steps to Your Waffle Island Outlet
              </h3>
            </div>
            <p className="text-[11px] font-medium text-[#7C5438]">
              *Investment may vary based on location, size &amp; setup.
            </p>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {FRANCHISE_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#EAD6BA]/80 bg-[#FFF8EE] p-4"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1A66FF] font-[Fredoka] text-xs font-bold text-white">
                    {item.step}
                  </span>
                  <h4 className="font-[Fredoka] text-base font-bold text-[#4E230B]">
                    {item.title}
                  </h4>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B3A1F]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: APPLY FOR franchise (Clean Single-Page Form) */}
      <section
        aria-labelledby="apply-franchise-heading"
        className="border-t border-[#EAD6BA] bg-gradient-to-br from-[#EFF6FF] via-[#FFF8EE] to-[#FDEBD2] py-12"
      >
        <div className="mx-auto w-full max-w-4xl px-5 sm:px-8">
          <div className="text-center">
            <h2
              id="apply-franchise-heading"
              className="font-[Fredoka] text-3xl font-bold leading-none text-[#4E230B] sm:text-4xl"
            >
              <span className="block">APPLY FOR</span>
              <span className="font-script text-[#1A66FF] text-3xl sm:text-4xl">
                franchise
              </span>
            </h2>
            <p className="mt-2.5 text-sm font-semibold text-[#6B3A1F]">
              Fill in your personal and location details below in one quick step.
            </p>
          </div>

          <div className="mt-7 rounded-[2rem] border border-[#EAD6BA] bg-[#FFFDF9] p-6 shadow-[0_14px_36px_rgba(78,35,11,0.08)] sm:p-8">
            {submitted ? (
              <div className="rounded-3xl border border-[#BFDBFE] bg-[#EFF6FF] p-6 text-center space-y-3">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#1A66FF]" aria-hidden="true" />
                <h3 className="font-[Fredoka] text-2xl font-bold text-[#4E230B]">
                  Franchise Application Submitted!
                </h3>
                <p className="mx-auto max-w-md text-sm text-[#5C361E]">
                  Thank you, <strong>{fullName}</strong>. We received your interest for{' '}
                  <strong>{targetCity}</strong> and will contact you at{' '}
                  <strong>{phone}</strong> / <strong>{email}</strong>.
                </p>
                {deliveryMode === 'unconfigured' && (
                  <p className="mx-auto max-w-md rounded-xl border border-amber-200 bg-amber-50 px-3 py-1.5 text-[11px] font-semibold text-amber-800">
                    Preview mode: add <code>VITE_LEAD_WEBHOOK_URL</code> in <code>.env</code> to log rows directly to Google Sheets.
                  </p>
                )}
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={buildWhatsAppUrl({
                      formType: 'franchise',
                      fullName: fullName.trim(),
                      phone: phone.trim(),
                      email: email.trim(),
                      currentCity: currentCity.trim(),
                      state: stateName.trim(),
                      targetCity: targetCity.trim(),
                    })}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-tactile inline-flex items-center gap-1.5 rounded-full bg-[#1A66FF] px-5 py-2.5 text-xs font-extrabold text-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    Send on WhatsApp
                  </a>
                  <a
                    href="tel:+919600831634"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#EAD6BA] bg-[#FFF8EE] px-5 py-2.5 text-xs font-bold text-[#4E230B] hover:border-[#1A66FF] hover:text-[#1A66FF] transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#1A66FF]" aria-hidden="true" />
                    Call +91 96008 31634
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setDeliveryMode(null);
                      setFullName('');
                      setPhone('');
                      setEmail('');
                      setCurrentCity('');
                      setStateName('');
                      setTargetCity('');
                      setBotField('');
                      setAgreed(false);
                    }}
                    className="rounded-full border border-[#EAD6BA] bg-white px-5 py-2.5 text-xs font-bold text-[#4E230B] hover:border-[#1A66FF] cursor-pointer"
                  >
                    Start New Application
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-7">
                <input
                  type="text"
                  name="company_website"
                  value={botField}
                  onChange={(e) => setBotField(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                {errorMsg && (
                  <div
                    role="alert"
                    className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-700"
                  >
                    {errorMsg}
                  </div>
                )}

                {/* 1. Personal Details */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 border-b border-[#F4E3CC] pb-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1A66FF] text-[11px] font-extrabold text-white">
                      1
                    </span>
                    <h3 className="font-[Fredoka] text-lg font-bold text-[#4E230B]">
                      Personal Details
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="fr-name" className="mb-1.5 block text-xs font-extrabold tracking-wide text-[#4E230B]">
                        Full Name<span className="ml-0.5 text-[#1A66FF]">*</span>
                      </label>
                      <div className="relative">
                        <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1A66FF]" aria-hidden="true" />
                        <input
                          id="fr-name"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Your full name"
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="fr-phone" className="mb-1.5 block text-xs font-extrabold tracking-wide text-[#4E230B]">
                        Mobile Number<span className="ml-0.5 text-[#1A66FF]">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1A66FF]" aria-hidden="true" />
                        <input
                          id="fr-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="fr-email" className="mb-1.5 block text-xs font-extrabold tracking-wide text-[#4E230B]">
                        Email Address<span className="ml-0.5 text-[#1A66FF]">*</span>
                      </label>
                      <div className="relative">
                        <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1A66FF]" aria-hidden="true" />
                        <input
                          id="fr-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. Location Details */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 border-b border-[#F4E3CC] pb-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1A66FF] text-[11px] font-extrabold text-white">
                      2
                    </span>
                    <h3 className="font-[Fredoka] text-lg font-bold text-[#4E230B]">
                      Location Details
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="fr-city" className="mb-1.5 block text-xs font-extrabold tracking-wide text-[#4E230B]">
                        City<span className="ml-0.5 text-[#1A66FF]">*</span>
                      </label>
                      <div className="relative">
                        <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1A66FF]" aria-hidden="true" />
                        <input
                          id="fr-city"
                          type="text"
                          required
                          value={currentCity}
                          onChange={(e) => setCurrentCity(e.target.value)}
                          placeholder="Your city"
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="fr-state" className="mb-1.5 block text-xs font-extrabold tracking-wide text-[#4E230B]">
                        State<span className="ml-0.5 text-[#1A66FF]">*</span>
                      </label>
                      <div className="relative">
                        <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1A66FF]" aria-hidden="true" />
                        <input
                          id="fr-state"
                          type="text"
                          required
                          value={stateName}
                          onChange={(e) => setStateName(e.target.value)}
                          placeholder="e.g. Puducherry / Tamil Nadu"
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="fr-target" className="mb-1.5 block text-xs font-extrabold tracking-wide text-[#4E230B]">
                        Preferred Franchise Location<span className="ml-0.5 text-[#1A66FF]">*</span>
                      </label>
                      <div className="relative">
                        <Store className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1A66FF]" aria-hidden="true" />
                        <input
                          id="fr-target"
                          type="text"
                          required
                          value={targetCity}
                          onChange={(e) => setTargetCity(e.target.value)}
                          placeholder="Preferred area / street / city"
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <CustomCheckbox
                  checked={agreed}
                  onChange={(val) => {
                    setAgreed(val);
                    if (val && errorMsg?.toLowerCase().includes('terms')) {
                      setErrorMsg(null);
                    }
                  }}
                  label="I confirm that the details shared are accurate and agree to the Terms & Conditions for Waffle Island franchise enquiries."
                />

                {errorMsg && (
                  <div
                    role="alert"
                    className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-700"
                  >
                    {errorMsg}
                  </div>
                )}

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-tactile inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FBBF24] to-[#F59E0B] px-7 py-3 text-xs font-extrabold text-white shadow-md disabled:opacity-70 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Submit Franchise Enquiry
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Coastal Blue Dessert Ribbon */}
      <div className="bg-gradient-to-r from-[#1A66FF] via-[#0EA5E9] to-[#1A66FF] py-3.5 text-white">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-x-6 gap-y-2 px-5 text-xs font-extrabold uppercase tracking-wider sm:text-sm">
          {MARQUEE_ITEMS.map((item, idx) => (
            <React.Fragment key={item}>
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="hover:text-[#FDE68A] transition-colors cursor-pointer"
              >
                {item}
              </button>
              {idx < MARQUEE_ITEMS.length - 1 && (
                <span className="text-[#FDE68A]" aria-hidden="true">&bull;</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};
