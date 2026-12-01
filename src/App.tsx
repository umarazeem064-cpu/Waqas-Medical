import React, { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Globe,
  MapPin,
  Menu,
  MessageCircle,
  Moon,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  Sun,
  X,
} from 'lucide-react';
import {
  CLINIC_INFO,
  CLINIC_SCHEDULE,
  CURRENCIES,
  CurrencyCode,
  formatFee,
  LanguageCode,
  PATIENT_REVIEWS,
  SMILE_CASES,
  TREATMENTS,
  TreatmentCategory,
  UI_COPY,
} from './data/clinicData';
import { ClinicalImage, ToothEmblem, TreatmentSchematic } from './components/ClinicalVisuals';

interface BookingState {
  fullName: string;
  phone: string;
  treatmentId: string;
  preferredDate: string;
  timeSlot: string;
  painLevel: string;
}

function getNextClinicDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  if (d.getDay() === 0) {
    d.setDate(d.getDate() + 1);
  }
  return d.toISOString().split('T')[0];
}

export default function App() {
  const [isPreloading, setIsPreloading] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [currency, setCurrency] = useState<CurrencyCode>('PKR');
  const [activeCategory, setActiveCategory] = useState<TreatmentCategory>('all');
  const [activeSmileCaseId, setActiveSmileCaseId] = useState<string>(SMILE_CASES[0].id);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const [booking, setBooking] = useState<BookingState>({
    fullName: '',
    phone: '',
    treatmentId: TREATMENTS[0].id,
    preferredDate: getNextClinicDate(),
    timeSlot: '11:00 AM – 2:00 PM',
    painLevel: 'Routine Checkup',
  });
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [confirmedBooking, setConfirmedBooking] = useState<BookingState | null>(null);

  const t = UI_COPY[language];
  const isRtl = language === 'ur' || language === 'ar';

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsPreloading(false);
    }, 380);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  const filteredTreatments = useMemo(() => {
    if (activeCategory === 'all') return TREATMENTS;
    return TREATMENTS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const selectedSmileCase = useMemo(
    () => SMILE_CASES.find((c) => c.id === activeSmileCaseId) ?? SMILE_CASES[0],
    [activeSmileCaseId]
  );

  const isSundaySelected = useMemo(() => {
    if (!booking.preferredDate) return false;
    const parsed = new Date(`${booking.preferredDate}T12:00:00`);
    return parsed.getDay() === 0;
  }, [booking.preferredDate]);

  const selectedTreatmentObj = useMemo(
    () => TREATMENTS.find((item) => item.id === booking.treatmentId) ?? TREATMENTS[0],
    [booking.treatmentId]
  );

  const handleSelectTreatmentForBooking = (treatmentId: string) => {
    setBooking((prev) => ({ ...prev, treatmentId }));
    const section = document.getElementById('book-appointment');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedName = booking.fullName.trim();
    const cleanedPhone = booking.phone.replace(/[^\d+]/g, '');

    if (cleanedName.length < 2) {
      setBookingError('Please enter the patient’s full name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setBookingError('Please enter a valid 10+ digit mobile or WhatsApp number.');
      return;
    }
    if (!booking.preferredDate) {
      setBookingError('Please select a preferred appointment date.');
      return;
    }
    if (isSundaySelected) {
      setBookingError('Our clinic is closed on Sundays. Please select Monday through Saturday.');
      return;
    }

    setBookingError(null);
    setConfirmedBooking({ ...booking, fullName: cleanedName });
  };

  const buildWhatsappBookingUrl = (data: BookingState) => {
    const treatmentName =
      TREATMENTS.find((item) => item.id === data.treatmentId)?.title.en ?? data.treatmentId;
    const message = [
      `Assalam-o-Alaikum, I would like to book a dental appointment at ${CLINIC_INFO.name}.`,
      `Patient Name: ${data.fullName}`,
      `Contact Number: ${data.phone}`,
      `Treatment: ${treatmentName}`,
      `Preferred Date: ${data.preferredDate}`,
      `Time Slot: ${data.timeSlot}`,
      `Symptoms / Urgency: ${data.painLevel}`,
    ].join('\n');
    return `${CLINIC_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
  };

  const generalWhatsappUrl = `${CLINIC_INFO.whatsappBaseUrl}?text=${encodeURIComponent(
    `Assalam-o-Alaikum, I would like to inquire about a dental consultation at ${CLINIC_INFO.name}, Green Town, Lahore.`
  )}`;

  const mapEmbedUrl = `https://maps.google.com/maps?q=${CLINIC_INFO.coordinates.lat},${CLINIC_INFO.coordinates.lng}&z=16&output=embed`;

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100"
    >
      {/* Smooth-Fading Preloader */}
      <div
        aria-hidden={!isPreloading}
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-white transition-opacity duration-300 dark:bg-slate-950 ${
          isPreloading ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <ToothEmblem className="mb-3 h-10 w-10 text-teal-700 dark:text-teal-400" />
        <p className="text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100">
          {CLINIC_INFO.name}
        </p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Green Town · Lahore
        </p>
      </div>

      {/* Top Navigation Bar (Strict 3-Zone Contract) */}
      <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-950/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#home"
            className="flex shrink-0 items-center gap-2.5 text-base font-bold tracking-tight text-slate-900 whitespace-nowrap dark:text-white"
          >
            <ToothEmblem className="h-6 w-6 shrink-0 text-teal-700 dark:text-teal-400" />
            <span>Waqas Medical &amp; Dental</span>
          </a>

          {/* Zone 2: 5 Concise Single-line Nav Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex dark:text-slate-300"
          >
            <a
              href="#home"
              className="shrink-0 whitespace-nowrap transition-colors hover:text-teal-700 dark:hover:text-teal-400"
            >
              {t.navHome}
            </a>
            <a
              href="#treatments"
              className="shrink-0 whitespace-nowrap transition-colors hover:text-teal-700 dark:hover:text-teal-400"
            >
              {t.navTreatments}
            </a>
            <a
              href="#dentists"
              className="shrink-0 whitespace-nowrap transition-colors hover:text-teal-700 dark:hover:text-teal-400"
            >
              {t.navDentists}
            </a>
            <a
              href="#reviews"
              className="shrink-0 whitespace-nowrap transition-colors hover:text-teal-700 dark:hover:text-teal-400"
            >
              {t.navReviews}
            </a>
            <a
              href="#location"
              className="shrink-0 whitespace-nowrap transition-colors hover:text-teal-700 dark:hover:text-teal-400"
            >
              {t.navLocation}
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
          <div className="flex shrink-0 items-center gap-3">
            <a
              href="#book-appointment"
              className="hidden shrink-0 whitespace-nowrap rounded-lg bg-teal-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 sm:inline-flex dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
            >
              {t.navBook}
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 md:hidden dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-900"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden dark:border-slate-800 dark:bg-slate-950">
            <nav className="flex flex-col gap-3 text-sm font-medium text-slate-700 dark:text-slate-200">
              <a href="#home" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                {t.navHome}
              </a>
              <a href="#treatments" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                {t.navTreatments}
              </a>
              <a href="#dentists" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                {t.navDentists}
              </a>
              <a href="#reviews" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                {t.navReviews}
              </a>
              <a href="#location" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                {t.navLocation}
              </a>
              <a
                href="#book-appointment"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-1 inline-flex items-center justify-center rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white dark:bg-teal-500 dark:text-slate-950"
              >
                {t.navBook}
              </a>
            </nav>
          </div>
        )}
      </header>

      <main>
        {/* Clinical Preferences & Quick Direct Contact Strip */}
        <div className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/60">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-300">
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 font-medium whitespace-nowrap text-slate-800 hover:text-teal-700 dark:text-slate-100 dark:hover:text-teal-400"
              >
                <Phone className="h-3.5 w-3.5 text-teal-700 dark:text-teal-400" />
                <span className="font-mono-num">{CLINIC_INFO.phoneDisplay}</span>
              </a>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                /
              </span>
              <a
                href={generalWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium whitespace-nowrap text-teal-700 hover:underline dark:text-teal-400"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>{t.chatWhatsapp}</span>
              </a>
              <span aria-hidden="true" className="hidden text-slate-300 sm:inline dark:text-slate-700">
                ·
              </span>
              <span className="hidden text-slate-500 sm:inline dark:text-slate-400">
                {CLINIC_INFO.timingsSummary}
              </span>
            </div>

            {/* Global Controls: Language, Currency, Light/Dark Toggle */}
            <div className="flex items-center gap-2.5">
              <label className="sr-only" htmlFor="language-select">
                Language
              </label>
              <div className="relative flex items-center">
                <Globe className="pointer-events-none absolute start-2.5 h-3.5 w-3.5 text-slate-500 dark:text-slate-400" />
                <select
                  id="language-select"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                  className="h-9 rounded-lg border border-slate-200 bg-slate-50 ps-8 pe-3 text-xs font-medium text-slate-700 focus-visible:outline-2 focus-visible:outline-teal-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  <option value="en">English</option>
                  <option value="ur">اردو</option>
                  <option value="ar">العربية</option>
                </select>
              </div>

              <label className="sr-only" htmlFor="currency-select">
                Currency
              </label>
              <select
                id="currency-select"
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="h-9 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs font-medium text-slate-700 focus-visible:outline-2 focus-visible:outline-teal-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
                  <option key={code} value={code}>
                    {CURRENCIES[code].label}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => setDarkMode((prev) => !prev)}
                aria-label={darkMode ? 'Switch to light clinical theme' : 'Switch to dark theme'}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-medium whitespace-nowrap text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-teal-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {darkMode ? (
                  <>
                    <Sun className="h-3.5 w-3.5 text-amber-400" />
                    <span>Light</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5 text-slate-600" />
                    <span>Dark</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <section id="home" className="mx-auto max-w-6xl px-4 pt-10 pb-14 sm:px-6 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
                  {CLINIC_INFO.area} · {CLINIC_INFO.city}, {CLINIC_INFO.country}
                </p>

                <h1 className="mt-3 text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.12] font-bold tracking-tight text-slate-900 [text-wrap:balance] dark:text-white">
                  {t.heroTitle}
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {t.heroSubtitle}
                </p>

                {/* Google Rating & Verified Clinic Fact Line */}
                <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-slate-700 dark:text-slate-200">
                  <span className="inline-flex items-center gap-1 font-semibold">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    <span className="font-mono-num">{CLINIC_INFO.rating}</span> / 5.0
                  </span>
                  <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                    ·
                  </span>
                  <span className="font-mono-num">{CLINIC_INFO.reviewCount}+</span>
                  <span>Patient Reviews</span>
                  <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                    ·
                  </span>
                  <span className="font-mono-num">{CLINIC_INFO.timingsSummary}</span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#book-appointment"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-teal-700 px-5 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
                >
                  <Calendar className="h-4 w-4" />
                  <span>{t.heroPrimaryCta}</span>
                </a>
                <a
                  href={generalWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold whitespace-nowrap text-slate-800 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                >
                  <MessageCircle className="h-4 w-4 text-teal-700 dark:text-teal-400" />
                  <span>{t.heroSecondaryCta}</span>
                </a>
              </div>
            </div>

            {/* Hero Visual Slot #1 (Unique .jpg) */}
            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
                <ClinicalImage
                  src="/src/assets/images/hero_dental_suite_1796135148531.jpg"
                  alt="Bright modern dental suite at Waqas Medical and Dental Clinic in Green Town, Lahore"
                  fallbackLabel="Waqas Medical and Dental Clinic Suite"
                  className="aspect-video h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Full-Width 4-Column Clinical Reassurance Strip */}
          <div className="mt-10 grid grid-cols-1 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:grid-cols-4 dark:border-slate-800">
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <ShieldCheck className="h-5 w-5 text-teal-700 dark:text-teal-400" />
              <h2 className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">
                100% Autoclave Sterilization
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Individually pouched stainless instruments sterilized between every visit.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <Sparkles className="h-5 w-5 text-teal-700 dark:text-teal-400" />
              <h2 className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">
                Painless Local Anesthesia
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Topical numbing gel and gentle buffered delivery for stress-free care.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <Stethoscope className="h-5 w-5 text-teal-700 dark:text-teal-400" />
              <h2 className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">
                Digital X-Ray &amp; Diagnostics
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Low-radiation intraoral imaging to explain every step before treatment.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <Clock className="h-5 w-5 text-teal-700 dark:text-teal-400" />
              <h2 className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">
                Evening Hours Until 10 PM
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Open Monday to Saturday from 11:00 AM to 10:00 PM at Mian Chowk.
              </p>
            </div>
          </div>
        </section>

        {/* Filterable Dental Treatments & Fee Guide */}
        <section
          id="treatments"
          className="border-t border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-slate-900/40"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance] dark:text-white">
                  {t.treatmentsTitle}
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                  {t.treatmentsSubtitle}
                </p>
              </div>

              {/* Functional Segmented Filter Buttons */}
              <div
                role="tablist"
                aria-label="Filter dental treatments"
                className="flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-100 p-1.5 dark:bg-slate-800"
              >
                {(
                  [
                    ['all', t.filterAll],
                    ['preventive', t.filterPreventive],
                    ['cosmetic', t.filterCosmetic],
                    ['orthodontics', t.filterOrthodontics],
                    ['restorative', t.filterRestorative],
                    ['surgical', t.filterSurgical],
                  ] as [TreatmentCategory, string][]
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={activeCategory === key}
                    onClick={() => setActiveCategory(key)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                      activeCategory === key
                        ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-white'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredTreatments.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70 transition-colors hover:border-teal-600/40 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-teal-500/40"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
                    {item.imageUrl ? (
                      <ClinicalImage
                        src={item.imageUrl}
                        alt={item.imageAlt ?? item.title.en}
                        fallbackLabel={item.title[language]}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <TreatmentSchematic type={item.svgType ?? 'whitening'} />
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
                        {item.categoryLabel[language]}
                      </p>
                      <h3 className="mt-1.5 text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                        {item.title[language]}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {item.description[language]}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-slate-200 pt-4 dark:border-slate-800">
                      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                        <span>
                          {t.sessionTime}:{' '}
                          <strong className="font-mono-num font-semibold text-slate-800 dark:text-slate-200">
                            {item.duration[language]}
                          </strong>
                        </span>
                        <span>
                          {t.startingFrom}:{' '}
                          <strong className="font-mono-num text-sm font-bold text-slate-900 dark:text-white">
                            {formatFee(item.startingFeePkr, currency)}
                          </strong>
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleSelectTreatmentForBooking(item.id)}
                        className="mt-4 inline-flex h-10 w-full items-center justify-center rounded-lg bg-slate-900 px-4 text-xs font-semibold whitespace-nowrap text-white transition-colors hover:bg-teal-700 focus-visible:outline-2 focus-visible:outline-teal-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-teal-500 dark:hover:text-slate-950"
                      >
                        {t.bookThis}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Smile Gallery & Cosmetic Care Showcase */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* Unique Smile Portrait Slot #5 */}
            <div className="lg:col-span-5">
              <div className="h-full overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
                <ClinicalImage
                  src="/src/assets/images/smile_gallery_result_1796135150001.jpg"
                  alt="Healthy natural confident patient smile after conservative enamel care"
                  fallbackLabel="Smile Care Outcome"
                  className="aspect-[4/3] h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 [text-wrap:balance] dark:text-white">
                  {t.galleryTitle}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {t.gallerySubtitle}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {SMILE_CASES.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveSmileCaseId(item.id)}
                      className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                        activeSmileCaseId === item.id
                          ? 'bg-teal-700 text-white dark:bg-teal-500 dark:text-slate-950'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                      }`}
                    >
                      {item.title}
                    </button>
                  ))}
                </div>

                <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800">
                  <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
                    {selectedSmileCase.sessions} · {selectedSmileCase.procedure}
                  </p>
                  <p className="mt-2 text-base leading-relaxed text-slate-700 dark:text-slate-200">
                    {selectedSmileCase.outcome}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <span>Conservative tooth-preserving protocols</span>
                <a
                  href="#book-appointment"
                  className="font-semibold text-teal-700 hover:underline dark:text-teal-400"
                >
                  Schedule Smile Assessment →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Lead Dentist & Sterilization Standards */}
        <section
          id="dentists"
          className="border-t border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-slate-900/40"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
              {/* Unique Specialist Portrait Slot #6 */}
              <div className="lg:col-span-5">
                <div className="h-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900">
                  <ClinicalImage
                    src="/src/assets/images/dentist_dr_bilal_1796135148934.jpg"
                    alt="Dr. Waqas, Dental Surgeon at Waqas Medical and Dental Clinic"
                    fallbackLabel="Dr. Waqas · Dental Surgeon"
                    className="aspect-[3/4] h-full w-full object-cover object-top"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-between lg:col-span-7">
                <div>
                  <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
                    Dental Surgery &amp; Family Healthcare
                  </p>
                  <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance] dark:text-white">
                    {t.specialistTitle}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                    {t.specialistSubtitle}
                  </p>

                  <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        Dr. Waqas
                      </h3>
                      <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                        BDS, RDS · Dental Surgeon
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      Leading dental consultations, painless root canal therapy, ultrasonic scaling,
                      and restorative prosthetics at Waqas Medical and Dental Clinic. Known among
                      Green Town and Township families for unhurried explanations, conservative
                      diagnoses, and calm care for anxious patients and children.
                    </p>
                    <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                      Supported by the clinic’s General Medical OPD, Pediatric Care, and Diagnostic
                      Team under one neighborhood roof.
                    </p>
                  </div>
                </div>

                {/* Sterilization Checklist */}
                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                    <p className="text-xs font-semibold text-slate-900 dark:text-white">
                      Autoclave Cycle
                    </p>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                      High-pressure steam sterilization for all handpieces &amp; probes.
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                    <p className="text-xs font-semibold text-slate-900 dark:text-white">
                      Sealed Consumables
                    </p>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                      Fresh disposable needles, gloves, bibs, and suction tips opened chairside.
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                    <p className="text-xs font-semibold text-slate-900 dark:text-white">
                      Comfort-First Numbing
                    </p>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                      Topical desensitizing gel applied before every local anesthetic.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Appointment Booking Section */}
        <section id="book-appointment" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance] dark:text-white">
                {t.bookingTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                {t.bookingSubtitle}
              </p>

              <div className="mt-8 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Selected Procedure Fee Estimate
                  </p>
                  <p className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                    {selectedTreatmentObj.title[language]}
                  </p>
                  <p className="mt-1 font-mono-num text-sm font-semibold text-teal-700 dark:text-teal-400">
                    {t.startingFrom} {formatFee(selectedTreatmentObj.startingFeePkr, currency)} ·{' '}
                    {selectedTreatmentObj.duration[language]}
                  </p>
                </div>

                <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Direct Reception Desk
                  </p>
                  <div className="mt-2 flex flex-col gap-2 text-sm">
                    <a
                      href={CLINIC_INFO.phoneHref}
                      className="inline-flex items-center gap-2 font-mono-num font-semibold text-slate-900 hover:text-teal-700 dark:text-white dark:hover:text-teal-400"
                    >
                      <Phone className="h-4 w-4 text-teal-700 dark:text-teal-400" />
                      <span>{CLINIC_INFO.phoneDisplay}</span>
                    </a>
                    <a
                      href={generalWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-semibold text-teal-700 hover:underline dark:text-teal-400"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>WhatsApp Appointment Desk</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleBookingSubmit}
                noValidate
                className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="patient-name"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      {t.fieldName}
                    </label>
                    <input
                      id="patient-name"
                      type="text"
                      required
                      value={booking.fullName}
                      onChange={(e) => setBooking((p) => ({ ...p, fullName: e.target.value }))}
                      placeholder="e.g. Muhammad Usman"
                      className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 text-sm text-slate-900 focus:border-teal-700 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-teal-400"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="patient-phone"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      {t.fieldPhone}
                    </label>
                    <input
                      id="patient-phone"
                      type="tel"
                      required
                      value={booking.phone}
                      onChange={(e) => setBooking((p) => ({ ...p, phone: e.target.value }))}
                      placeholder="+92 300 1234567"
                      className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 font-mono-num text-sm text-slate-900 focus:border-teal-700 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-teal-400"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="booking-treatment"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      {t.fieldTreatment}
                    </label>
                    <select
                      id="booking-treatment"
                      value={booking.treatmentId}
                      onChange={(e) => setBooking((p) => ({ ...p, treatmentId: e.target.value }))}
                      className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 text-sm text-slate-900 focus:border-teal-700 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-teal-400"
                    >
                      {TREATMENTS.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.title[language]} ({formatFee(item.startingFeePkr, currency)})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      {t.fieldDate}
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={booking.preferredDate}
                      onChange={(e) => setBooking((p) => ({ ...p, preferredDate: e.target.value }))}
                      className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 font-mono-num text-sm text-slate-900 focus:border-teal-700 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-teal-400"
                    />
                    {isSundaySelected && (
                      <p className="mt-1.5 text-xs font-medium text-amber-700 dark:text-amber-400">
                        Clinic is closed on Sundays. Please pick Mon–Sat.
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-slot"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      {t.fieldSlot}
                    </label>
                    <select
                      id="booking-slot"
                      value={booking.timeSlot}
                      onChange={(e) => setBooking((p) => ({ ...p, timeSlot: e.target.value }))}
                      className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 text-sm text-slate-900 focus:border-teal-700 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-teal-400"
                    >
                      <option value="11:00 AM – 2:00 PM">11:00 AM – 2:00 PM (Morning)</option>
                      <option value="2:00 PM – 6:00 PM">2:00 PM – 6:00 PM (Afternoon)</option>
                      <option value="6:00 PM – 10:00 PM">6:00 PM – 10:00 PM (Evening)</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <span className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                      {t.fieldSeverity}
                    </span>
                    <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {['Routine Checkup', 'Mild Discomfort', 'Urgent Toothache'].map((level) => (
                        <button
                          key={level}
                          type="button"
                          onClick={() => setBooking((p) => ({ ...p, painLevel: level }))}
                          className={`h-10 rounded-lg border px-3 text-xs font-semibold whitespace-nowrap transition-colors ${
                            booking.painLevel === level
                              ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-500 dark:bg-teal-500 dark:text-slate-950'
                              : 'border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800'
                          }`}
                        >
                          {level}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {bookingError && (
                  <p
                    role="alert"
                    className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-800 dark:border-rose-900 dark:bg-rose-950/60 dark:text-rose-200"
                  >
                    {bookingError}
                  </p>
                )}

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="submit"
                    className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-teal-700 px-5 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-teal-700 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>{t.submitBooking}</span>
                  </button>
                  <a
                    href={buildWhatsappBookingUrl(booking)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold whitespace-nowrap text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-800"
                  >
                    <MessageCircle className="h-4 w-4 text-teal-700 dark:text-teal-400" />
                    <span>{t.sendWhatsapp}</span>
                  </a>
                </div>
              </form>
            </div>
          </div>
        </section>

        {/* Verified Patient Reviews */}
        <section
          id="reviews"
          className="border-t border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-slate-900/40"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                  {t.reviewsTitle}
                </h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  Community feedback from patients visiting Mian Chowk, Green Town, and Township.
                </p>
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
                <span className="font-mono-num text-lg">{CLINIC_INFO.rating}</span>
                <span className="text-slate-500 dark:text-slate-400">
                  / 5.0 · <span className="font-mono-num">{CLINIC_INFO.reviewCount}+</span> ratings
                </span>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {PATIENT_REVIEWS.map((review) => (
                <article
                  key={review.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-700/10 text-xs font-bold text-teal-800 dark:bg-teal-400/15 dark:text-teal-300">
                          {review.initials}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900 dark:text-white">
                            {review.name}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">{review.area}</p>
                        </div>
                      </div>
                      <span className="font-mono-num text-xs font-semibold text-amber-600 dark:text-amber-400">
                        {review.rating}.0 ★
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      “{review.comment}”
                    </p>
                  </div>

                  <p className="mt-5 border-t border-slate-200 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    {review.treatment} · {review.visitPeriod}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Clinic Timings & Embedded Interactive Google Map */}
        <section id="location" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                {t.timingsTitle}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {CLINIC_INFO.address}
              </p>

              <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
                <table className="w-full text-left text-xs">
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {CLINIC_SCHEDULE.map((row) => (
                      <tr
                        key={row.day.en}
                        className="bg-slate-50/50 dark:bg-slate-950/40"
                      >
                        <td className="px-4 py-2.5 font-semibold text-slate-800 dark:text-slate-200">
                          {row.day[language]}
                        </td>
                        <td
                          className={`px-4 py-2.5 text-end font-mono-num ${
                            row.isOpen
                              ? 'text-slate-700 dark:text-slate-300'
                              : 'font-semibold text-rose-700 dark:text-rose-400'
                          }`}
                        >
                          {row.hours}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={CLINIC_INFO.mapsShortUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-teal-700 px-4 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
                >
                  <MapPin className="h-4 w-4" />
                  <span>{t.getDirections}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold whitespace-nowrap text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-800"
                >
                  <Phone className="h-4 w-4 text-teal-700 dark:text-teal-400" />
                  <span className="font-mono-num">{CLINIC_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
                <div>
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">
                    {t.mapTitle}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Hassan Basri Road, Sector D-2, Block 5, Green Town, Lahore
                  </p>
                </div>
                <a
                  href={CLINIC_INFO.mapsShortUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold whitespace-nowrap text-teal-700 hover:underline dark:text-teal-400"
                >
                  Open Maps →
                </a>
              </div>
              <div className="min-h-[340px] flex-1 bg-slate-100 dark:bg-slate-800">
                <iframe
                  title="Waqas Medical and Dental Clinic Google Map Location"
                  src={mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[340px] w-full border-0"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Clinical Footer */}
      <footer className="border-t border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-bold text-slate-900 dark:text-white">{CLINIC_INFO.name}</p>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              {CLINIC_INFO.address}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-600 dark:text-slate-300">
            <a href={CLINIC_INFO.phoneHref} className="font-mono-num hover:text-teal-700 dark:hover:text-teal-400">
              {CLINIC_INFO.phoneDisplay}
            </a>
            <a
              href={generalWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-teal-700 dark:hover:text-teal-400"
            >
              WhatsApp Desk
            </a>
            <a
              href={CLINIC_INFO.mapsShortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-teal-700 dark:hover:text-teal-400"
            >
              Google Maps
            </a>
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="hover:text-teal-700 dark:hover:text-teal-400"
            >
              {t.privacyPolicy}
            </button>
          </div>
        </div>
      </footer>

      {/* Appointment Confirmation Modal */}
      {confirmedBooking && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-6 w-6 text-teal-700 dark:text-teal-400" />
                <h3
                  id="booking-modal-title"
                  className="text-lg font-bold text-slate-900 dark:text-white"
                >
                  Appointment Ready to Confirm
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setConfirmedBooking(null)}
                aria-label="Close confirmation modal"
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
              Send your appointment details to {CLINIC_INFO.name} via WhatsApp so our reception team
              can lock in your chair time.
            </p>

            <dl className="mt-5 space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs dark:border-slate-800 dark:bg-slate-950">
              <div className="flex justify-between gap-2">
                <dt className="text-slate-500 dark:text-slate-400">Patient</dt>
                <dd className="font-semibold text-slate-900 dark:text-white">
                  {confirmedBooking.fullName}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-slate-500 dark:text-slate-400">Treatment</dt>
                <dd className="text-end font-semibold text-slate-900 dark:text-white">
                  {selectedTreatmentObj.title.en}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-slate-500 dark:text-slate-400">Date &amp; Slot</dt>
                <dd className="font-mono-num font-semibold text-slate-900 dark:text-white">
                  {confirmedBooking.preferredDate} · {confirmedBooking.timeSlot}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-slate-500 dark:text-slate-400">Urgency</dt>
                <dd className="font-semibold text-slate-900 dark:text-white">
                  {confirmedBooking.painLevel}
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <a
                href={buildWhatsappBookingUrl(confirmedBooking)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-teal-700 px-4 text-sm font-semibold whitespace-nowrap text-white hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.sendWhatsapp}</span>
              </a>
              <button
                type="button"
                onClick={() => setConfirmedBooking(null)}
                className="inline-flex h-11 items-center justify-center rounded-lg border border-slate-300 px-4 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Privacy Policy Modal */}
      {privacyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start justify-between gap-4">
              <h3
                id="privacy-modal-title"
                className="text-lg font-bold text-slate-900 dark:text-white"
              >
                Patient Privacy &amp; Data Notice
              </h3>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label="Close privacy policy"
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              <p>
                {CLINIC_INFO.name} respects patient confidentiality. Information entered in the
                appointment form (name, contact number, treatment preference, and symptom notes) is
                used solely to coordinate your dental consultation via WhatsApp or telephone.
              </p>
              <p>
                No medical records or personal phone numbers are stored on external marketing
                servers or shared with third parties. For questions regarding your records, contact
                our clinic desk at{' '}
                <a href={CLINIC_INFO.phoneHref} className="font-mono-num font-semibold text-teal-700 dark:text-teal-400">
                  {CLINIC_INFO.phoneDisplay}
                </a>
                .
              </p>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
