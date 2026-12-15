// Press coverage, shown in full on /achievements only. Figures are as reported by these publications (2026).
export const founder = 'Eswaran Arumugam';

export const highlights = [
  { value: '₹1.5 Cr', label: 'Worth of projects in 2025' },
  { value: '26', label: 'People on the team' },
  { value: '7', label: 'Countries with clients' },
  { value: '2', label: 'Laptops it started with, on ₹1 lakh' },
];

export const publicProjects: [string, string][] = [
  ['Tiruppur Municipal Corporation', 'A survey of Class 10 and 12 government school students, covering results, subject preferences and higher-education plans.'],
  ['Salem Medical College Hospital', 'A QR-code identification system for patient attendants, recording who enters and leaves the hospital.'],
];

// Each image is the lead image of its article, saved from the publication's page in December 2026 and shown uncropped.
// The two newspapers credit their photo to the founder's own Instagram account; the YourStory one is its cover graphic.
export const press: { publication: string; date: string; title: string; note: string; url: string; image: string; imageSize: [number, number]; imageAlt: string }[] = [
  {
    publication: 'YourStory', date: '2026-09-16',
    title: 'From a Namakkal village to seven countries',
    note: 'An interview with the founder about building a software company outside the big IT cities.',
    url: 'https://yourstory.com/2026/09/yaa-creations-namakkal-software-startup-rs-1-5-crore-revenue',
    image: '/images/press/yourstory.webp', imageSize: [1600, 800],
    imageAlt: 'YourStory’s cover for the article: the Yaa Creations logo and the line “We Make IT Happen”',
  },
  {
    publication: 'The Times of India', date: '2026-11-11',
    title: 'A farmer’s son and a software company in Namakkal',
    note: 'The route from a nine-year career in Chennai to a team working from Rasipuram.',
    url: 'https://timesofindia.indiatimes.com/life-style/people/a-farmers-son-watched-his-villages-fortunes-depend-on-farming-today-his-namakkal-software-company-has-26-employees-clients-in-seven-countries-and-rs-1-5-crore-in-annual-project-revenue/articleshow/135701684.cms',
    image: '/images/press/times-of-india.webp', imageSize: [1280, 720],
    imageAlt: `${founder} speaking at a lectern, as pictured in The Times of India`,
  },
  {
    publication: 'The Economic Times', date: '2026-11-11',
    title: 'From two laptops to a Rs 1.5-crore software business',
    note: 'How the company restarted near the founder’s village and grew its project work year on year.',
    url: 'https://m.economictimes.com/news/new-updates/farmers-son-from-small-tamil-nadu-village-builds-rs-1-5-crore-software-business-after-quitting-nine-year-chennai-it-career-starting-with-just-two-laptops/articleshow/135726070.cms',
    image: '/images/press/economic-times.webp', imageSize: [1200, 900],
    imageAlt: `Two photos of ${founder} among coconut palms, as pictured in The Economic Times`,
  },
];
