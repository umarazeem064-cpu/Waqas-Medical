export type LanguageCode = 'en' | 'ur' | 'ar';
export type CurrencyCode = 'PKR' | 'USD' | 'GBP' | 'AED';
export type TreatmentCategory =
  | 'all'
  | 'preventive'
  | 'cosmetic'
  | 'orthodontics'
  | 'restorative'
  | 'surgical';

export interface ClinicInfo {
  name: string;
  shortName: string;
  address: string;
  area: string;
  city: string;
  country: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  whatsappBaseUrl: string;
  mapsShortUrl: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  rating: string;
  reviewCount: number;
  timingsSummary: string;
}

export const CLINIC_INFO: ClinicInfo = {
  name: 'Waqas Medical and Dental Clinic',
  shortName: 'Waqas Dental',
  address: 'Shop # 644, Mian Chowk, Hassan Basri Road, Sector D-2, Block 5, Green Town, Lahore',
  area: 'Green Town (Sector D-2, Mian Chowk)',
  city: 'Lahore',
  country: 'Pakistan',
  phoneDisplay: '+92 321 4488421',
  phoneHref: 'tel:+923214488421',
  whatsappNumber: '923214488421',
  whatsappBaseUrl: 'https://wa.me/923214488421',
  mapsShortUrl: 'https://maps.app.goo.gl/jfnrNBafcb4PyPa78',
  coordinates: {
    lat: 31.4329943,
    lng: 74.3070841,
  },
  rating: '4.9',
  reviewCount: 28,
  timingsSummary: 'Mon – Sat · 11:00 AM – 10:00 PM',
};

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  rateFromPkr: number;
  label: string;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  PKR: { code: 'PKR', symbol: '₨', rateFromPkr: 1, label: 'PKR ₨' },
  USD: { code: 'USD', symbol: '$', rateFromPkr: 1 / 278, label: 'USD $' },
  GBP: { code: 'GBP', symbol: '£', rateFromPkr: 1 / 352, label: 'GBP £' },
  AED: { code: 'AED', symbol: 'د.إ', rateFromPkr: 1 / 75.7, label: 'AED د.إ' },
};

export function formatFee(pkrAmount: number, currency: CurrencyCode): string {
  const cfg = CURRENCIES[currency];
  const converted = pkrAmount * cfg.rateFromPkr;
  if (currency === 'PKR') {
    return `${cfg.symbol} ${Math.round(converted).toLocaleString('en-US')}`;
  }
  const rounded = converted < 20 ? Math.round(converted) : Math.round(converted / 5) * 5;
  return `${cfg.symbol} ${Math.max(1, rounded).toLocaleString('en-US')}`;
}

