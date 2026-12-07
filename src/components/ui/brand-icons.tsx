import type { SVGProps } from "react";

/* Line-style brand glyphs drawn to match Lucide's 24px / 1.5 stroke grid. */
type P = SVGProps<SVGSVGElement> & { size?: number };

const base = (size = 18): SVGProps<SVGSVGElement> => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
});

export const InstagramIcon = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" stroke="none" />
  </svg>
);

export const FacebookIcon = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M13.5 21v-7.5h2.25l.4-2.75H13.5V9.2c0-.8.3-1.35 1.4-1.35h1.35V5.4a17 17 0 0 0-1.95-.1c-2 0-3.3 1.2-3.3 3.4v2.05H8.75v2.75H11V21" />
  </svg>
);

export const PinterestIcon = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M10.6 20.6 12 14.6" />
    <path d="M10.2 14.2c.5 1 1.4 1.4 2.4 1.4 2.4 0 3.9-2.2 3.9-4.7 0-2.6-2-4.4-4.6-4.4-3 0-4.7 2.1-4.7 4.3 0 1 .4 2.1 1.2 2.5" />
  </svg>
);

export const TikTokIcon = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5" />
    <path d="M14 3c.4 2.6 2.1 4.3 4.8 4.6" />
  </svg>
);

export const WhatsAppIcon = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M3.6 20.4 4.9 16.3A8.5 8.5 0 1 1 8 19.3Z" />
    <path d="M9.1 8.3c.2-.4.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.6l-.5.6c-.1.1-.1.3 0 .5a6 6 0 0 0 2.7 2.6c.2.1.4.1.5 0l.6-.7c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.3.3.5 0 .5-.2 1.2-.7 1.5-.5.4-1.3.6-2.2.3a9 9 0 0 1-5.3-4.7c-.5-1.1-.4-2 .0-2.6Z" />
  </svg>
);
