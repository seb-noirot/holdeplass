const shapes = {
  origin: '<circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2" fill="currentColor" stroke="none"/>',
  gps: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3"/>',
  pin: '<path d="M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z"/>',
  home: '<path d="m3 10 9-7 9 7m-2-1v11H5V9m5 11v-7h4v7"/>',
  work: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3M3 12a26 26 0 0 0 18 0m-9 1v3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  search: '<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 5 5"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  refresh: '<path d="M20 10a8 8 0 1 0 0 5m0-11v6h-6"/>',
  bus: '<rect x="5" y="3" width="14" height="15" rx="3"/><path d="M5 11h14M8 18v3m8-3v3M8 15h.01M16 15h.01"/>',
  train: '<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 10h14m-9 7-3 4m7-4 3 4M9 14h.01m6 0h.01"/>',
  water: '<path d="M2 19q3 2 5 0 3 2 5 0 3 2 5 0 3 2 5 0M5 16l-2-5 9-3 9 3-2 5M7 9V5h10v4"/>',
  walk: '<circle cx="13" cy="4" r="2"/><path d="m7 22 3-7m5 7-1-5-4-3 2-6 3 4h4M6 13l2-4 4-1"/>',
  map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Zm6-3v15m6-12v15"/>',
  install: '<path d="M12 3v12m-5-5 5 5 5-5M5 16v4h14v-4"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 4v5m4-5v5"/>',
};

export function icon(name, size = 20) {
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${shapes[name]}</svg>`;
}