export interface TreatmentItem {
  id: string;
  category: Exclude<TreatmentCategory, 'all'>;
  categoryLabel: Record<LanguageCode, string>;
  title: Record<LanguageCode, string>;
  description: Record<LanguageCode, string>;
  duration: Record<LanguageCode, string>;
  startingFeePkr: number;
  imageUrl?: string;
  imageAlt?: string;
  svgType?: 'whitening' | 'rct' | 'pediatric';
}

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'scaling-polishing',
    category: 'preventive',
    categoryLabel: {
      en: 'Preventive Care',
      ur: 'حفاظتی دیکھ بھال',
      ar: 'الرعاية الوقائية',
    },
    title: {
      en: 'Scaling & Polishing (Teeth Cleaning)',
      ur: 'اسکیلنگ اور پالشنگ (دانتوں کی صفائی)',
      ar: 'تنظيف الأسنان وإزالة الجير والتلميع',
    },
    description: {
      en: 'Gentle ultrasonic removal of plaque, tartar, and surface tea/coffee stains followed by smooth enamel polishing for healthier gums and fresh breath.',
      ur: 'الٹراسونک مشین کے ذریعے دانتوں سے میل، پتھری اور داغوں کی محفوظ صفائی اور مسوڑھوں کی صحت کے لیے پالشنگ۔',
      ar: 'إزالة لطيفة للجير والبلاك وتصبغات القهوة والشاي بالموجات فوق الصوتية مع تلميع المينا لصحة اللثة.',
    },
    duration: {
      en: '30–45 mins',
      ur: '30 سے 45 منٹ',
      ar: '30–45 دقيقة',
    },
    startingFeePkr: 3500,
    imageUrl: '/src/assets/images/treatment_scaling_whitening_1796135149208.jpg',
    imageAlt: 'Ultrasonic dental scaling handpiece and tooth shade guide on sterile stainless tray',
  },
  {
    id: 'teeth-whitening',
    category: 'cosmetic',
    categoryLabel: {
      en: 'Cosmetic Dentistry',
      ur: 'کاسمیٹک ڈینٹسٹری',
      ar: 'طب الأسنان التجميلي',
    },
    title: {
      en: 'Teeth Whitening & Smile Makeover',
      ur: 'دانتوں کی سفیدی اور اسمائل میک اوور',
      ar: 'تبييض الأسنان وتجميل الابتسامة',
    },
    description: {
      en: 'Enamel-safe in-clinic whitening and conservative composite bonding designed to lift deep discoloration by several shades with minimal tooth sensitivity.',
      ur: 'دانتوں کی حفاظتی تہہ کو نقصان پہنچائے بغیر کلینک میں جدید بلیچنگ اور اسمائل میک اوور کا علاج۔',
      ar: 'تبييض آمن للمينا داخل العيادة مع معالجة تجميلية لتفتيح لون الأسنان عدة درجات بأقل حساسية.',
    },
    duration: {
      en: '45–60 mins',
      ur: '45 سے 60 منٹ',
      ar: '45–60 دقيقة',
    },
    startingFeePkr: 18000,
    svgType: 'whitening',
  },
  {
    id: 'braces-aligners',
    category: 'orthodontics',
    categoryLabel: {
      en: 'Orthodontics',
      ur: 'آرتھوڈونٹکس',
      ar: 'تقويم الأسنان',
    },
    title: {
      en: 'Braces & Clear Aligners',
      ur: 'بریسز اور شفاف الائنرز',
      ar: 'تقويم الأسنان والشفاف المتحرك',
    },
    description: {
      en: 'Custom metal, ceramic, or nearly invisible clear aligners tailored for teens and adults to correct crowding, gaps, and bite alignment comfortably.',
      ur: 'ٹیڑھے دانتوں اور خلا کو درست کرنے کے لیے میٹل، سیرامک بریسز اور آرام دہ شفاف الائنرز۔',
      ar: 'تقويم معدني أو خزفي أو قوالب شفافة مخصصة لتصحيح تزاحم الأسنان وإطباق الفكين براحة.',
    },
    duration: {
      en: '45 min consult',
      ur: '45 منٹ مشاورت',
      ar: '45 دقيقة استشارة',
    },
    startingFeePkr: 45000,
    imageUrl: '/src/assets/images/treatment_orthodontics_aligners_1796135150010.jpg',
    imageAlt: 'Transparent orthodontic clear aligner tray alongside 3D dental arch model',
  },
  {
    id: 'implants-crowns',
    category: 'restorative',
    categoryLabel: {
      en: 'Restorative & Prosthetics',
      ur: 'بحالی و مصنوعی دانت',
      ar: 'التركيبات والزراعة',
    },
    title: {
      en: 'Dental Implants & Zirconia Crowns',
      ur: 'ڈینٹل امپلانٹس اور کراؤن / برج',
      ar: 'زراعة الأسنان والتيجان الخزفية',
    },
    description: {
      en: 'Biocompatible titanium dental implants and natural-shade zirconia or porcelain crowns that restore chewing strength and blend seamlessly with your teeth.',
      ur: 'قدرتی دانتوں جیسی مضبوطی اور خوبصورتی کے لیے ٹائٹینیئم ڈینٹل امپلانٹس اور زرکونیا کراؤنز۔',
      ar: 'زرعات التيتانيوم المتوافقة حيوياً والتيجان الخزفية لاستعادة قوة المضغ والمظهر الطبيعي.',
    },
    duration: {
      en: '60–90 mins',
      ur: '60 سے 90 منٹ',
      ar: '60–90 دقيقة',
    },
    startingFeePkr: 65000,
    imageUrl: '/src/assets/images/treatment_implants_rct_1796135150644.jpg',
    imageAlt: 'Titanium dental implant anatomical model next to digital dental radiograph monitor',
  },
  {
    id: 'painless-rct',
    category: 'restorative',
    categoryLabel: {
      en: 'Endodontics',
      ur: 'روٹ کینال علاج',
      ar: 'علاج الجذور',
    },
    title: {
      en: 'Painless Root Canal Treatment (RCT)',
      ur: 'بے درد روٹ کینال علاج',
      ar: 'علاج عصب الأسنان بدون ألم',
    },
    description: {
      en: 'Single- or two-visit rotary endodontic therapy under effective buffered anesthesia and digital X-ray guidance to save infected teeth without pain.',
      ur: 'جدید روٹری آلات اور ڈیجیٹل ایکس رے کی مدد سے مکمل سن کر کے درد سے پاک روٹ کینال علاج۔',
      ar: 'علاج الجذور الدوار تحت تخدير موضعي مريح وبإرشاد الأشعة الرقمية للحفاظ على السن المصاب.',
    },
    duration: {
      en: '45–60 mins',
      ur: '45 سے 60 منٹ',
      ar: '45–60 دقيقة',
    },
    startingFeePkr: 12000,
    svgType: 'rct',
  },
  {
    id: 'wisdom-pediatric',
    category: 'surgical',
    categoryLabel: {
      en: 'Oral Surgery & Kids',
      ur: 'سرجری اور بچوں کے دانت',
      ar: 'الجراحة وطب أسنان الأطفال',
    },
    title: {
      en: 'Wisdom Tooth & Pediatric Dentistry',
      ur: 'عقل داڑھ اور بچوں کا دانتوں کا علاج',
      ar: 'ضرس العقل وطب أسنان الأطفال',
    },
    description: {
      en: 'Atraumatic wisdom tooth removal and calm, anxiety-free children’s dental checkups, fluoride protection, and gentle cavity fillings.',
      ur: 'عقل داڑھ کی آرام دہ سرجری اور بچوں کے لیے خوف سے پاک دانتوں کا چیک اپ، فلورائیڈ اور فلنگ۔',
      ar: 'خلع لطيف لضرس العقل وفحوصات مريحة للأطفال مع حماية الفلورايد وحشوات الأسنان اللطيفة.',
    },
    duration: {
      en: '30–45 mins',
      ur: '30 سے 45 منٹ',
      ar: '30–45 دقيقة',
    },
    startingFeePkr: 5500,
    svgType: 'pediatric',
  },
];

