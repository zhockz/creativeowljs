// Small line icons used across the site (stroke = currentColor unless noted).
type P = { className?: string };
const base = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export const ArrowRight = (p: P) => (<svg {...base} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>);
export const CameraSimple = (p: P) => (<svg {...base} {...p}><path d="M4 8h3l2-2.5h6L17 8h3v11H4z" /><circle cx="12" cy="13" r="3.5" /></svg>);
export const CodeBrackets = (p: P) => (<svg {...base} {...p}><path d="M8 8l-4 4 4 4M16 8l4 4-4 4" /></svg>);
export const Target = (p: P) => (<svg {...base} {...p}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4" /><path d="M12 3v3M12 18v3M3 12h3M18 12h3" /></svg>);
export const Bolt = (p: P) => (<svg {...base} {...p}><path d="M13 2L4 14h7l-1 8 9-12h-7z" /></svg>);
export const Heart = (p: P) => (<svg {...base} {...p}><path d="M12 21s-7-4.5-7-11a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 6.5-7 11-7 11z" /></svg>);
export const Mail = (p: P) => (<svg {...base} {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>);
export const Clock = (p: P) => (<svg {...base} {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>);
export const Send = (p: P) => (<svg {...base} {...p}><path d="M22 2L11 13M22 2l-7 20-4-9-9-4z" /></svg>);
export const ArrowUp = (p: P) => (<svg {...base} width={18} height={18} {...p}><path d="M12 19V5M5 12l7-7 7 7" /></svg>);
export const Menu = (p: P) => (<svg {...base} width={26} height={26} {...p}><path d="M4 7h16M4 12h16M4 17h10" /></svg>);
