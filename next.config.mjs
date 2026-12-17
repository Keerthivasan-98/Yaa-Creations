// Old WordPress URLs -> new routes, so existing search rankings and links carry over.
const posts = [
  'how-custom-software-development-is-transforming-healthcare-in-2025',
  'maximizing-roi-through-strategic-ux-ui-design',
  'the-rise-of-mobile-first-banking-trends-and-innovations',
  'the-future-of-retail-omnichannel-integration-strategies',
  'essential-considerations-for-application-maintenance-and-support',
  'scaling-your-development-team-a-guide-to-effective-staff-augmentation',
];
const redirects = {
  '/leading-software-development-company': '/about',
  '/software-development-services': '/services',
  '/custom-software-development': '/services/custom-software-development',
  '/mobile-app-development-services': '/services/mobile-app-development',
  '/web-application-development': '/services/web-application-development',
  '/ui-ux-design-services': '/services/ui-ux-design',
  '/software-maintenance-support-services': '/services/maintenance-support',
  '/staff-augmentation': '/services/staff-augmentation',
  '/ai-ml-development-services': '/services/ai-machine-learning',
  '/contact-us': '/contact',
  '/blog-software-development-trends-2025': '/insights',
  '/privacy-policy-2': '/privacy-policy',
  '/home-1': '/',
  '/shop': '/products',
  '/category/:path*': '/insights',
  '/author/:path*': '/insights',
  ...Object.fromEntries(posts.map((s) => [`/${s}`, `/insights/${s}`])),
};

/** @type {import('next').NextConfig} */
export default {
  outputFileTracingRoot: import.meta.dirname,
  poweredByHeader: false,
  experimental: { inlineCss: true },
  images: { formats: ['image/avif', 'image/webp'] },
  async redirects() {
    return [
      ...Object.entries(redirects).map(([source, destination]) => ({ source, destination, permanent: true })),
      // The portfolio only repeated the products. Temporary redirect, so it can return with client case studies.
      // Industry pages were removed; the homepage keeps the list.
      { source: '/industries/:path*', destination: '/#industries', permanent: false },
      { source: '/portfolio/:path*', destination: '/products', permanent: false },
    ];
  },
  async headers() {
    return [{
      source: '/(.*)',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ],
    }];
  },
};
