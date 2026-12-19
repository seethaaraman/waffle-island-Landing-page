import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Globe,
  GraduationCap,
  IndianRupee,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Store,
  TrendingUp,
  User,
} from 'lucide-react';
import { CustomCheckbox, SelectDropdown } from '../FormFields';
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
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deliveryMode, setDeliveryMode] = useState<'webhook' | 'unconfigured' | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Step 1
  const [operatorRole, setOperatorRole] = useState('');
  const [involvement, setInvolvement] = useState('');
  const [socialUrl, setSocialUrl] = useState('');
  const [education, setEducation] = useState('');
  const [hospitalityExp, setHospitalityExp] = useState('');
  const [priorFranchise, setPriorFranchise] = useState('');
  const [businessCareer, setBusinessCareer] = useState('');
  const [annualIncome, setAnnualIncome] = useState('');

  // Step 2
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [currentCity, setCurrentCity] = useState('');

  // Step 3
  const [targetCity, setTargetCity] = useState('');
  const [storeFormat, setStoreFormat] = useState('');
  const [propertyStatus, setPropertyStatus] = useState('');
  const [spaceArea, setSpaceArea] = useState('');

  // Step 4
  const [timeline, setTimeline] = useState('');
  const [notes, setNotes] = useState('');
  const [botField, setBotField] = useState('');
  const [agreed, setAgreed] = useState(false);

  const handleNext = () => {
    setErrorMsg(null);
    if (step === 1 && (!operatorRole || !education || !priorFranchise || !annualIncome)) {
      setErrorMsg('Please complete the required Step 1 selections marked with *.');
      return;
    }
    if (step === 2 && (!fullName.trim() || !email.trim() || !phone.trim() || !currentCity.trim())) {
      setErrorMsg('Please enter your name, email, phone, and current city.');
      return;
    }
    if (step === 3 && (!targetCity.trim() || !storeFormat || !propertyStatus)) {
      setErrorMsg('Please select your preferred territory, format, and space status.');
      return;
    }
    if (step < 4) {
      setStep((s) => (s + 1) as 1 | 2 | 3 | 4);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!timeline || !agreed) {
      setErrorMsg('Please select a launch timeline and confirm your enquiry details.');
      return;
    }
    setErrorMsg(null);
    setIsSubmitting(true);

    const result = await submitLead({
      formType: 'franchise',
      operatorRole,
      involvement: involvement.trim(),
      socialUrl: socialUrl.trim(),
      education,
      hospitalityExp: hospitalityExp.trim(),
      priorFranchise,
      businessCareer: businessCareer.trim(),
      annualIncome,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      currentCity: currentCity.trim(),
      targetCity: targetCity.trim(),
      storeFormat,
      propertyStatus,
      spaceArea: spaceArea.trim(),
      timeline,
      notes: notes.trim(),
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

          <h1 className="in-blur mt-3 font-[Fredoka] text-[clamp(2.2rem,4.5vw,3.5rem)] leading-[0.98] font-bold tracking-tight text-[#4E230B]">
            <span className="block">OWN A</span>
            <span className="font-script text-[#1A66FF] text-[clamp(2rem,4.2vw,3.2rem)]">
              waffle island franchise
            </span>
          </h1>
        </header>

        <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Why Partner With Waffle Island */}
          <div className="lg:col-span-7 space-y-5">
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

          {/* Right: Real Branded Waffle Island Photo */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative w-full rounded-[2rem] border border-[#EAD6BA] bg-gradient-to-b from-[#E3F6FF] via-[#FFFDF9] to-[#FFF4E0] p-6 shadow-[0_14px_36px_rgba(78,35,11,0.08)]">
              <img
                src="/assets/menu/Sundaes-20261219T181950Z-1-001/Sundaes/4.jpg"
                alt="Waffle Island signature sundae jar served fresh in-cafe"
                className="aspect-[4/3] w-full rounded-2xl object-cover shadow-xs"
              />
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-3 text-xs font-bold text-[#4E230B]">
                <span>ROCO Model &bull; Store &amp; Café Formats</span>
                <span className="rounded-full bg-[#1A66FF] px-3 py-1 text-[11px] font-extrabold text-white">
                  100% Pure Veg
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Compact Investment Models + 4 Simple Steps */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
          {/* 2 Investment Models */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-2">
            {INVESTMENT_MODELS.map((model) => (
              <div
                key={model.name}
                className="flex flex-col justify-center rounded-3xl border border-[#EAD6BA] bg-[#FFFDF9] p-5 sm:p-6 shadow-xs"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-[Fredoka] text-lg font-bold text-[#4E230B]">
                    {model.name}
                  </h3>
                  <span className="rounded-full bg-[#EFF6FF] px-3 py-1 font-[Fredoka] text-sm font-bold text-[#1A66FF]">
                    {model.range}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] font-semibold text-[#8A5A3C]">
                  {model.note}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {model.highlights.map((hl) => (
                    <span
                      key={hl}
                      className="inline-flex items-center gap-1 rounded-full border border-[#EAD6BA]/75 bg-[#FFF8EE] px-2.5 py-0.5 text-[11px] font-semibold text-[#6B3A1F]"
                    >
                      <Check className="h-3 w-3 text-[#1A66FF]" aria-hidden="true" />
                      {hl}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* 4 Simple Steps to Partner */}
          <div className="lg:col-span-7 rounded-3xl border border-[#EAD6BA] bg-[#FFFDF9] p-5 sm:p-6 shadow-xs flex flex-col justify-between">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#1A66FF]">
                How to Get Started
              </span>
              <h3 className="mt-1 font-[Fredoka] text-xl font-bold text-[#4E230B] sm:text-2xl">
                4 Simple Steps to Your Waffle Island Outlet
              </h3>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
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
        </div>
        <p className="mt-2.5 px-1 text-[11px] font-medium text-[#7C5438]">
          *Investment may vary based on location, size &amp; setup.
        </p>
      </section>

      {/* SECTION 2: APPLY FOR franchise (4-Step Form Band) */}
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
              Fill in your details and our franchise team will connect with you soon.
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
                  Thank you, <strong>{fullName}</strong>. We received your interest for a{' '}
                  <strong>{storeFormat}</strong> in <strong>{targetCity}</strong> and will contact you at{' '}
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
                      operatorRole,
                      involvement: involvement.trim(),
                      socialUrl: socialUrl.trim(),
                      education,
                      hospitalityExp: hospitalityExp.trim(),
                      priorFranchise,
                      businessCareer: businessCareer.trim(),
                      annualIncome,
                      fullName: fullName.trim(),
                      email: email.trim(),
                      phone: phone.trim(),
                      currentCity: currentCity.trim(),
                      targetCity: targetCity.trim(),
                      storeFormat,
                      propertyStatus,
                      spaceArea: spaceArea.trim(),
                      timeline,
                      notes: notes.trim(),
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
                      setStep(1);
                      setOperatorRole('');
                      setInvolvement('');
                      setSocialUrl('');
                      setEducation('');
                      setHospitalityExp('');
                      setPriorFranchise('');
                      setBusinessCareer('');
                      setAnnualIncome('');
                      setFullName('');
                      setEmail('');
                      setPhone('');
                      setCurrentCity('');
                      setTargetCity('');
                      setStoreFormat('');
                      setPropertyStatus('');
                      setSpaceArea('');
                      setTimeline('');
                      setNotes('');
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
              <form onSubmit={handleSubmit} noValidate>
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
                {/* Step Progress Pills + Bar */}
                <div className="mb-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[#4E230B]">
                    <span>Step {step} of 4</span>
                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3, 4].map((num) => (
                        <span
                          key={num}
                          className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-extrabold transition-colors ${num <= step
                              ? 'bg-[#1A66FF] text-white'
                              : 'bg-[#F4E3CC] text-[#7C5438]'
                            }`}
                        >
                          {num}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#F4E3CC]">
                    <div
                      className="h-full rounded-full bg-[#1A66FF] transition-all duration-300"
                      style={{ width: `${(step / 4) * 100}%` }}
                    />
                  </div>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="mb-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-700"
                  >
                    {errorMsg}
                  </div>
                )}

                {step === 1 && (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <SelectDropdown
                      label="Who will run the outlet day-to-day?"
                      required
                      value={operatorRole}
                      onChange={setOperatorRole}
                      options={[
                        { value: 'Applicant', label: 'Applicant', hint: 'Hands-on owner operator' },
                        { value: 'Hired Manager', label: 'Hired Manager', hint: 'Managed via dedicated store lead' },
                        { value: "Applicant's Relative", label: "Applicant's Relative", hint: 'Family-managed outlet' },
                      ]}
                      placeholder="Select operator role"
                      icon={<User className="h-4 w-4" aria-hidden="true" />}
                    />

                    <div>
                      <label htmlFor="fr-inv" className="mb-1.5 block text-xs font-extrabold tracking-wide text-[#4E230B]">
                        Your Involvement / Duties
                      </label>
                      <div className="relative">
                        <Briefcase className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1A66FF]" aria-hidden="true" />
                        <input
                          id="fr-inv"
                          type="text"
                          value={involvement}
                          onChange={(e) => setInvolvement(e.target.value)}
                          placeholder="e.g. Operations & Oversight"
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="fr-soc" className="mb-1.5 block text-xs font-extrabold tracking-wide text-[#4E230B]">
                        LinkedIn / Instagram Profile
                      </label>
                      <div className="relative">
                        <Globe className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1A66FF]" aria-hidden="true" />
                        <input
                          id="fr-soc"
                          type="text"
                          value={socialUrl}
                          onChange={(e) => setSocialUrl(e.target.value)}
                          placeholder="https://linkedin.com/in/..."
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>

                    <SelectDropdown
                      label="Education"
                      required
                      value={education}
                      onChange={setEducation}
                      options={['Graduation', 'Post Graduation', 'Others']}
                      placeholder="Select qualification"
                      icon={<GraduationCap className="h-4 w-4" aria-hidden="true" />}
                    />

                    <div>
                      <label htmlFor="fr-hosp" className="mb-1.5 block text-xs font-extrabold tracking-wide text-[#4E230B]">
                        Hospitality / F&amp;B Experience
                      </label>
                      <div className="relative">
                        <Store className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1A66FF]" aria-hidden="true" />
                        <input
                          id="fr-hosp"
                          type="text"
                          value={hospitalityExp}
                          onChange={(e) => setHospitalityExp(e.target.value)}
                          placeholder="Years or café background (if any)"
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>

                    <SelectDropdown
                      label="Owned a franchise or business before?"
                      required
                      value={priorFranchise}
                      onChange={setPriorFranchise}
                      options={[
                        { value: 'Yes', label: 'Yes', hint: 'Prior business or franchise experience' },
                        { value: 'No', label: 'No', hint: 'First-time franchise founder' },
                      ]}
                      placeholder="Select Yes or No"
                      icon={<Building2 className="h-4 w-4" aria-hidden="true" />}
                    />

                    <div>
                      <label htmlFor="fr-career" className="mb-1.5 block text-xs font-extrabold tracking-wide text-[#4E230B]">
                        Business Career Summary
                      </label>
                      <div className="relative">
                        <Briefcase className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1A66FF]" aria-hidden="true" />
                        <input
                          id="fr-career"
                          type="text"
                          value={businessCareer}
                          onChange={(e) => setBusinessCareer(e.target.value)}
                          placeholder="Period, firm & position"
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>

                    <SelectDropdown
                      label="Annual Income Bracket"
                      required
                      value={annualIncome}
                      onChange={setAnnualIncome}
                      options={[
                        'Below Rs 10 Lakhs',
                        'Rs 10 Lakhs to 25 Lakhs',
                        'Above Rs 25 Lakhs',
                      ]}
                      placeholder="Select annual income range"
                      icon={<IndianRupee className="h-4 w-4" aria-hidden="true" />}
                    />
                  </div>
                )}

                {step === 2 && (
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
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Full Name*"
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="fr-email" className="mb-1.5 block text-xs font-extrabold tracking-wide text-[#4E230B]">
                        Email Address<span className="ml-0.5 text-[#1A66FF]">*</span>
                      </label>
                      <div className="relative">
                        <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1A66FF]" aria-hidden="true" />
                        <input
                          id="fr-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Email Address*"
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="fr-phone" className="mb-1.5 block text-xs font-extrabold tracking-wide text-[#4E230B]">
                        Mobile / WhatsApp Number<span className="ml-0.5 text-[#1A66FF]">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1A66FF]" aria-hidden="true" />
                        <input
                          id="fr-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="Mobile / WhatsApp Number*"
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="fr-city" className="mb-1.5 block text-xs font-extrabold tracking-wide text-[#4E230B]">
                        Current City<span className="ml-0.5 text-[#1A66FF]">*</span>
                      </label>
                      <div className="relative">
                        <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1A66FF]" aria-hidden="true" />
                        <input
                          id="fr-city"
                          type="text"
                          value={currentCity}
                          onChange={(e) => setCurrentCity(e.target.value)}
                          placeholder="Current City*"
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="fr-target" className="mb-1.5 block text-xs font-extrabold tracking-wide text-[#4E230B]">
                        Preferred City / Locality<span className="ml-0.5 text-[#1A66FF]">*</span>
                      </label>
                      <div className="relative">
                        <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1A66FF]" aria-hidden="true" />
                        <input
                          id="fr-target"
                          type="text"
                          value={targetCity}
                          onChange={(e) => setTargetCity(e.target.value)}
                          placeholder="Preferred City / Locality for Outlet*"
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>

                    <SelectDropdown
                      label="Preferred Store Format"
                      required
                      value={storeFormat}
                      onChange={setStoreFormat}
                      options={[
                        {
                          value: 'Store Format (₹10–₹15 Lakhs*)',
                          label: 'Store Format (₹10–₹15 Lakhs*)',
                          hint: 'Compact setup for high-footfall areas',
                        },
                        {
                          value: 'Premium Café Concept (₹20–₹30 Lakhs*)',
                          label: 'Premium Café Concept (₹20–₹30 Lakhs*)',
                          hint: 'More seating & premium café ambience',
                        },
                        {
                          value: 'Still Deciding — Guide Me',
                          label: 'Still Deciding — Guide Me',
                          hint: 'Discuss both Store & Café models on call',
                        },
                      ]}
                      placeholder="Choose store format"
                      icon={<Store className="h-4 w-4" aria-hidden="true" />}
                    />

                    <SelectDropdown
                      label="Property Status"
                      required
                      value={propertyStatus}
                      onChange={setPropertyStatus}
                      options={[
                        { value: 'Yes - Owned', label: 'Yes — Owned' },
                        { value: 'Yes - Leased', label: 'Yes — Leased / Identified' },
                        { value: 'Still Scouting', label: 'Still Scouting' },
                      ]}
                      placeholder="Do you have commercial space?"
                      icon={<Building2 className="h-4 w-4" aria-hidden="true" />}
                    />

                    <div>
                      <label htmlFor="fr-area" className="mb-1.5 block text-xs font-extrabold tracking-wide text-[#4E230B]">
                        Approximate Area (sq. ft.)
                      </label>
                      <div className="relative">
                        <Building2 className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1A66FF]" aria-hidden="true" />
                        <input
                          id="fr-area"
                          type="text"
                          value={spaceArea}
                          onChange={(e) => setSpaceArea(e.target.value)}
                          placeholder="e.g. 150 - 350 sq. ft."
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div className="space-y-4">
                    <SelectDropdown
                      label="Expected Launch Timeline"
                      required
                      value={timeline}
                      onChange={setTimeline}
                      options={[
                        { value: 'Immediate (1-2 months)', label: 'Immediate (1–2 months)', hint: 'Ready to begin setup right away' },
                        { value: '3-6 months', label: '3–6 months', hint: 'Evaluating territory & site' },
                        { value: 'Exploring', label: 'Just Exploring', hint: 'Gathering franchise details' },
                      ]}
                      placeholder="Select launch timeline"
                      icon={<Clock className="h-4 w-4" aria-hidden="true" />}
                    />

                    <div>
                      <label htmlFor="fr-notes" className="mb-1.5 block text-xs font-extrabold tracking-wide text-[#4E230B]">
                        Additional Notes
                      </label>
                      <textarea
                        id="fr-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Any questions or notes for our franchise team?"
                        className="w-full rounded-2xl border border-[#EAD6BA] bg-[#FFF8EE] px-4 py-3 text-sm font-semibold text-[#4E230B] placeholder:font-medium placeholder:text-[#9C765A] transition-all hover:border-[#1A66FF]/50 hover:bg-white focus:border-[#1A66FF] focus:bg-white focus:ring-4 focus:ring-[#1A66FF]/12 focus:outline-none"
                      />
                    </div>

                    <CustomCheckbox
                      checked={agreed}
                      onChange={setAgreed}
                      label="I confirm that the details shared are accurate and consent to Waffle Island contacting me regarding franchise opportunities."
                    />
                  </div>
                )}

                <div className="mt-6 flex items-center justify-between gap-3">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={() => {
                        setErrorMsg(null);
                        setStep((s) => (s - 1) as 1 | 2 | 3 | 4);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#EAD6BA] bg-white px-5 py-2.5 text-xs font-bold text-[#4E230B] hover:border-[#1A66FF] cursor-pointer"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      Back
                    </button>
                  ) : (
                    <span />
                  )}

                  {step < 4 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="btn-tactile inline-flex items-center gap-2 rounded-full bg-[#1A66FF] px-6 py-2.5 text-xs font-extrabold text-white shadow-sm cursor-pointer"
                    >
                      Save &amp; Next
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-tactile inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FBBF24] to-[#F59E0B] px-7 py-2.5 text-xs font-extrabold text-white shadow-md disabled:opacity-70 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Submit Application
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  )}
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
