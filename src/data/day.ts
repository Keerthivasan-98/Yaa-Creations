// "One day, five apps": the hero follows one ordinary day, and each YAA product appears when someone would use it.
// One `active` index (0-4) drives the sky, the orb, the caption, the tab and the progress bar.
export const SCENE_MS = 6000;

export type DayScene = {
  slug: 'yaaconnect' | 'docmotez' | 'docdentq' | 'turfylock' | 'aarudam-ai';
  time: string;
  /** Sky, top to bottom. */
  sky: [string, string, string];
  /** Where the orb sits (percent of the stage), its size and colours: the sun by day, the moon at night. */
  orb: { x: number; y: number; size: number; color: string; ring: string; glow: string };
  caption: string;
};

export const dayScenes: DayScene[] = [
  { slug: 'yaaconnect', time: '9:00 AM', sky: ['#ffd98a', '#ffcf9e', '#fdeccd'], orb: { x: 16, y: 26, size: 15, color: '#ffc94d', ring: 'rgb(255 201 77 / 0.25)', glow: 'rgb(255 201 77 / 0.6)' },
    caption: 'Attendance marked in two seconds with face liveness.' },
  { slug: 'docmotez', time: '12:00 PM', sky: ['#3d9bff', '#8fcdff', '#e3f3ff'], orb: { x: 50, y: 9, size: 15, color: '#fff3b0', ring: 'rgb(255 243 176 / 0.3)', glow: 'rgb(255 243 176 / 0.7)' },
    caption: 'A patient books a slot and the doctor’s card appears.' },
  { slug: 'docdentq', time: '3:00 PM', sky: ['#ff9f5a', '#ffd2a0', '#fff0d8'], orb: { x: 80, y: 22, size: 15, color: '#ffb347', ring: 'rgb(255 179 71 / 0.25)', glow: 'rgb(255 179 71 / 0.6)' },
    caption: 'The tooth chart updates and the bill is sent before the patient leaves.' },
  { slug: 'turfylock', time: '6:30 PM', sky: ['#4a2377', '#e8553d', '#ffb15c'], orb: { x: 86, y: 52, size: 17, color: '#ff6a2f', ring: 'rgb(255 106 47 / 0.25)', glow: 'rgb(255 106 47 / 0.65)' },
    caption: 'The slot flips to Locked, the floodlights come on and the game is on.' },
  { slug: 'aarudam-ai', time: '9:00 PM', sky: ['#080131', '#150a52', '#2b1a78'], orb: { x: 24, y: 17, size: 11, color: '#eef0ff', ring: 'rgb(200 210 255 / 0.2)', glow: 'rgb(200 210 255 / 0.5)' },
    caption: 'A family birth chart and today’s horoscope, in one place.' },
];