export interface SmileCase {
  id: string;
  title: string;
  procedure: string;
  sessions: string;
  outcome: string;
}

export const SMILE_CASES: SmileCase[] = [
  {
    id: 'case-whitening',
    title: 'Shade Brightening & Enamel Polish',
    procedure: 'Ultrasonic Scaling + In-Office Desensitizing Whitening',
    sessions: '1 Visit (55 Minutes)',
    outcome: 'Lifted intrinsic coffee staining by 4 Vita shades while preserving natural enamel translucency.',
  },
  {
    id: 'case-aligners',
    title: 'Front Spacing & Arch Alignment',
    procedure: 'Custom Clear Aligners + Edge Smoothing',
    sessions: '7 Months · Bi-Monthly Checks',
    outcome: 'Closed upper midline diastema and balanced smile symmetry without fixed metal brackets.',
  },
  {
    id: 'case-restorative',
    title: 'Fractured Premolar Restoration',
    procedure: 'Painless Rotary RCT + Layered Zirconia Crown',
    sessions: '2 Visits (45 Mins Each)',
    outcome: 'Eliminated acute toothache on visit one and restored full bite contour with exact shade match.',
  },
];

export interface ClinicScheduleRow {
  day: Record<LanguageCode, string>;
  hours: string;
  isOpen: boolean;
}

