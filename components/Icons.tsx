type P = { c?: string; s?: number };
const base = (s: number, c: string, w = 2) => ({ width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: w, "aria-hidden": true as const });

export const SearchIcon = () => (<svg {...base(18, "#5A5852")}><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>);
export const UserIcon = () => (<svg {...base(22, "#141414", 1.8)}><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></svg>);
export const HeartIcon = ({ fill = "none", c = "#141414", s = 22 }: { fill?: string } & P) => (<svg {...base(s, c, 1.8)} fill={fill}><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" /></svg>);
export const BagIcon = ({ c = "#141414", s = 22 }: P) => (<svg {...base(s, c, 1.8)}><path d="M5 8h14l-1 12H6z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>);
export const ArrowIcon = ({ c = "#141414", s = 18 }: P) => (<svg {...base(s, c)}><path d="M5 12h14M13 6l6 6-6 6" /></svg>);
export const BackIcon = ({ c = "#141414", s = 18 }: P) => (<svg {...base(s, c)}><path d="M19 12H5M11 6l-6 6 6 6" /></svg>);
export const DiagIcon = () => (<svg {...base(18, "#141414")}><path d="M7 17L17 7M8 7h9v9" /></svg>);
export const TrashIcon = () => (<svg {...base(16, "#5A5852")}><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" /></svg>);
export const CheckIcon = ({ c = "#FF7A45", s = 20, w = 2.2 }: P & { w?: number }) => (<svg {...base(s, c, w)}><path d="M5 13l4 4L19 7" /></svg>);
export const LockIcon = () => (<svg {...base(18, "#1E6B34")}><rect x="5" y="11" width="14" height="9" rx="1" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>);
export const TruckIcon = ({ c = "#C2410C", s = 22 }: P) => (<svg {...base(s, c)}><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" /><circle cx="7" cy="18" r="2" /><circle cx="17" cy="18" r="2" /></svg>);
export const ChevIcon = () => (<svg {...base(18, "#141414")}><path d="M6 9l6 6 6-6" /></svg>);
export const RulerIcon = () => (<svg {...base(22, "#C2410C")}><path d="M3 7h18v10H3z" /><path d="M7 7v4M11 7v3M15 7v4M19 7v3" /></svg>);
export const ReturnIcon = () => (<svg {...base(20, "#141414", 1.8)}><path d="M4 12a8 8 0 1 0 3-6.2" /><path d="M4 4v4h4" /></svg>);
export const InfoIcon = () => (<svg {...base(22, "#C2410C")}><circle cx="12" cy="12" r="9" /><path d="M12 8v5M12 16h.01" /></svg>);
