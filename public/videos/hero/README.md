# Hero product footage (not yet added)

The hero cards currently draw their own animated UI stories, so no video is required to run the site.
To add real footage, put the files here and fill `video` for the product in `src/data/heroDemos.ts`:

    video: { webm: '/videos/hero/yaaconnect.webm', mp4: '/videos/hero/yaaconnect.mp4', poster: '/videos/hero/yaaconnect.webp' }

Each clip: 8 seconds, 4:5 portrait (about 720x900), silent, looping, under 1.2 MB as WebM (VP9) with an H.264 MP4 fallback,
and a WebP poster of the first frame. Use only footage you own or have licensed, with no readable logos or screens.

| File name | Brief |
|---|---|
| yaaconnect | Employee walks into a modern office, raises a phone and looks at it (waist-up). |
| docmotez | Patient on a sofa searching on a phone, then a doctor-patient consultation in a bright clinic. |
| docdentq | Person holding their cheek, then smiling in a clean dental clinic reception. No procedures. |
| turfylock | Indoor cricket turf under floodlights, then friends playing a quick match. |
| aarudam-ai | South Indian family of four looking together at a phone in a warm living room. |

The app screens drawn over the footage stay as SVG, so the footage must not contain readable phone screens.