export const CLINIC_SCHEDULE: ClinicScheduleRow[] = [
  { day: { en: 'Monday', ur: 'پیر', ar: 'الإثنين' }, hours: '11:00 AM – 10:00 PM', isOpen: true },
  { day: { en: 'Tuesday', ur: 'منگل', ar: 'الثلاثاء' }, hours: '11:00 AM – 10:00 PM', isOpen: true },
  { day: { en: 'Wednesday', ur: 'بدھ', ar: 'الأربعاء' }, hours: '11:00 AM – 10:00 PM', isOpen: true },
  { day: { en: 'Thursday', ur: 'جمعرات', ar: 'الخميس' }, hours: '11:00 AM – 10:00 PM', isOpen: true },
  { day: { en: 'Friday', ur: 'جمعہ', ar: 'الجمعة' }, hours: '11:00 AM – 10:00 PM', isOpen: true },
  { day: { en: 'Saturday', ur: 'ہفتہ', ar: 'السبت' }, hours: '11:00 AM – 10:00 PM', isOpen: true },
  { day: { en: 'Sunday', ur: 'اتوار', ar: 'الأحد' }, hours: 'Closed', isOpen: false },
];

export interface PatientFeedback {
  id: string;
  name: string;
  initials: string;
  area: string;
  treatment: string;
  rating: number;
  comment: string;
  visitPeriod: string;
}

export const PATIENT_REVIEWS: PatientFeedback[] = [
  {
    id: 'rev-1',
    name: 'Usman Tariq',
    initials: 'UT',
    area: 'Green Town, Lahore',
    treatment: 'Painless Root Canal Treatment',
    rating: 5,
    comment:
      'Visited near Mian Chowk for severe molar pain. Dr. Waqas explained the digital X-ray clearly and completed the root canal comfortably without rushing.',
    visitPeriod: 'Verified Local Patient · 5.0 ★',
  },
  {
    id: 'rev-2',
    name: 'Ayesha Siddiqui',
    initials: 'AS',
    area: 'Township, Lahore',
    treatment: 'Scaling & Polishing',
    rating: 5,
    comment:
      'Clean instruments opened right in front of me and very calm environment. Evening hours until 10 PM made it easy to visit after work.',
    visitPeriod: 'Verified Local Patient · 5.0 ★',
  },
  {
    id: 'rev-3',
    name: 'Hamza Mahmood',
    initials: 'HM',
    area: 'Sector D-2, Green Town',
    treatment: 'Family & Pediatric Checkup',
    rating: 5,
    comment:
      'Honest diagnosis and reasonable charges compared to larger commercial chains. Both dental and general medical checkups are handled respectfully.',
    visitPeriod: 'Verified Local Patient · 5.0 ★',
  },
];

export const UI_COPY: Record<
  LanguageCode,
  {
    navHome: string;
    navTreatments: string;
    navDentists: string;
    navReviews: string;
    navLocation: string;
    navBook: string;
    callClinic: string;
    chatWhatsapp: string;
    heroTitle: string;
    heroSubtitle: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    treatmentsTitle: string;
    treatmentsSubtitle: string;
    bookThis: string;
    startingFrom: string;
    sessionTime: string;
    filterAll: string;
    filterPreventive: string;
    filterCosmetic: string;
    filterOrthodontics: string;
    filterRestorative: string;
    filterSurgical: string;
    galleryTitle: string;
    gallerySubtitle: string;
    specialistTitle: string;
    specialistSubtitle: string;
    bookingTitle: string;
    bookingSubtitle: string;
    fieldName: string;
    fieldPhone: string;
    fieldTreatment: string;
    fieldDate: string;
    fieldSlot: string;
    fieldSeverity: string;
    submitBooking: string;
    sendWhatsapp: string;
    reviewsTitle: string;
    timingsTitle: string;
    mapTitle: string;
    getDirections: string;
    privacyPolicy: string;
  }
