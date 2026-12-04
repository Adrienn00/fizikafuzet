/**
 * Ikonkészlet (saját, egyszerű vonalas SVG-k, 24×24-es rácson).
 * Használat: Icon("play")  vagy  Icon("book", { size: 18 })
 */
const P = {
  book: "M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2zM4 5v16M8 7h7M8 11h7",
  play: "M7 4l13 8-13 8z",
  pause: "M7 4h3v16H7zM14 4h3v16h-3z",
  flask: "M9 3h6M10 3v6L4 19a1.5 1.5 0 0 0 1.3 2h13.4A1.5 1.5 0 0 0 20 19l-6-10V3M7 14h10",
  target: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2z",
  pencil: "M4 20l4-1 11-11-3-3L5 16zM14 6l3 3",
  list: "M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01",
  note: "M5 3h10l4 4v14H5zM14 3v5h5M8 12h8M8 16h6",
  prev: "M15 5l-7 7 7 7",
  next: "M9 5l7 7-7 7",
  replay: "M4 12a8 8 0 1 0 2.5-5.8M4 4v5h5",
  volume: "M4 9v6h4l5 4V5L8 9zM16 8a5 5 0 0 1 0 8M19 5a9 9 0 0 1 0 14",
  mute: "M4 9v6h4l5 4V5L8 9zM17 9l5 5M22 9l-5 5",
  check: "M5 12l5 5L20 7",
  x: "M6 6l12 12M18 6L6 18",
  plus: "M12 5v14M5 12h14",
  calendar: "M4 6h16v14H4zM4 10h16M8 3v5M16 3v5",
  lock: "M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4",
  star: "M12 3l2.8 5.8 6.2.9-4.5 4.4 1.1 6.2L12 17.4 6.4 20.3l1.1-6.2L3 9.7l6.2-.9z",
  screen: "M3 4h18v12H3zM8 20h8M12 16v4",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0",
  logout: "M15 4h4v16h-4M10 8l-4 4 4 4M6 12h11",
  home: "M3 11l9-7 9 7v9H3zM9 20v-6h6v6",
  atom: "M12 12m-1.5 0a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0M12 3c4 0 7 4 7 9s-3 9-7 9-7-4-7-9 3-9 7-9zM3.5 7.5c2-3.5 7-3 11.3-.5s7.2 6.7 5.2 10.2-7 3-11.3.5S1.5 11 3.5 7.5z",
  bulb: "M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z",
  grad: "M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5",
};

export function Icon(name, { size = 20, label = "" } = {}) {
  const d = P[name] || P.atom;
  return `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}><path d="${d}"/></svg>`;
}
