const P = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }
export const BagIcon = (p) => <svg viewBox="0 0 24 24" width="22" height="22" {...P} {...p}><path d="M5 8h14l-1 12H6L5 8z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>
export const SearchIcon = (p) => <svg viewBox="0 0 24 24" width="20" height="20" {...P} {...p}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
export const XIcon = (p) => <svg viewBox="0 0 24 24" width="22" height="22" {...P} {...p}><path d="M6 6l12 12M18 6 6 18" /></svg>
export const ArrowLeft = (p) => <svg viewBox="0 0 24 24" width="20" height="20" {...P} {...p}><path d="M15 6l-6 6 6 6" /></svg>
export const TruckIcon = (p) => <svg viewBox="0 0 24 24" width="20" height="20" {...P} {...p}><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" /><circle cx="7" cy="17.5" r="1.8" /><circle cx="17" cy="17.5" r="1.8" /></svg>
export const StoreIcon = (p) => <svg viewBox="0 0 24 24" width="20" height="20" {...P} {...p}><path d="M4 9l1.5-5h13L20 9M4 9h16v11H4zM9 20v-6h6v6" /></svg>
export const TagIcon = (p) => <svg viewBox="0 0 24 24" width="18" height="18" {...P} {...p}><path d="M3 12V4h8l10 10-8 8L3 12z" /><circle cx="7.5" cy="7.5" r="1.3" /></svg>
export const MateLogo = (p) => (
  <svg viewBox="0 0 32 32" width="28" height="28" {...p}>
    <path d="M7 13h18c0 8-4 14-9 14S7 21 7 13z" fill="currentColor" />
    <rect x="6" y="11" width="20" height="4" rx="2" fill="#c4572f" />
    <path d="M19 3l-2.4 9" stroke="#c4572f" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
)
export const CardIcon = (p) => <svg viewBox="0 0 24 24" width="20" height="20" {...P} {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 10h18M7 15h4" /></svg>