> = {
  en: {
    navHome: 'Home',
    navTreatments: 'Treatments',
    navDentists: 'Dentists',
    navReviews: 'Reviews',
    navLocation: 'Location',
    navBook: 'Book Visit',
    callClinic: 'Call Clinic',
    chatWhatsapp: 'WhatsApp',
    heroTitle: 'Gentle, Painless Dental Care & Confident Smiles in Green Town, Lahore',
    heroSubtitle:
      'Trusted neighborhood dentistry and family medical care at Shop # 644, Mian Chowk, Hassan Basri Road. Sterile modern equipment, honest guidance, and evening hours until 10:00 PM.',
    heroPrimaryCta: 'Book Dental Appointment',
    heroSecondaryCta: 'Chat on WhatsApp',
    treatmentsTitle: 'Dental Treatments & Fee Guide',
    treatmentsSubtitle:
      'Transparent starting fees with digital X-ray diagnostics and Class-B autoclave sterilization for every patient.',
    bookThis: 'Book This Treatment',
    startingFrom: 'Starting',
    sessionTime: 'Session',
    filterAll: 'All Treatments',
    filterPreventive: 'Preventive',
    filterCosmetic: 'Cosmetic',
    filterOrthodontics: 'Orthodontics',
    filterRestorative: 'Restorative',
    filterSurgical: 'Surgical & Kids',
    galleryTitle: 'Smile Gallery & Clinical Outcomes',
    gallerySubtitle:
      'Conservative cosmetic and restorative treatments planned around natural tooth structure and lasting comfort.',
    specialistTitle: 'Lead Dental Specialist & Sterilization Standards',
    specialistSubtitle:
      'Dedicated clinical care combining gentle local anesthesia, sealed single-use consumables, and clear treatment plans.',
    bookingTitle: 'Book Your Dental Appointment',
    bookingSubtitle:
      'Reserve your preferred consultation slot in seconds and send instant confirmation directly to our clinic WhatsApp desk.',
    fieldName: 'Patient Full Name',
    fieldPhone: 'Phone / WhatsApp Number',
    fieldTreatment: 'Select Dental Treatment',
    fieldDate: 'Preferred Date',
    fieldSlot: 'Preferred Time Slot',
    fieldSeverity: 'Symptoms / Pain Level',
    submitBooking: 'Confirm Appointment',
    sendWhatsapp: 'Send Appointment on WhatsApp',
    reviewsTitle: 'Patient Reviews & Local Trust',
    timingsTitle: 'Clinic Consultation Hours',
    mapTitle: 'Visit Us at Mian Chowk, Green Town',
    getDirections: 'Get Directions on Google Maps',
    privacyPolicy: 'Privacy Policy',
  },
  ur: {
    navHome: 'ہوم',
    navTreatments: 'علاج',
    navDentists: 'ڈاکٹرز',
    navReviews: 'ریویوز',
    navLocation: 'لوکیشن',
    navBook: 'اپائنٹمنٹ',
    callClinic: 'کال کریں',
    chatWhatsapp: 'واٹس ایپ',
    heroTitle: 'گرین ٹاؤن لاہور میں آرام دہ، بے درد ڈینٹل کیئر اور پُراعتماد مسکراہٹ',
    heroSubtitle:
      'دکان نمبر 644، میاں چوک، حسن بصری روڈ، سیکٹر D-2، گرین ٹاؤن لاہور میں جدید جراثیم سے پاک آلات اور رات 10 بجے تک معیاری ڈینٹل و میڈیکل سہولیات۔',
    heroPrimaryCta: 'اپائنٹمنٹ بک کریں',
    heroSecondaryCta: 'واٹس ایپ پر بات کریں',
    treatmentsTitle: 'دانتوں کے علاج اور فیس گائیڈ',
    treatmentsSubtitle:
      'ہر مریض کے لیے آٹو کلیو اسٹرلائزیشن، ڈیجیٹل ایکس رے اور شفاف ابتدائی فیس۔',
    bookThis: 'یہ علاج بک کریں',
    startingFrom: 'ابتدائی فیس',
    sessionTime: 'دورانیہ',
    filterAll: 'تمام علاج',
    filterPreventive: 'صفائی و حفاظت',
    filterCosmetic: 'کاسمیٹک',
    filterOrthodontics: 'بریسز و الائنرز',
    filterRestorative: 'امپلانٹس و آر سی ٹی',
    filterSurgical: 'سرجری و بچے',
    galleryTitle: 'اسمائل گیلری اور علاجی نتائج',
    gallerySubtitle:
      'قدرتی دانتوں کی حفاظت اور آرام دہ مسکراہٹ کے لیے جدید کاسمیٹک اور ریسٹوریٹو علاج۔',
    specialistTitle: 'ڈینٹل اسپیشلسٹ اور صفائی کے معیارات',
    specialistSubtitle:
      'نرم مزاج علاج، مکمل سن کرنے کی محفوظ تکنیک اور 100 فیصد جراثیم سے پاک آلات۔',
    bookingTitle: 'اپنی ڈینٹل اپائنٹمنٹ بک کریں',
    bookingSubtitle:
      'اپنا وقت منتخب کریں اور فوری تصدیق کلینک کے واٹس ایپ نمبر پر بھیجیں۔',
    fieldName: 'مریض کا مکمل نام',
    fieldPhone: 'فون / واٹس ایپ نمبر',
    fieldTreatment: 'دانتوں کا علاج منتخب کریں',
    fieldDate: 'پسندیدہ تاریخ',
    fieldSlot: 'پسندیدہ وقت',
    fieldSeverity: 'تکلیف / علامات کی نوعیت',
    submitBooking: 'اپائنٹمنٹ کنفرم کریں',
    sendWhatsapp: 'واٹس ایپ پر تفصیلات بھیجیں',
    reviewsTitle: 'مریضوں کی آراء اور اعتماد',
    timingsTitle: 'کلینک کے اوقاتِ کار',
    mapTitle: 'میاں چوک، گرین ٹاؤن لاہور میں تشریف لائیں',
    getDirections: 'گوگل میپس پر راستہ دیکھیں',
    privacyPolicy: 'پرائیویسی پالیسی',
  },
  ar: {
    navHome: 'الرئيسية',
    navTreatments: 'العلاجات',
    navDentists: 'الأطباء',
    navReviews: 'التقييمات',
    navLocation: 'الموقع',
    navBook: 'احجز موعداً',
    callClinic: 'اتصل بالعيادة',
    chatWhatsapp: 'واتساب',
    heroTitle: 'رعاية أسنان لطيفة بدون ألم وابتسامة واثقة في غرين تاون، لاهور',
    heroSubtitle:
      'عيادة وقاص الطبية وطب الأسنان في محل رقم 644، ميان تشوك، طريق حسن بصري، غرين تاون لاهور. تعقيم كامل وأجهزة حديثة وساعات عمل مسائية حتى 10 مساءً.',
    heroPrimaryCta: 'احجز موعد أسنان',
    heroSecondaryCta: 'تواصل عبر واتساب',
    treatmentsTitle: 'علاجات الأسنان ودليل الأسعار',
    treatmentsSubtitle:
      'أسعار ابتدائية واضحة مع تشخيص الأشعة الرقمية والتعقيم الكامل بالبخار لكل مريض.',
    bookThis: 'احجز هذا العلاج',
    startingFrom: 'تبدأ من',
    sessionTime: 'المدة',
    filterAll: 'جميع العلاجات',
    filterPreventive: 'وقائي',
    filterCosmetic: 'تجميلي',
    filterOrthodontics: 'تقويم',
    filterRestorative: 'ترميمي',
    filterSurgical: 'جراحة وأطفال',
    galleryTitle: 'معرض الابتسامات والنتائج السريرية',
    gallerySubtitle:
      'خطط تجميلية وترميمية محافظة تحفظ بنية السن الطبيعية وتمنحك راحة دائمة.',
    specialistTitle: 'طبيب الأسنان المختص ومعايير التعقيم',
    specialistSubtitle:
      'رعاية سريرية لطيفة بتخدير مريح وأدوات معقمة أحادية الاستخدام وخطط علاج واضحة.',
    bookingTitle: 'احجز موعدك الآن',
    bookingSubtitle:
      'اختر الوقت المناسب لك وأرسل تأكيد الموعد مباشرة إلى واتساب العيادة.',
    fieldName: 'الاسم الكامل للمريض',
    fieldPhone: 'رقم الهاتف / واتساب',
    fieldTreatment: 'اختر علاج الأسنان',
    fieldDate: 'التاريخ المفضل',
    fieldSlot: 'الفترة الزمنية المفضلة',
    fieldSeverity: 'الأعراض / مستوى الألم',
    submitBooking: 'تأكيد الموعد',
    sendWhatsapp: 'إرسال الموعد عبر واتساب',
    reviewsTitle: 'آراء المرضى وثقة المجتمع',
    timingsTitle: 'ساعات عمل العيادة',
    mapTitle: 'موقعنا في ميان تشوك، غرين تاون',
    getDirections: 'احصل على الاتجاهات في خرائط جوجل',
    privacyPolicy: 'سياسة الخصوصية',
  },
};
