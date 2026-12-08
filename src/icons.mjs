// Line icons. No cross symbols: red crosses are protected emblems.
const P = {
  check: '<rect x="5" y="4" width="14" height="17" rx="2.5"/><path d="M9 4.5h6M8.5 13l2.5 2.5 4.5-5"/>',
  book: '<path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.500-.5 6.500 0 8.500 1.500 2-1.500 5-2 8.500-1.500V5C17 4.500 14 5 12 6.500zv13"/>',
  chat: '<path d="M4 6a2.500 2.500 0 012.500-2.500h11A2.500 2.500 0 0120 6v7.500a2.500 2.500 0 01-2.500 2.500H10l-5 4v-4.200A2.500 2.500 0 014 13.500z"/><path d="M8.500 9.800h7"/>',
  calendar: '<rect x="4" y="5.500" width="16" height="15" rx="2.500"/><path d="M4 10h16M8.500 3.500v4M15.500 3.500v4M9 15h6"/>',
  people: '<circle cx="9" cy="8.500" r="3.500"/><path d="M3 20c.5-4 3-6 6-6s5.500 2 6 6M16 5.500a3.200 3.200 0 010 6M18 14.500c1.800.9 2.800 2.800 3 5.500"/>',
  person: '<circle cx="12" cy="8" r="4"/><path d="M4.500 20.500c.8-4.500 3.800-6.500 7.500-6.500s6.700 2 7.500 6.500"/>',
  school: '<path d="M2.500 9L12 4.500 21.500 9 12 13.500z"/><path d="M6.500 11v5.500c3.500 2.500 7.500 2.500 11 0V11M21.500 9v6"/>',
  search: '<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21"/>',
  pin: '<path d="M12 21s7-6.200 7-11.500a7 7 0 10-14 0C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>',
  wallet: '<path d="M4 7.500v10A2.500 2.500 0 006.500 20H20V9H6a2 2 0 010-4h11v4"/><path d="M16 14.500h.01"/>',
  shield: '<path d="M12 3l7.500 3v5.500c0 4.500-3 8-7.500 9.500-4.500-1.500-7.500-5-7.500-9.500V6z"/>',
  bulb: '<path d="M9 17.500h6M10 21h4M12 3a6 6 0 00-3.500 10.900c.4.3.5.8.5 1.300v.3h6v-.3c0-.5.1-1 .5-1.300A6 6 0 0012 3z"/>',
  phone: '<rect x="7" y="3" width="10" height="18" rx="2.500"/><path d="M11 18h2"/>',
  building: '<path d="M4 21V6l8-3 8 3v15M2.500 21h19M8 9h2M14 9h2M8 13h2M14 13h2M10 21v-4h4v4"/>',
  clinic: '<path d="M3.500 11L12 4l8.500 7M5.500 10v10.500h13V10M9.500 20.500v-6h5v6"/>',
  tick: '<path d="M5 12.500l4.500 4.500L19 7.500"/>',
};
export const icon = (n, cls = "icon") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[n]}</svg>`;
