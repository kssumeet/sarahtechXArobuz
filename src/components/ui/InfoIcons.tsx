/** Infographic icon set — 24px grid, 1.5px stroke, round caps. Decorative (aria-hidden). */
type P = { className?: string; size?: number };
const svg = (size = 22, className = "", d: React.ReactNode) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
    focusable="false"
    className={className}
  >
    {d}
  </svg>
);

export const IconSearch = ({ size, className }: P) => svg(size, className, <><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></>);
export const IconMegaphone = ({ size, className }: P) => svg(size, className, <><path d="M3 10v4h4l7 4V6L7 10H3Z" /><path d="M17.5 9a4 4 0 0 1 0 6" /></>);
export const IconCursor = ({ size, className }: P) => svg(size, className, <><path d="m5 4 6 15 2.2-6.3L19.5 10.5 5 4Z" /></>);
export const IconCart = ({ size, className }: P) => svg(size, className, <><path d="M3 4h2.5l2.2 10.5h10L20 7.5H6.4" /><circle cx="9" cy="19" r="1.3" /><circle cx="17" cy="19" r="1.3" /></>);
export const IconRepeat = ({ size, className }: P) => svg(size, className, <><path d="M4 12a7 7 0 0 1 12-5l2 2" /><path d="M18 4v5h-5" /><path d="M20 12a7 7 0 0 1-12 5l-2-2" /><path d="M6 20v-5h5" /></>);
export const IconChart = ({ size, className }: P) => svg(size, className, <><path d="M4 20h16" /><path d="M6 16l4-5 3 3 5-7" /><path d="M15 7h3v3" /></>);
export const IconDatabase = ({ size, className }: P) => svg(size, className, <><ellipse cx="12" cy="6" rx="7" ry="2.5" /><path d="M5 6v12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6" /><path d="M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5" /></>);
export const IconBolt = ({ size, className }: P) => svg(size, className, <path d="M13 3 5 13.5h6L10 21l8-10.5h-6L13 3Z" />);
export const IconSpark = ({ size, className }: P) => svg(size, className, <><path d="M12 3v4M12 17v4M3 12h4M17 12h4" /><path d="m12 8 1.3 2.7L16 12l-2.7 1.3L12 16l-1.3-2.7L8 12l2.7-1.3L12 8Z" /></>);
export const IconBroadcast = ({ size, className }: P) => svg(size, className, <><circle cx="12" cy="12" r="2" /><path d="M8 8a5.7 5.7 0 0 0 0 8M16 8a5.7 5.7 0 0 1 0 8M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14" /></>);
export const IconTarget = ({ size, className }: P) => svg(size, className, <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><circle cx="12" cy="12" r="0.8" fill="currentColor" /></>);
export const IconBrush = ({ size, className }: P) => svg(size, className, <><path d="M14 4 20 10l-8.5 8.5a3 3 0 0 1-2.1.9H5.5v-3.9a3 3 0 0 1 .9-2.1L14 4Z" /><path d="m12 6 6 6" /></>);
export const IconCode = ({ size, className }: P) => svg(size, className, <><path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" /></>);
export const IconTrend = ({ size, className }: P) => svg(size, className, <><path d="M3 17 9 11l4 4 8-8" /><path d="M15 7h6v6" /></>);
export const IconFlag = ({ size, className }: P) => svg(size, className, <><path d="M5 21V4" /><path d="M5 4h11l-2 4 2 4H5" /></>);
export const IconX = ({ size, className }: P) => svg(size, className, <path d="m7 7 10 10M17 7 7 17" />);
export const IconCheck = ({ size, className }: P) => svg(size, className, <path d="m5 12.5 4.5 4.5L19 7.5" />);

/* ---- extended set (v12c): same 24px grid / 1.5px stroke ---- */
export const IconMail = ({ size, className }: P) => svg(size, className, <><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m4 7 8 6 8-6" /></>);
export const IconUsers = ({ size, className }: P) => svg(size, className, <><circle cx="9" cy="8" r="3.2" /><path d="M3 19c.6-3.2 3-5 6-5s5.4 1.8 6 5" /><path d="M16 4.6a3.2 3.2 0 0 1 0 6.3M18 14.2c1.6.7 2.7 2.4 3 4.8" /></>);
export const IconEye = ({ size, className }: P) => svg(size, className, <><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" /><circle cx="12" cy="12" r="3" /></>);
export const IconLayout = ({ size, className }: P) => svg(size, className, <><rect x="3" y="4" width="18" height="16" rx="2.5" /><path d="M3 9h18M9 9v11" /></>);
export const IconPen = ({ size, className }: P) => svg(size, className, <><path d="M15.5 4.5 19.5 8.5 8.5 19.5H4.5v-4L15.5 4.5Z" /><path d="m13.5 6.5 4 4" /></>);
export const IconPhone = ({ size, className }: P) => svg(size, className, <><rect x="6.5" y="2.5" width="11" height="19" rx="2.5" /><path d="M10.5 18.5h3" /></>);
export const IconStar = ({ size, className }: P) => svg(size, className, <path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9L12 3.5Z" />);
export const IconQuote = ({ size, className }: P) => svg(size, className, <><path d="M5 17c0-4.5 1.2-7.4 4-9.5M5 17h4v-4H5" /><path d="M14 17c0-4.5 1.2-7.4 4-9.5M14 17h4v-4h-4" /></>);
export const IconRocket = ({ size, className }: P) => svg(size, className, <><path d="M14 4.5c3.5-1 5.5 0 5.5 0s1 2-0 5.5L13 16.5 7.5 11 14 4.5Z" /><circle cx="15" cy="9" r="1.6" /><path d="M7.5 11 4 10.5 6.5 8h4M13 16.5l.5 3.5 2.5-2.5v-4M6 15c-1.5.5-2 2.5-2 5 2.5 0 4.5-.5 5-2" /></>);
export const IconCalendar = ({ size, className }: P) => svg(size, className, <><rect x="3.5" y="5" width="17" height="15" rx="2.5" /><path d="M3.5 10h17M8 3v4M16 3v4" /></>);
export const IconClipboard = ({ size, className }: P) => svg(size, className, <><rect x="5" y="4.5" width="14" height="16" rx="2.5" /><path d="M9 4.5V3.5h6v1M9 11h6M9 15h4" /></>);
export const IconCompass = ({ size, className }: P) => svg(size, className, <><circle cx="12" cy="12" r="8.5" /><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" /></>);
export const IconPie = ({ size, className }: P) => svg(size, className, <><path d="M12 3.5a8.5 8.5 0 1 0 8.5 8.5H12V3.5Z" /><path d="M15 3.9A8.5 8.5 0 0 1 20.1 9H15V3.9Z" /></>);
export const IconGauge = ({ size, className }: P) => svg(size, className, <><path d="M4 17a8 8 0 1 1 16 0" /><path d="m12 17 4-5" /><circle cx="12" cy="17" r="1.2" /></>);
export const IconHeart = ({ size, className }: P) => svg(size, className, <path d="M12 19.5s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.5c0 5.6-7.5 10-7.5 10Z" />);
export const IconGlobe = ({ size, className }: P) => svg(size, className, <><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.5 2.5 3.5 5.5 3.5 8.5s-1 6-3.5 8.5c-2.5-2.5-3.5-5.5-3.5-8.5s1-6 3.5-8.5Z" /></>);
export const IconLayers = ({ size, className }: P) => svg(size, className, <><path d="m12 3.5 8.5 4.5-8.5 4.5L3.5 8 12 3.5Z" /><path d="m3.5 12 8.5 4.5 8.5-4.5M3.5 16l8.5 4.5 8.5-4.5" /></>);
export const IconAward = ({ size, className }: P) => svg(size, className, <><circle cx="12" cy="9" r="5.5" /><path d="m8.5 13.5-1.5 7 5-2.5 5 2.5-1.5-7" /></>);
export const IconMessage = ({ size, className }: P) => svg(size, className, <path d="M4 5.5h16v10.5H9.5L5 19.5v-3.5H4V5.5Z" />);
export const IconTrophy = ({ size, className }: P) => svg(size, className, <><path d="M7.5 4.5h9v4a4.5 4.5 0 0 1-9 0v-4Z" /><path d="M7.5 6.5H4.5a3 3 0 0 0 3 3.5M16.5 6.5h3a3 3 0 0 1-3 3.5M12 13v3.5M8.5 20h7M9.5 16.5h5V20h-5z" /></>);
export const IconClock = ({ size, className }: P) => svg(size, className, <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>);
export const IconBulb = ({ size, className }: P) => svg(size, className, <><path d="M9 17.5h6M10 20.5h4M12 3.5a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.8v1.3h5v-1.3c0-.7.4-1.4 1-1.8A6 6 0 0 0 12 3.5Z" /></>);
export const IconBuilding = ({ size, className }: P) => svg(size, className, <><rect x="5" y="3.5" width="14" height="17" rx="1.5" /><path d="M9 7.5h1.5M13.5 7.5H15M9 11h1.5M13.5 11H15M9 14.5h1.5M13.5 14.5H15M10.5 20.5v-3h3v3" /></>);
export const IconArrowUp = ({ size, className }: P) => svg(size, className, <path d="M12 19V5M6 11l6-6 6 6" />);
export const IconBook = ({ size, className }: P) => svg(size, className, <><path d="M4 5.5A2 2 0 0 1 6 3.5h13v14H6a2 2 0 0 0-2 2v-14Z" /><path d="M4 19.5a2 2 0 0 0 2 2h13v-4M8.5 7.5h6" /></>);
export const IconTag = ({ size, className }: P) => svg(size, className, <><path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7a1 1 0 0 1 .7.3l7.6 7.6a1 1 0 0 1 0 1.4l-7.7 7.7a1 1 0 0 1-1.4 0l-7.6-7.6a1 1 0 0 1-.3-.7Z" /><circle cx="8" cy="8" r="1.5" /></>);
