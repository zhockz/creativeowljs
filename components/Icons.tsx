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
export const Users = (p: P) => (<svg {...base} {...p}><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" /><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.3c2.1.7 3.5 2.6 3.5 5.7" /></svg>);
export const ChatPhone = (p: P) => (<svg {...base} {...p}><path d="M3.5 20.5l1.3-4A8.5 8.5 0 1 1 8 19.6z" /><path d="M9.2 8.6c.3-.6.7-.6 1-.5l.9 2c.1.3 0 .5-.2.7l-.5.5c.5 1 1.3 1.8 2.3 2.3l.5-.5c.2-.2.4-.3.7-.2l2 .9c.2.1.3.6-.1 1-.6.7-1.4 1-2.3.8-2.1-.5-4-2.4-4.5-4.5-.2-.9.1-1.8.2-2.5z" /></svg>);
export const PlayScreen = (p: P) => (<svg {...base} {...p}><rect x="2.5" y="5" width="19" height="14" rx="4" /><path d="M10 9.2v5.6l4.8-2.8z" /></svg>);
export const Facebook = (p: P) => (<svg {...base} {...p}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>);
