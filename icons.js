"use strict";
// Line icons in the Sunflower World style (24×24, 1.75 stroke, round caps). Drawn for this app; MIT like the rest.
// ico("well") → inline <svg> that takes the text colour. Rooms, sections, needs and shops map to one of these.
const ICON_PATHS = {
  drop: '<path d="M12 3.5c3.2 4 5.5 7.1 5.5 10a5.5 5.5 0 0 1-11 0c0-2.9 2.3-6 5.5-10z"/><path d="M9.5 14.5a2.6 2.6 0 0 0 2.5 2.5"/>',
  jar: '<path d="M8 3h8v3H8z"/><path d="M7.5 6h9a1.5 1.5 0 0 1 1.5 1.5V19a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V7.5A1.5 1.5 0 0 1 7.5 6z"/><path d="M6 11h12M6 16h12"/>',
  flame: '<path d="M12 21a6 6 0 0 0 6-6c0-3.5-2.5-6-3.5-8.5-.6 1.7-1.4 2.8-2.5 3.3C12 7.5 10.8 5 9 3c.3 3-3 5.8-3 10a6 6 0 0 0 6 8z"/><path d="M12 21a2.5 2.5 0 0 1-2.5-2.5c0-1.8 1.3-2.6 2.5-4 1.2 1.4 2.5 2.2 2.5 4A2.5 2.5 0 0 1 12 21z"/>',
  wrench: '<path d="M14.7 6.3a4 4 0 0 0 5 5L21 10a5 5 0 0 1-6.7 5.6L7 22.9a2.1 2.1 0 0 1-3-3l7.3-7.3A5 5 0 0 1 17 3.9l-2.3 2.4z"/>',
  aid: '<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M9 6V4.5A1.5 1.5 0 0 1 10.5 3h3A1.5 1.5 0 0 1 15 4.5V6M12 10v6M9 13h6"/>',
  people: '<circle cx="9" cy="8" r="3.2"/><path d="M3.5 20a5.5 5.5 0 0 1 11 0"/><path d="M15.5 5.2a3.2 3.2 0 0 1 0 5.6M17 14.6A5.5 5.5 0 0 1 20.5 20"/>',
  music: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
  door: '<path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16M3 21h18"/><circle cx="15" cy="12.5" r=".6" fill="currentColor"/>',
  signal: '<path d="M12 12v9M9 21h6"/><circle cx="12" cy="10" r="1.6"/><path d="M8.5 6.5a5 5 0 0 0 0 7M15.5 6.5a5 5 0 0 1 0 7M5.6 3.6a9 9 0 0 0 0 12.8M18.4 3.6a9 9 0 0 1 0 12.8"/>',
  lantern: '<path d="M9 3h6M12 3v2M7.5 7h9l-1 11h-7z"/><path d="M7 18h10v2a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z"/><path d="M12 10.5c1 1.2 1.5 2 1.5 2.8a1.5 1.5 0 0 1-3 0c0-.8.5-1.6 1.5-2.8z"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 5V2m-3 0h6m3 5 2-2M12 9v4l3 2"/>',
  toilet: '<path d="M6 3h5v7H6z"/><path d="M4 10h15a7 7 0 0 1-7 7h-1a7 7 0 0 1-7-7z"/><path d="m9 17-1 4h8l-1-4"/>',
  plug: '<path d="M9 2v5M15 2v5M6 7h12v3a6 6 0 0 1-12 0z"/><path d="M12 16v6"/>',
  radio: '<rect x="3" y="8" width="18" height="13" rx="2"/><path d="m7 8 9-5"/><circle cx="15.5" cy="14.5" r="3"/><path d="M6.5 12.5h3M6.5 16.5h3"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/>',
  castle: '<path d="M4 21V9h3V6h2v3h2V4h2v5h2V6h2v3h3v12z"/><path d="M10 21v-4a2 2 0 0 1 4 0v4M3 21h18"/>',
  scroll: '<path d="M7 3h11a2 2 0 0 1 2 2v1h-4"/><path d="M16 6v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1h9.5"/><path d="M7 3a2 2 0 0 0-2 2v13M9 8h4M9 12h4"/>',
  cart: '<circle cx="9" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/><path d="M2.5 3.5h2.4l2.3 11.2a1.5 1.5 0 0 0 1.5 1.3h8.6a1.5 1.5 0 0 0 1.4-1.1L21 7.5H6"/>',
  calc: '<rect x="5" y="2.5" width="14" height="19" rx="2"/><path d="M8.5 6.5h7v3h-7zM8.5 13h.01M12 13h.01M15.5 13h.01M8.5 17h.01M12 17h.01M15.5 17h.01" stroke-width="2.2"/>',
  card: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 10h10M7 14h6"/>',
  paw: '<circle cx="6" cy="10" r="1.8"/><circle cx="9.5" cy="5.8" r="1.8"/><circle cx="14.5" cy="5.8" r="1.8"/><circle cx="18" cy="10" r="1.8"/><path d="M12 11c2.6 0 5 3.7 5 6.2 0 1.7-1.2 2.8-2.7 2.8-1 0-1.5-.6-2.3-.6s-1.3.6-2.3.6C8.2 20 7 18.9 7 17.2 7 14.7 9.4 11 12 11z"/>',
  print: '<path d="M7 8V3h10v5"/><rect x="3" y="8" width="18" height="9" rx="2"/><path d="M7 14h10v7H7z"/><path d="M17 11.5h.01" stroke-width="2.4"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  phone: '<rect x="6.5" y="2.5" width="11" height="19" rx="2"/><path d="M11 18.5h2"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6.5 7l1 13a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1l1-13M10 11v6M14 11v6"/>',
  pin: '<path d="M12 21.5s-6.5-6-6.5-11.5a6.5 6.5 0 0 1 13 0c0 5.5-6.5 11.5-6.5 11.5z"/><circle cx="12" cy="10" r="2.4"/>',
  cash: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v.01M18 14.5v.01" stroke-width="2.4"/>',
  bottle: '<path d="M10 2.5h4v3h-4zM9 5.5h6l1.5 3v11a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2v-11z"/><path d="M7.5 12h9"/>',
  pill: '<rect x="2.6" y="8.3" width="18.8" height="7.4" rx="3.7" transform="rotate(-45 12 12)"/><path d="m8.6 8.6 6.8 6.8"/>',
  hammer: '<path d="m14 7-9.6 9.6a2 2 0 0 0 2.8 2.8L16.8 9.8"/><path d="m11.5 4.5 3-2 7 7-2 3-2.5-2.5-2.5 1-3.5-3.5 1-2.5z"/>',
  tent: '<path d="M12 3 2.5 20.5h19z"/><path d="M12 3v.01M9 20.5l3-6 3 6"/>',
  call: '<path d="M21 16.5v3a2 2 0 0 1-2.2 2A19 19 0 0 1 2.5 5.2 2 2 0 0 1 4.5 3h3a1.5 1.5 0 0 1 1.5 1.3c.1 1 .4 2 .8 2.9a1.5 1.5 0 0 1-.4 1.6L8 10.2a15 15 0 0 0 5.8 5.8l1.4-1.4a1.5 1.5 0 0 1 1.6-.4c.9.4 1.9.7 2.9.8a1.5 1.5 0 0 1 1.3 1.5z"/>',
  home: '<path d="m3 11 9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  chev: '<path d="m9 6 6 6-6 6"/>',
  up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  check: '<path d="m4.5 12.5 5 5 10-11"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  book: '<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H11v16H5.5A1.5 1.5 0 0 0 4 20.5zM20 4.5A1.5 1.5 0 0 0 18.5 3H13v16h5.5a1.5 1.5 0 0 1 1.5 1.5z"/><path d="M4 20.5A1.5 1.5 0 0 0 5.5 22H11M20 20.5a1.5 1.5 0 0 1-1.5 1.5H13"/>',
  torch: '<path d="M7 2.5h10v4l-2 3v11a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-11l-2-3z"/><path d="M7 6.5h10M12 13v2"/>'
};
// Which picture stands for which room, guidance section, need and shop.
const ICON_FOR = {
  well: "drop", kitchen: "jar", hearth: "flame", workshop: "wrench", herbs: "aid", hall: "people", bard: "music",
  gate: "door", signal: "signal", lantern: "lantern",
  now: "timer", water: "drop", warmth: "flame", food: "jar", toilet: "toilet", light: "torch", health: "aid",
  power: "plug", tech: "wrench", mind: "heart", comms: "radio",
  bank: "cash", super: "cart", drug: "bottle", pharm: "pill", hard: "hammer", outdoor: "tent", elec: "plug",
  call: "call", people: "people"
};
function ico(name, cls) {
  const p = ICON_PATHS[ICON_FOR[name] || name] || ICON_PATHS.castle;
  return `<svg class="ico${cls ? " " + cls : ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${p}</svg>`;
}
