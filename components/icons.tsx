const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
  className: "h-[18px] w-[18px]",
};

export const IconHome = () => (
  <svg {...base}><path d="M3 10.5L12 3l9 7.5M5 9.5V21h14V9.5" /></svg>
);
export const IconMegaphone = () => (
  <svg {...base}><path d="M3 11v3l14 5V6L3 11z" /><path d="M17 8a4 4 0 010 9M7 14.5V19a1.5 1.5 0 003 0v-3.5" /></svg>
);
export const IconInbox = () => (
  <svg {...base}><path d="M4 4h16v16H4z" /><path d="M4 13h5a3 3 0 006 0h5" /></svg>
);
export const IconUser = () => (
  <svg {...base}><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 5-5.5 8-5.5S18.5 17 20 21" /></svg>
);
export const IconChart = () => (
  <svg {...base}><path d="M4 20V10M10 20V4M16 20v-8M22 20H2" /></svg>
);
export const IconPlus = () => (
  <svg {...base}><path d="M12 5v14M5 12h14" /></svg>
);
export const IconWallet = () => (
  <svg {...base}><path d="M3 7a2 2 0 012-2h13v3" /><path d="M3 7v11a2 2 0 002 2h15a1 1 0 001-1v-9a1 1 0 00-1-1H5a2 2 0 01-2-2z" /><circle cx="16.5" cy="14.5" r="1" fill="currentColor" /></svg>
);
export const IconBuilding = () => (
  <svg {...base}><path d="M4 21V5a2 2 0 012-2h8a2 2 0 012 2v16M4 21h16M16 9h4v12" /><path d="M8 7h2M8 11h2M8 15h2" /></svg>
);
