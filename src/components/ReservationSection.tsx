import { useMemo, useRef, useState, type FormEvent } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Calendar, Check, Clock, MessageCircle, Users } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurant';
import { MagneticButton } from './MagneticButton';
import {
  EditorialReveal,
  KanjiWatermark,
  MaskedTextReveal,
  ParallaxTextDrift,
} from './ParallaxPrimitives';

interface ReservationFormState {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  seating: 'Hinoki Counter' | 'Private Dining Room';
  notes: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  date?: string;
  time?: string;
}

function getDefaultTomorrow(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split('T')[0];
}

export function ReservationSection() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const minDate = useMemo(() => new Date().toISOString().split('T')[0], []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
  });
  const formParallaxY = useTransform(smoothScroll, [0, 1], [20, -14]);

  const [form, setForm] = useState<ReservationFormState>({
    name: '',
    email: '',
    phone: '',
    date: getDefaultTomorrow(),
    time: RESTAURANT_INFO.seatings[1],
    guests: '2',
    seating: 'Hinoki Counter',
    notes: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmation, setConfirmation] = useState<{
    reference: string;
    snapshot: ReservationFormState;
  } | null>(null);

  const whatsappUrl = useMemo(() => {
    const active = confirmation?.snapshot ?? form;
    const messageLines = [
      'Hello KŌI Concierge,',
      'I would like to request a reservation:',
      `• Guests: ${active.guests}`,
      `• Date: ${active.date || 'Flexible'}`,
      `• Seating: ${active.time} (${active.seating})`,
      active.name ? `• Name: ${active.name}` : '',
      active.notes ? `• Dietary Notes: ${active.notes}` : '',
      confirmation ? `• Reference: ${confirmation.reference}` : '',
    ].filter(Boolean);

    return `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
      messageLines.join('\n')
    )}`;
  }, [confirmation, form]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please provide a valid email address.';
    }
    if (!/^[+\d\s()-]{7,}$/.test(form.phone.trim())) {
      next.phone = 'Please enter a valid contact number.';
    }
    if (!form.date) {
      next.date = 'Please select a preferred date.';
    } else if (form.date < minDate) {
      next.date = 'Please select today or a future date.';
    }
    if (!form.time) {
      next.time = 'Please choose a seating time.';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const code = `KOI-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmation({
      reference: code,
      snapshot: { ...form },
    });
  };

  const handleReset = () => {
    setConfirmation(null);
    setErrors({});
  };

  const updateField = <K extends keyof ReservationFormState>(
    key: K,
    value: ReservationFormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (key in errors) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  return (
    <section
      id="reservations"
      ref={sectionRef}
      className="relative bg-gradient-to-b from-[#0E0D0C] via-[#151312] to-[#0C0B0A] py-24 md:py-32 lg:py-40 overflow-hidden"
    >
      <KanjiWatermark
        character="席"
        drift={30}
        className="hidden md:block absolute -left-6 bottom-12 text-[18rem] lg:text-[22rem] text-[#F3EDE4]/[0.022] z-0"
      />
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left Column: Seating Notes & WhatsApp Concierge */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <ParallaxTextDrift offset={12}>
              <div className="flex items-center gap-4 mb-5">
                <span className="h-px w-8 bg-[#C5A267]/75" aria-hidden="true" />
                <p className="text-xs md:text-[13px] tracking-[0.2em] text-[#C5A267]">
                  Reservations
                </p>
              </div>
              <h2 className="font-editorial-serif font-normal text-[#F3EDE4] text-[clamp(2.35rem,4.2vw,3.75rem)] leading-[1.06] tracking-[-0.015em]">
                <MaskedTextReveal
                  delay={0.08}
                  lines={[
                    'An Intimate Table',
                    <span className="italic">Awaits.</span>,
                  ]}
                />
              </h2>
            </ParallaxTextDrift>
            <p className="mt-6 text-[15.5px] leading-[1.78] text-[#B4ABA0] max-w-md">
              To preserve the quiet cadence of each omakase progression, our counter
              accommodates ten guests per seating. Private dining is available for
              parties of up to six.
            </p>

            {/* Hours Summary */}
            <div className="mt-10 pt-8 border-t border-[#F3EDE4]/12 space-y-3.5">
              {RESTAURANT_INFO.hours.map((row) => (
                <div
                  key={row.label}
                  className="flex items-baseline justify-between gap-4 text-sm"
                >
                  <span className="text-[#B4ABA0]">{row.label}</span>
                  <span className="text-[#F3EDE4] tabular-nums whitespace-nowrap">
                    {row.time}
                  </span>
                </div>
              ))}
            </div>

            {/* Direct WhatsApp Concierge */}
            <div className="mt-10 pt-8 border-t border-[#F3EDE4]/12">
              <p className="text-xs tracking-[0.16em] text-[#C5A267] mb-2">
                Direct Concierge · Demo Preview
              </p>
              <p className="text-sm text-[#B4ABA0] leading-[1.72] mb-5">
                In a live deployment, guests can message the concierge directly via
                WhatsApp. This concept link prepares a sample draft message only.
              </p>
              <MagneticButton strength={0.26} maxOffset={9}>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-silk btn-silk-outline inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 text-[12.5px] tracking-[0.1em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A267]"
                >
                  <MessageCircle className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
                  <span>Preview WhatsApp Draft</span>
                </a>
              </MagneticButton>
              <p className="mt-3 text-xs text-[#B4ABA0]/75 tabular-nums">
                Demo WhatsApp placeholder: {RESTAURANT_INFO.phoneDisplay}
              </p>
            </div>
          </motion.div>

          {/* Right Column: Interactive Validated Reservation Form */}
          <motion.div
            style={prefersReducedMotion ? undefined : { y: formParallaxY }}
            className="lg:col-span-7 will-change-transform"
          >
            <EditorialReveal
              delay={0.1}
              y={24}
              className="bg-[#0E0D0C] border border-[#F3EDE4]/12 p-7 sm:p-10 md:p-12"
            >
            <AnimatePresence mode="wait">
              {confirmation ? (
                <motion.div
                  key="reservation-confirmed"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="py-4"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center border border-[#C5A267]/60 text-[#C5A267] mb-6">
                    <Check className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
                  </div>
                  <p className="text-xs tracking-[0.18em] text-[#C5A267]">
                    Demo Inquiry Draft · Not Confirmed
                  </p>
                  <h3 className="mt-2 font-editorial-serif text-3xl sm:text-4xl text-[#F3EDE4] font-normal">
                    No reservation has been booked.
                  </h3>
                  <p className="mt-4 text-sm leading-[1.7] text-[#B4ABA0] max-w-lg">
                    KŌI is a fictional restaurant concept with no live booking backend.
                    Your sample inquiry for{' '}
                    <span className="text-[#F3EDE4]">{confirmation.snapshot.name}</span>{' '}
                    was validated locally for preview only—nothing has been sent or confirmed.
                  </p>

                  <dl className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-b border-[#F3EDE4]/12 py-6">
                    <div>
                      <dt className="text-xs text-[#B4ABA0]">Reference</dt>
                      <dd className="mt-1 font-serif text-lg text-[#C5A267] tabular-nums">
                        {confirmation.reference}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#B4ABA0]">Date</dt>
                      <dd className="mt-1 text-sm text-[#F3EDE4] tabular-nums">
                        {confirmation.snapshot.date}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#B4ABA0]">Seating</dt>
                      <dd className="mt-1 text-sm text-[#F3EDE4] tabular-nums">
                        {confirmation.snapshot.time}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#B4ABA0]">Guests</dt>
                      <dd className="mt-1 text-sm text-[#F3EDE4] tabular-nums">
                        {confirmation.snapshot.guests} · {confirmation.snapshot.seating}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <MagneticButton strength={0.26} maxOffset={9}>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-silk btn-silk-burgundy inline-flex items-center justify-center gap-2 min-h-[46px] px-7 py-3 text-[12.5px] tracking-[0.08em] transition-colors"
                      >
                        <MessageCircle className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
                        <span>Preview WhatsApp Draft</span>
                      </a>
                    </MagneticButton>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="min-h-[46px] border border-[#F3EDE4]/20 hover:border-[#C5A267] px-6 py-3 text-[13px] tracking-[0.06em] text-[#F3EDE4] transition-colors"
                    >
                      Make Another Request
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="reservation-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-7"
                >
                  {/* Seating Preference Toggle */}
                  <div>
                    <span
                      id="res-seating-label"
                      className="block text-xs tracking-[0.14em] text-[#B4ABA0] mb-3"
                    >
                      Seating Preference
                    </span>
                    <div
                      role="group"
                      aria-labelledby="res-seating-label"
                      className="grid grid-cols-2 border border-[#F3EDE4]/15"
                    >
                      {(['Hinoki Counter', 'Private Dining Room'] as const).map(
                        (option) => {
                          const selected = form.seating === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => updateField('seating', option)}
                              className={`min-h-[46px] px-4 py-2.5 text-xs sm:text-[13px] tracking-[0.04em] transition-colors ${
                                selected
                                  ? 'bg-[#6E2431] text-[#F3EDE4]'
                                  : 'bg-transparent text-[#B4ABA0] hover:text-[#F3EDE4]'
                              }`}
                            >
                              {option}
                            </button>
                          );
                        }
                      )}
                    </div>
                  </div>

                  {/* Date / Guests / Time Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="res-date"
                        className="flex items-center gap-2 text-xs tracking-[0.12em] text-[#B4ABA0] mb-2"
                      >
                        <Calendar className="w-3.5 h-3.5 text-[#C5A267]" aria-hidden="true" />
                        <span>Date</span>
                      </label>
                      <input
                        id="res-date"
                        type="date"
                        min={minDate}
                        value={form.date}
                        onChange={(e) => updateField('date', e.target.value)}
                        className="w-full min-h-[46px] bg-transparent border-b border-[#F3EDE4]/25 focus:border-[#C5A267] py-2.5 text-sm text-[#F3EDE4] tabular-nums focus:outline-none transition-colors"
                      />
                      {errors.date && (
                        <p role="alert" className="mt-1.5 text-xs text-[#E48B96]">
                          {errors.date}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="res-guests"
                        className="flex items-center gap-2 text-xs tracking-[0.12em] text-[#B4ABA0] mb-2"
                      >
                        <Users className="w-3.5 h-3.5 text-[#C5A267]" aria-hidden="true" />
                        <span>Guests</span>
                      </label>
                      <select
                        id="res-guests"
                        value={form.guests}
                        onChange={(e) => updateField('guests', e.target.value)}
                        className="w-full min-h-[46px] bg-[#0E0D0C] border-b border-[#F3EDE4]/25 focus:border-[#C5A267] py-2.5 text-sm text-[#F3EDE4] tabular-nums focus:outline-none transition-colors"
                      >
                        {[1, 2, 3, 4, 5, 6].map((num) => (
                          <option key={num} value={String(num)}>
                            {num} {num === 1 ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Seating Time Chips */}
                  <div>
                    <span
                      id="res-time-label"
                      className="flex items-center gap-2 text-xs tracking-[0.12em] text-[#B4ABA0] mb-3"
                    >
                      <Clock className="w-3.5 h-3.5 text-[#C5A267]" aria-hidden="true" />
                      <span>Preferred Seating Time</span>
                    </span>
                    <div
                      role="group"
                      aria-labelledby="res-time-label"
                      className="flex flex-wrap gap-2.5"
                    >
                      {RESTAURANT_INFO.seatings.map((slot) => {
                        const active = form.time === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            aria-pressed={active}
                            onClick={() => updateField('time', slot)}
                            className={`min-h-[42px] px-4 py-2 text-xs tracking-[0.04em] tabular-nums border transition-colors ${
                              active
                                ? 'border-[#C5A267] bg-[#C5A267]/12 text-[#F3EDE4]'
                                : 'border-[#F3EDE4]/18 text-[#B4ABA0] hover:border-[#F3EDE4]/40 hover:text-[#F3EDE4]'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                    {errors.time && (
                      <p role="alert" className="mt-1.5 text-xs text-[#E48B96]">
                        {errors.time}
                      </p>
                    )}
                  </div>

                  {/* Guest Contact Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="res-name"
                        className="block text-xs tracking-[0.12em] text-[#B4ABA0] mb-2"
                      >
                        Full Name
                      </label>
                      <input
                        id="res-name"
                        type="text"
                        placeholder="Aiko Watanabe"
                        value={form.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        className="w-full min-h-[46px] bg-transparent border-b border-[#F3EDE4]/25 focus:border-[#C5A267] py-2.5 text-sm text-[#F3EDE4] placeholder:text-[#7D756C] focus:outline-none transition-colors"
                      />
                      {errors.name && (
                        <p role="alert" className="mt-1.5 text-xs text-[#E48B96]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="res-phone"
                        className="block text-xs tracking-[0.12em] text-[#B4ABA0] mb-2"
                      >
                        Telephone
                      </label>
                      <input
                        id="res-phone"
                        type="tel"
                        placeholder="+1 (555) 234-5678"
                        value={form.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        className="w-full min-h-[46px] bg-transparent border-b border-[#F3EDE4]/25 focus:border-[#C5A267] py-2.5 text-sm text-[#F3EDE4] placeholder:text-[#7D756C] tabular-nums focus:outline-none transition-colors"
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-1.5 text-xs text-[#E48B96]">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="res-email"
                      className="block text-xs tracking-[0.12em] text-[#B4ABA0] mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="res-email"
                      type="email"
                      placeholder="guest@domain.com"
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      className="w-full min-h-[46px] bg-transparent border-b border-[#F3EDE4]/25 focus:border-[#C5A267] py-2.5 text-sm text-[#F3EDE4] placeholder:text-[#7D756C] focus:outline-none transition-colors"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-xs text-[#E48B96]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="res-notes"
                      className="block text-xs tracking-[0.12em] text-[#B4ABA0] mb-2"
                    >
                      Dietary Notes or Occasion (Optional)
                    </label>
                    <textarea
                      id="res-notes"
                      rows={2}
                      placeholder="Allergies, celebrations, or sake preferences..."
                      value={form.notes}
                      onChange={(e) => updateField('notes', e.target.value)}
                      className="w-full bg-transparent border-b border-[#F3EDE4]/25 focus:border-[#C5A267] py-2.5 text-sm text-[#F3EDE4] placeholder:text-[#7D756C] focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <MagneticButton strength={0.26} maxOffset={9}>
                      <button
                        type="submit"
                        className="btn-silk btn-silk-burgundy min-h-[50px] px-10 py-3.5 text-[12.5px] tracking-[0.12em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A267]"
                      >
                        Request Reservation
                      </button>
                    </MagneticButton>
                    <span className="text-xs text-[#B4ABA0]/80">
                      Demo form only — fictional concept; no booking is submitted or confirmed.
                    </span>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
            </EditorialReveal>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
