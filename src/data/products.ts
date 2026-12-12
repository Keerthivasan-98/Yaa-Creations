import { BadgePercent, Bell, Bot, CalendarCheck, ChartColumn, ClipboardList, Clock, Cloud, Compass, CreditCard, FileText, FolderHeart, Gauge, Grid3x3, Heart, Hourglass, Languages, MapPin, MessageCircle, Orbit, Package, Pill, QrCode, Receipt, ScanFace, ScanLine, Search, Smartphone, Stethoscope, Store, Sun, Trophy, UserPlus, Users, Video, Wallet, type LucideIcon } from 'lucide-react';
// Feature lists follow each product’s own website, checked 12 December 2026.
// Full product detail is shown on /products only. Other pages use `name`, `category` and `tagline` and link there.
export type Product = {
  slug: string; name: string; category: string; industry: string; url: string; cta: string;
  image: string; imageAlt: string; imageSize: [number, number]; frame: 'phone' | 'site';
  tagline: string; summary: string; features: [string, string, LucideIcon][]; benefits: string[]; platforms: string[];
  demo?: string; stores?: [string, string][]; // only links published on the product’s own website
};

export const products: Product[] = [
  {
    slug: 'yaaconnect', name: 'Yaa Connect', category: 'AI-Powered HRMS Software', industry: 'HR Technology',
    url: 'https://yaaconnect.com/', cta: 'Request Demo', image: '/images/yaaconnect-app.webp', imageSize: [946, 1024], frame: 'phone',
    imageAlt: 'Yaa Connect HRMS mobile app showing the analytics overview and face-recognition attendance screens',
    demo: 'https://yaaconnect.com/book-demo/',
    tagline: 'Attendance and payroll, joined up.',
    summary: 'Automate attendance, payroll and HR workflows on web and mobile. AI face-liveness and geo-fenced attendance feed shifts, leave and salary processing directly.',
    features: [
      ['Face liveness attendance', 'AI face-liveness detection and geo-fencing that stops proxy attendance.', ScanFace],
      ['Payroll automation', 'Attendance-linked salary, tax and compliance processing.', Wallet],
      ['Leave and shift management', 'Leave requests, shift rules and automated work-time tracking.', CalendarCheck],
      ['Recruitment and onboarding', 'Candidates become employee profiles, with digital documents and policy assignment.', UserPlus],
      ['Employee management', 'Every record, role and department in one central place.', Users],
      ['Field staff tracking', 'Location-based visibility for distributed teams.', MapPin],
      ['Performance management', 'Evaluations informed by attendance and role data.', Gauge],
      ['Reports and analytics', 'Real-time workforce insight and audit-ready records.', ChartColumn],
      ['Notifications and announcements', 'Approvals and company updates on web and mobile.', Bell],
    ],
    benefits: ['Less manual reconciliation', 'Faster approval cycles', 'Clear records for audits', 'Self-service for employees on mobile'],
    platforms: ['Web', 'Mobile app'],
  },
  {
    slug: 'docmotez', name: 'DocMotez', category: 'Clinical & Healthcare Management Platform', industry: 'Healthcare',
    url: 'https://docmotez.com/', cta: 'Request Demo', image: '/images/docmotez-app.webp', imageSize: [849, 1519], frame: 'phone',
    imageAlt: 'DocMotez mobile app home screen with a Book Appointment button',
    stores: [
      ['Patient app on Google Play', 'https://play.google.com/store/apps/details?id=com.docmotez.patient'],
      ['Patient app on App Store', 'https://apps.apple.com/in/app/docmotez-patient/id6737776631'],
      ['Doctor app on Google Play', 'https://play.google.com/store/apps/details?id=com.docmotez.doctor'],
      ['Doctor app on App Store', 'https://apps.apple.com/in/app/docmotez-doctor/id6738863082'],
    ],
    tagline: 'Care for patients, doctors and pharmacies.',
    summary: 'A connected platform for patients, doctors and pharmacies, covering booking, consultation, records and prescriptions.',
    features: [
      ['Patient management', 'Registration, sign-in and medical history in one place.', Users],
      ['AI-powered appointments', 'Smart scheduling with reminders before each visit.', CalendarCheck],
      ['Video consultation', 'Encrypted teleconsultation from mobile or desktop.', Video],
      ['Doctor management', 'Schedules, consultation fees and patient queues.', Stethoscope],
      ['E-prescriptions', 'Digital prescriptions that patients can access any time.', FileText],
      ['Health records', 'History, imaging and prescriptions that travel with the patient.', FolderHeart],
      ['Pharmacy management', 'Pharmacists connected directly to the prescription.', Pill],
      ['Patient billing', 'Billing handled inside the same platform.', Receipt],
      ['Separate doctor and patient apps', 'Each on Android and iOS.', Smartphone],
    ],
    benefits: ['Fewer scheduling bottlenecks', 'Patient history available when needed', 'Care beyond the clinic', 'Less paperwork'],
    platforms: ['Web', 'iOS app', 'Android app'],
  },
  {
    slug: 'docdentq', name: 'Doc DentQ', category: 'Dental Clinic Management App', industry: 'Healthcare',
    url: 'https://docdentq.docmotez.com/', cta: 'Request Demo', image: '/images/docdentq-web.jpg', imageSize: [1280, 630], frame: 'site',
    imageAlt: 'Doc DentQ website: manage your dental clinic from booking to billing',
    tagline: 'A dental practice, from booking to billing.',
    summary: 'Clinic software built for dentistry, bringing appointments, patient records, billing and pharmacy into one app for single-chair and multi-doctor practices.',
    features: [
      ['Appointment booking', 'Conflict-free scheduling with automated reminders.', CalendarCheck],
      ['Dental records and follow-ups', 'Clinical notes and history in one patient timeline.', FolderHeart],
      ['Tooth-wise X-rays', 'X-rays filed by tooth and reviewed in seconds.', ScanLine],
      ['Billing and invoicing', 'Professional invoices generated in seconds.', Receipt],
      ['WhatsApp sharing', 'Send invoices and prescriptions straight to the patient.', MessageCircle],
      ['Treatment packages', 'Treatment plans presented clearly to patients.', Package],
      ['Pharmacy module', 'Live medicine inventory and digital prescriptions.', Pill],
      ['Dispensing logs', 'Automated logs and patient safety checks.', ClipboardList],
      ['Secure cloud access', 'Run the clinic from any device, with multilingual support.', Cloud],
    ],
    benefits: ['Fewer missed appointments', 'Quicker collections', 'Complete history at the chair', 'Cloud access from any device'],
    platforms: ['Web', 'Mobile app'],
  },
  {
    slug: 'turfylock', name: 'TurfyLock', category: 'Sports Turf Booking Platform', industry: 'Sports',
    url: 'https://turfylock.com/', cta: 'Visit TurfyLock', image: '/images/turfylock-web.jpg', imageSize: [1280, 800], frame: 'site',
    imageAlt: 'TurfyLock website: find your turf, lock your slot',
    stores: [
      ['Get it on Google Play', 'https://play.google.com/store/apps/details?id=com.turfylock.app'],
      ['Download on the App Store', 'https://apps.apple.com/us/app/turfylock/id6768911020'],
    ],
    tagline: 'Find a turf and lock your slot.',
    summary: 'Players discover turfs, see live availability and pay online. Venue owners list their grounds and manage bookings from the same platform.',
    features: [
      ['Venue discovery', 'Browse turfs and arenas near you, filtered by sport.', Search],
      ['Live availability', 'Real-time slots with no phone calls or waiting.', Clock],
      ['Instant booking and payment', 'Pay in part or in full by UPI or card.', CreditCard],
      ['QR check-in', 'Scan your code on arrival at the venue.', QrCode],
      ['Tournament hub', 'Join or organise local tournaments and leagues.', Trophy],
      ['Offers and promo codes', 'Deals and cashback applied at booking.', BadgePercent],
      ['Favourite venues', 'Save the grounds you use for faster rebooking.', Heart],
      ['Booking notifications', 'Confirmations, cancellations and reminders.', Bell],
      ['Tools for venue owners', 'List a turf and manage its bookings.', Store],
    ],
    benefits: ['No phone calls to book', 'Booking notifications', 'Promo codes and offers', 'More visibility for venues'],
    platforms: ['Web', 'iOS app', 'Android app'],
  },
  {
    slug: 'aarudam-ai', name: 'AARUDAM AI', category: 'AI-Powered Astrology App', industry: 'Astrology',
    url: 'https://aarudamai.com/', cta: 'Visit AARUDAM AI', image: '/images/aarudam-ai-web.jpg', imageSize: [1280, 800], frame: 'site',
    imageAlt: 'AARUDAM AI website showing the app’s daily horoscope screen',
    tagline: 'Tamil and Vedic astrology with an AI assistant.',
    summary: 'A mobile app that pairs Tamil and Vedic astrology traditions with AI, giving readings based on each person’s birth details.',
    features: [
      ['Daily horoscope', 'Predictions for your zodiac sign each day.', Sun],
      ['Raasi finder', 'Your sign calculated from exact birth details.', Compass],
      ['Birth chart', 'The sky as it was at the moment of birth.', Orbit],
      ['Kundli view', 'Planetary positions and their influences.', Grid3x3],
      ['Family chart', 'Charts for family members in one account.', Users],
      ['Compatibility matching', 'Compare two profiles for matchmaking.', Heart],
      ['Lifetime predictions', 'Long-term forecasts for the years ahead.', Hourglass],
      ['AI astrology assistant', 'Chat answers within Tamil astrology traditions.', Bot],
      ['Multi-language app', 'With dark mode and Tamil astrology formats.', Languages],
    ],
    benefits: ['Raasi and Nakshatram support', 'Family profiles in one account', 'Multi-language', 'Free to start'],
    platforms: ['Mobile app'],
  },
];
