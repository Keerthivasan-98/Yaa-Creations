# YAA Creations website

Next.js 15 (App Router), TypeScript, Tailwind CSS v4 and shadcn-style components.
Animation: Motion, GSAP ScrollTrigger, Lenis, React Bits `GradientWaves`, React Three Fiber and Lottie.

```bash
npm install
npm run dev                      # http://localhost:3000
npm run build && npm start       # production
```

## Before going live

1. **Contact form:** copy `.env.example` to `.env.local` and set the SMTP values. Until then the form shows an error and offers email instead. Send a real test enquiry afterwards.
2. **Analytics:** set `NEXT_PUBLIC_GA_ID=G-6S238DDPQJ` in production.
3. **Hosting:** needs a Node.js host (Vercel, or a VPS running `npm start`). It is not a static export.
4. **Review content:** service, industry, FAQ and article copy was newly written or edited from the old site.
5. **Upgrade:** `npm audit` reports a PostCSS advisory bundled with Next 15. Upgrade to Next 16 and rebuild.
6. **Search Console:** submit `/sitemap.xml` after launch. Old WordPress URLs already redirect.

`lightningcss-win32-x64-msvc` is listed under `optionalDependencies` because npm failed to install it automatically on the build machine. It is ignored on other platforms.

## Where to edit

| What | File |
| --- | --- |
| Contacts, stats, FAQs, testimonials | `src/data/site.ts` |
| Services, industries, products, articles | `src/data/*.ts` |
| Privacy and terms | `src/data/legal.ts` |
| Colours, fonts, keyframes | `src/app/globals.css` |
| Animation helpers | `src/components/motion.tsx` |
| Homepage sections | `src/app/page.tsx`, `src/components/home/` |

Sitemap, structured data and `/llms.txt` are generated from the data files.
# Yaa-Creations
