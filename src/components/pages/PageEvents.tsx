import React, { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Loader2,
  MapPin,
  MessageCircle,
  MessageSquare,
  PartyPopper,
  Phone,
  Send,
  User,
  Users,
  UtensilsCrossed,
} from 'lucide-react';
import { CustomCheckbox, SelectDropdown } from '../FormFields';
import { Reveal } from '../Reveal';
import type { PageId } from '../SiteHeader';
import { buildWhatsAppUrl, submitLead } from '../../utils/submitLead';

interface PageEventsProps {
  onNavigate: (page: PageId) => void;
}

const EVENT_TYPES = [
  { value: 'Corporate Event', label: 'Corporate Event', hint: 'Office mixers, launches & team celebrations' },
  { value: 'Birthday Celebration', label: 'Birthday Celebration', hint: 'Live waffles, mini pancakes & brownies' },
  { value: 'Wedding / Engagement', label: 'Wedding / Engagement', hint: 'Custom dessert bar for receptions & sangeet' },
  { value: 'Private Party', label: 'Private Party', hint: 'House gatherings & milestone dinners' },
  { value: 'College Event / Culturals', label: 'College Event / Culturals', hint: 'Campus fests, symposiums & high-volume stalls' },
  { value: 'Others', label: 'Others', hint: 'Tell us more about your occasion below' },
];

const MARQUEE_ITEMS = [
  'Belgian Waffles',
  'Mini Pancakes',
  'Waffle Sundaes',
  'Warm Brownies',
];

const INPUT_CLASS =
  'w-full rounded-2xl border border-[#EAD6BA] bg-[#FFF8EE] py-3 pl-10 pr-4 text-sm font-semibold text-[#4E230B] placeholder:font-medium placeholder:text-[#9C765A] transition-all hover:border-[#1A66FF]/50 hover:bg-white focus:border-[#1A66FF] focus:bg-white focus:ring-4 focus:ring-[#1A66FF]/12 focus:outline-none';

function getLocalTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const PageEvents: React.FC<PageEventsProps> = ({ onNavigate }) => {
  const todayIso = getLocalTodayIso();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [location, setLocation] = useState('');
  const [eventType, setEventType] = useState('');
  const [comments, setComments] = useState('');
  const [botField, setBotField] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deliveryMode, setDeliveryMode] = useState<'webhook' | 'unconfigured' | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !eventDate || !location.trim() || !eventType) {
      setErrorMsg('Please fill in all required fields marked with *.');
      return;
    }
    if (eventDate < getLocalTodayIso()) {
      setErrorMsg('Please choose today or an upcoming future date for your event.');
      return;
    }
    if (!agreed) {
      setErrorMsg('Please agree to the Terms of Service & Privacy Policy checkbox before submitting.');
      return;
    }
    setErrorMsg(null);
    setIsSubmitting(true);

    const result = await submitLead({
      formType: 'events',
      name: name.trim(),
      phone: phone.trim(),
      eventDate,
      location: location.trim(),
      eventType,
      comments: comments.trim(),
      botField,
    });

    setIsSubmitting(false);
    if (!result.ok) {
      setErrorMsg(result.error ?? 'Could not submit your enquiry. Please try again.');
      return;
    }

    setDeliveryMode(result.mode);
    setSubmitted(true);
  };

  return (
    <div>
      <div className="mx-auto w-full max-w-[1440px] px-5 pt-8 pb-10 sm:px-8 lg:px-12">
        {/* Page Header */}
        <header className="text-center max-w-2xl mx-auto">
          <div className="in-fade inline-flex items-center gap-2 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-1 text-xs font-bold text-[#1A66FF] shadow-xs">
            <PartyPopper className="h-3.5 w-3.5" aria-hidden="true" />
            LIVE WAFFLE COUNTERS &bull; PONDICHERRY &amp; NEARBY
          </div>

          <h1 className="in-blur mt-3 font-[Fredoka] text-[clamp(2.4rem,4.8vw,3.8rem)] leading-[0.95] font-bold tracking-tight text-[#4E230B]">
            <span className="block">EVENTS</span>
            <span className="font-script text-[#1A66FF] text-[clamp(2.2rem,4.4vw,3.4rem)]">
              &amp; catering
            </span>
          </h1>
        </header>

        {/* 2-Panel Event Counter Gallery */}
        <Reveal>
          <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="group relative overflow-hidden rounded-3xl border border-[#EAD6BA] bg-[#FFFDF9] shadow-[0_12px_30px_rgba(78,35,11,0.08)]">
              <img
                src="/assets/menu/waffle-20261219T182010Z-1-001/waffle/14.jpg"
                alt="Celebrate With Ferrero waffle crafted fresh for events"
                className="h-72 w-full object-cover sm:h-88 transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#3A1907]/85 via-[#3A1907]/45 to-transparent p-5 text-white">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1A66FF] px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                  Live Waffle Station
                </span>
                <p className="mt-1.5 font-[Fredoka] text-lg font-bold">
                  Freshly Baked On-Site Counters
                </p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-3xl border border-[#EAD6BA] bg-[#FFFDF9] shadow-[0_12px_30px_rgba(78,35,11,0.08)]">
              <img
                src="/assets/menu/Sundaes-20261219T181950Z-1-001/Sundaes/4.jpg"
                alt="Waffle Island signature sundae jars with chocolate drizzle and roasted almonds"
                className="h-72 w-full object-cover sm:h-88 transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#3A1907]/85 via-[#3A1907]/45 to-transparent p-5 text-white">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F59E0B] px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                  100% Pure Veg Menu
                </span>
                <p className="mt-1.5 font-[Fredoka] text-lg font-bold">
                  Waffles, Mini Pancakes, Sundaes &amp; Brownies
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* CELEBRATE with us — Enquiry Section */}
        <section aria-labelledby="celebrate-heading" className="mt-12">
          <Reveal>
            <div className="mx-auto max-w-4xl rounded-[2rem] border border-[#EAD6BA] bg-[#FFFDF9] p-6 shadow-[0_16px_40px_rgba(78,35,11,0.07)] sm:p-10">
              <div className="text-center max-w-xl mx-auto">
                <h2
                  id="celebrate-heading"
                  className="font-[Fredoka] text-3xl font-bold leading-none text-[#4E230B] sm:text-4xl"
                >
                  <span className="block">CELEBRATE</span>
                  <span className="font-script text-[#1A66FF] text-3xl sm:text-4xl">
                    with us
                  </span>
                </h2>
                <p className="mt-3 text-sm font-medium leading-relaxed text-[#6B3A1F]">
                  From weddings and college fests to corporate mixers and birthday parties, give every celebration a freshly baked upgrade—waffles, mini pancakes, sundaes, and warm brownies.
                </p>
              </div>

              {submitted ? (
                <div className="mt-8 rounded-3xl border border-[#BFDBFE] bg-[#EFF6FF] p-6 text-center space-y-3">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#1A66FF]" aria-hidden="true" />
                  <h3 className="font-[Fredoka] text-2xl font-bold text-[#4E230B]">
                    Event Enquiry Received!
                  </h3>
                  <p className="mx-auto max-w-md text-sm text-[#5C361E]">
                    Thank you, <strong>{name}</strong>. Our Pondicherry Events team has noted your{' '}
                    <strong>{eventType}</strong> in <strong>{location}</strong> on{' '}
                    <strong>{eventDate}</strong> and will reach out at <strong>{phone}</strong>.
                  </p>
                  {deliveryMode === 'unconfigured' && (
                    <p className="mx-auto max-w-md rounded-xl border border-amber-200 bg-amber-50 px-3 py-1.5 text-[11px] font-semibold text-amber-800">
                      Preview mode: add <code>VITE_LEAD_WEBHOOK_URL</code> in <code>.env</code> to log rows directly to Google Sheets.
                    </p>
                  )}
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={buildWhatsAppUrl({
                        formType: 'events',
                        name: name.trim(),
                        phone: phone.trim(),
                        eventDate,
                        location: location.trim(),
                        eventType,
                        comments: comments.trim(),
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
                        setName('');
                        setPhone('');
                        setEventDate('');
                        setLocation('');
                        setEventType('');
                        setComments('');
                        setBotField('');
                        setAgreed(false);
                      }}
                      className="rounded-full border border-[#EAD6BA] bg-white px-5 py-2.5 text-xs font-bold text-[#4E230B] hover:border-[#1A66FF] cursor-pointer"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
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

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="ev-name" className="mb-1.5 block text-xs font-extrabold tracking-wide text-[#4E230B]">
                        Full Name<span className="ml-0.5 text-[#1A66FF]">*</span>
                      </label>
                      <div className="relative">
                        <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1A66FF]" aria-hidden="true" />
                        <input
                          id="ev-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="ev-phone" className="mb-1.5 block text-xs font-extrabold tracking-wide text-[#4E230B]">
                        Contact Number<span className="ml-0.5 text-[#1A66FF]">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1A66FF]" aria-hidden="true" />
                        <input
                          id="ev-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="ev-date" className="mb-1.5 block text-xs font-extrabold tracking-wide text-[#4E230B]">
                        Date of the Event<span className="ml-0.5 text-[#1A66FF]">*</span>
                      </label>
                      <div className="relative">
                        <Calendar
                          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1A66FF]"
                          aria-hidden="true"
                        />
                        <input
                          id="ev-date"
                          type="date"
                          required
                          min={todayIso}
                          value={eventDate}
                          onChange={(e) => setEventDate(e.target.value)}
                          className={`${INPUT_CLASS} ${!eventDate ? 'text-[#9C765A]' : 'text-[#4E230B]'}`}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="ev-location" className="mb-1.5 block text-xs font-extrabold tracking-wide text-[#4E230B]">
                        Location / City<span className="ml-0.5 text-[#1A66FF]">*</span>
                      </label>
                      <div className="relative">
                        <MapPin
                          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1A66FF]"
                          aria-hidden="true"
                        />
                        <input
                          id="ev-location"
                          type="text"
                          required
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          placeholder="e.g. White Town, Pondicherry"
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>
                  </div>

                  <SelectDropdown
                    label="Type of Event"
                    required
                    value={eventType}
                    onChange={setEventType}
                    options={EVENT_TYPES}
                    placeholder="Choose your celebration style"
                    icon={<PartyPopper className="h-4 w-4" aria-hidden="true" />}
                  />

                  <div>
                    <label htmlFor="ev-comments" className="mb-1.5 block text-xs font-extrabold tracking-wide text-[#4E230B]">
                      Comments &amp; Guest Count
                    </label>
                    <div className="relative">
                      <MessageSquare className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#1A66FF]" aria-hidden="true" />
                      <textarea
                        id="ev-comments"
                        rows={4}
                        value={comments}
                        onChange={(e) => setComments(e.target.value)}
                        placeholder="Estimated guest count, preferred flavors, counter setup notes..."
                        className="w-full rounded-2xl border border-[#EAD6BA] bg-[#FFF8EE] py-3 pl-10 pr-4 text-sm font-semibold text-[#4E230B] placeholder:font-medium placeholder:text-[#9C765A] transition-all hover:border-[#1A66FF]/50 hover:bg-white focus:border-[#1A66FF] focus:bg-white focus:ring-4 focus:ring-[#1A66FF]/12 focus:outline-none"
                      />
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
                    label="You agree to our Terms of Service and that you have read our Privacy Policy for event catering enquiries."
                  />

                  {errorMsg && (
                    <div
                      role="alert"
                      className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-700"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <div className="pt-2 text-center">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-tactile inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#1A66FF] to-[#2563EB] px-8 py-3.5 text-sm font-extrabold text-white shadow-[0_10px_24px_rgba(26,102,255,0.28)] disabled:opacity-70 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          Sending Enquiry...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" aria-hidden="true" />
                          Enquire Now
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </section>

        {/* Event Package Highlights */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { icon: Users, title: 'Custom Guest Counts', desc: 'Scalable live counters for 50 to 1,000+ guests across Pondicherry & ECR.' },
            { icon: UtensilsCrossed, title: 'Custom Menu Spread', desc: 'Pair signature waffles, mini pancakes, brownies & chilled thickshakes.' },
            { icon: MapPin, title: 'Full On-Site Setup', desc: 'Trained waffle chefs, irons, and servingware managed end-to-end.' },
          ].map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="flex items-start gap-3.5 rounded-3xl border border-[#EAD6BA] bg-[#FFFDF9] p-5 shadow-xs"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#1A66FF]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-[Fredoka] text-base font-bold text-[#4E230B]">{feat.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#6B3A1F]">{feat.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Coastal Blue Dessert Ribbon */}
      <div className="mt-6 bg-gradient-to-r from-[#1A66FF] via-[#0EA5E9] to-[#1A66FF] py-3.5 text-white">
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
