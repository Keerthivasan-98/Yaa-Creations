// One 8-second demonstration per hero product card. The timeline of every scene lives here (seconds from the start),
// so the animation can be re-timed without touching the scene components in components/home/demos.
//
// VIDEO: no licensed footage is in the repository yet, so every `video` is undefined and the cards draw an animated
// UI story from SVG instead. To add a real clip, drop the files in /public/videos/hero and fill `video` below
// (see public/videos/hero/README.md for the brief of each clip). Nothing else needs to change.

export const DEMO_SECONDS = 8;

export type HeroVideo = { webm: string; mp4: string; poster: string };

export type DemoConfig = {
  slug: 'yaaconnect' | 'docmotez' | 'docdentq' | 'turfylock' | 'aarudam-ai';
  /** Background gradient (top, bottom) and the two accents of the scene. */
  palette: { from: string; to: string; accent: string; accent2: string };
  /** Named moments of the story: [start, end] in seconds. */
  cues: Record<string, [number, number]>;
  /** Every string drawn inside the scene. */
  copy: Record<string, string>;
  /** Optional real footage for the background. Played only while this card is the active one. */
  video?: HeroVideo;
  /** What footage to commission or license for this card. */
  videoBrief: string;
};

export const heroDemos: Record<DemoConfig['slug'], DemoConfig> = {
  yaaconnect: {
    slug: 'yaaconnect',
    palette: { from: '#06214a', to: '#0a0b2e', accent: '#22d3ee', accent2: '#3b82f6' },
    cues: {
      office: [0, 1.6], phone: [1, 8], scan: [1.8, 4.6], mesh: [2.4, 4.8], detected: [3.2, 8], liveness: [4.4, 8], marked: [5.6, 8], tick: [6, 8],
    },
    copy: { app: 'Yaa Connect', detected: 'Face Detected', liveness: 'Liveness Verified', marked: 'Attendance Marked Successfully', time: '09:02 AM' },
    videoBrief: 'Employee walks into a modern office, raises a phone and looks at it (waist-up, 8 s, 4:5, no logos, no readable screens).',
  },
  docmotez: {
    slug: 'docmotez',
    palette: { from: '#0b4a8f', to: '#06264d', accent: '#38bdf8', accent2: '#34d399' },
    cues: { search: [0.2, 1.8], doctors: [1.6, 3.4], calendar: [3.2, 5.2], slots: [4.2, 6], booked: [5.8, 7.2], consult: [7, 8] },
    copy: { app: 'DocMotez', search: 'Find a doctor', special: 'Cardiology', doctor: 'Dr. Meera Rao', slot: '10:30 AM', booked: 'Appointment Confirmed', next: 'Consultation starts at 10:30 AM' },
    videoBrief: 'Patient on a sofa searching on a phone, then a doctor-patient consultation in a bright clinic (8 s, 4:5).',
  },
  docdentq: {
    slug: 'docdentq',
    palette: { from: '#0f766e', to: '#0c2f4a', accent: '#5eead4', accent2: '#7dd3fc' },
    cues: { pain: [0.2, 1.6], services: [1.6, 3.4], tooth: [1.4, 8], dentist: [3.2, 4.8], slots: [4.6, 6.2], confirmed: [6, 7.2], smile: [7, 8] },
    copy: { app: 'Doc DentQ', pain: 'Tooth Pain', s1: 'Tooth Pain', s2: 'Dental Checkup', s3: 'Teeth Cleaning', s4: 'Braces', dentist: 'Dr. Arun · Dentist', slot: 'Fri · 5:00 PM', confirmed: 'Dental Appointment Confirmed' },
    videoBrief: 'Person holding their cheek, then smiling in a clean dental clinic reception (8 s, 4:5, no procedures).',
  },
  turfylock: {
    slug: 'turfylock',
    palette: { from: '#052e16', to: '#04130b', accent: '#a3e635', accent2: '#22c55e' },
    cues: { lights: [0, 1.4], nearby: [1, 3], live: [2.4, 4.4], slot: [3.8, 5.4], booked: [5.2, 6.4], play: [6.2, 8] },
    copy: { app: 'TurfyLock', nearby: 'Turfs near you', v1: 'Box Cricket Arena', v2: 'Indoor Turf 5s', live: '3 slots open', slot: '7:00 – 8:00 PM', booked: 'Turf Booked' },
    videoBrief: 'Indoor cricket turf under floodlights, then friends playing a quick match (8 s, 4:5, no visible brands).',
  },
  'aarudam-ai': {
    slug: 'aarudam-ai',
    palette: { from: '#2a0a5e', to: '#0b0a2a', accent: '#fbbf24', accent2: '#a78bfa' },
    cues: { family: [0.2, 2.2], chart: [2, 8], details: [3, 8], insight: [5, 8] },
    copy: { app: 'AARUDAM AI', f1: 'Father', f2: 'Mother', f3: 'Son', f4: 'Daughter', raasi: 'Raasi · Simha', nakshatra: 'Nakshatra · Magha', insight: 'A good week to start something new. Trust your instincts.', ai: 'AI insight' },
    videoBrief: 'South Indian family of four looking together at a phone in a warm living room (8 s, 4:5).',
  },
};
