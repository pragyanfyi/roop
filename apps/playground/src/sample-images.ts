// Pictures drawn here as SVG, so the demos can crop and export them without loading anything from
// another origin.
const svg = (width: number, height: number, content: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${content}</svg>`,
  )}`;

/** Hills under a low sun, 960 by 640. */
export const landscape = svg(
  960,
  640,
  `<defs>
    <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#27457a"/><stop offset=".55" stop-color="#e58a6b"/><stop offset="1" stop-color="#ffd79a"/></linearGradient>
    <linearGradient id="near" x2="0" y2="1"><stop stop-color="#1f5a4c"/><stop offset="1" stop-color="#0d2b2a"/></linearGradient>
  </defs>
  <rect width="960" height="640" fill="url(#sky)"/>
  <circle cx="670" cy="215" r="70" fill="#fff3d6"/>
  <path d="M0 400 170 230l110 110 130-170 190 220 120-90 240 170v170H0Z" fill="#6d5a86"/>
  <path d="m410 170 62 72-40-8-26 22-22-20-26 4Z" fill="#fff"/>
  <path d="M0 460q180-110 380-30t580-40v250H0Z" fill="#35796a"/>
  <path d="M0 540q240-90 480-20t480-30v150H0Z" fill="url(#near)"/>
  <path d="m150 540 34-110 34 110Zm66 6 26-84 26 84Z" fill="#0d2b2a"/>`,
);

/** A face to center in a round frame, 800 by 1000. */
export const portrait = svg(
  800,
  1000,
  `<rect width="800" height="1000" fill="#f2c14e"/>
  <circle cx="650" cy="180" r="220" fill="#f7d98b"/>
  <path d="M90 1000q10-270 310-270t310 270Z" fill="#2f4b7c"/>
  <path d="M335 610h130v150q-65 60-130 0Z" fill="#c98260"/>
  <ellipse cx="400" cy="470" rx="150" ry="185" fill="#e09a74"/>
  <path d="M235 470q-30-250 170-250t165 250q-40-130-130-150-110 60-205 150Z" fill="#43281f"/>
  <circle cx="345" cy="480" r="13" fill="#2b1a14"/><circle cx="458" cy="480" r="13" fill="#2b1a14"/>
  <path d="M345 560q55 45 112 0" fill="none" stroke="#8a4a38" stroke-width="10" stroke-linecap="round"/>`,
);

/** White on one side and black on the other, 800 by 500: the hardest picture to see a frame on. */
export const contrast = svg(
  800,
  500,
  `<rect width="800" height="500" fill="#fff"/><path d="M400 0h400v500H400Z" fill="#000"/>
  <path d="M0 400h200v100H0Z" fill="#808080"/><path d="M600 0h200v100H600Z" fill="#808080"/>`,
);
