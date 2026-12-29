// Hình vẽ của trò chơi, đều là SVG. game.js dùng DISH_ART và guestArt().
const svg = (body, box = '0 0 48 48') => `<svg viewBox="${box}" aria-hidden="true">${body}</svg>`;
const BOWL = '<path d="M5 24h38c0 9-6 15-12 16v3H17v-3C11 39 5 33 5 24z" fill="#c8402f"/><path d="M5 24h38l-.6 4H5.600z" fill="#f4e9d8"/>';
const PLATE = '<ellipse cx="24" cy="36" rx="21" ry="7" fill="#b9cfd6"/><ellipse cx="24" cy="34" rx="21" ry="7" fill="#f3f7f6"/>';

const DISH_ART = {
  rice: svg(`<path d="M8 24c1-9 8-14 16-14s15 5 16 14z" fill="#fffdf6"/><path d="M14 19l3-1M21 15l3 1M28 18l3-1M20 21l3 0M33 21l2 1" stroke="#d8ceb8" stroke-width="1.600" stroke-linecap="round"/>${BOWL}`),
  noodle: svg(`<path d="M7 24c2-6 9-8 17-8s15 2 17 8z" fill="#f2c14e"/><path d="M11 23c3-5 6-5 9 0M18 23c3-6 7-6 10 0M27 23c3-5 6-5 9 0" fill="none" stroke="#c98a1b" stroke-width="1.800"/><path d="M30 4L22 20M36 5L26 20" stroke="#7a4a2a" stroke-width="2.200" stroke-linecap="round"/>${BOWL}`),
  dumpling: svg(`${PLATE}<g fill="#fff3d6" stroke="#cfae74" stroke-width="1.300"><path d="M6 33c0-8 5-12 9-12s9 4 9 12c-5 2-13 2-18 0z"/><path d="M24 33c0-8 5-12 9-12s9 4 9 12c-5 2-13 2-18 0z"/><path d="M15 28c0-8 5-12 9-12s9 4 9 12c-5 3-13 3-18 0z"/></g><path d="M19 20l1 4M24 18v5M29 20l-1 4" stroke="#cfae74" stroke-width="1.300" stroke-linecap="round"/>`),
  bun: svg('<path d="M5 32c0-12 9-19 19-19s19 7 19 19c0 6-6 8-19 8S5 38 5 32z" fill="#fff6e6"/><path d="M5 32c0 6 6 8 19 8s19-2 19-8c-3 3-9 4-19 4S8 35 5 32z" fill="#e6d3b0"/><path d="M24 13c-1 4-6 7-10 8M24 13c-1 5-2 8-4 11M24 13c1 5 2 8 4 11M24 13c1 4 6 7 10 8" fill="none" stroke="#cdb487" stroke-width="1.600" stroke-linecap="round"/>'),
  egg: svg('<path d="M24 6c8 0 14 12 14 21a14 14 0 0 1-28 0C10 18 16 6 24 6z" fill="#e8b98a"/><path d="M17 17c1-4 3-6 5-7" stroke="#fbe3cb" stroke-width="3" stroke-linecap="round" fill="none"/>'),
  fish: svg(`${PLATE}<path d="M5 28c6-10 20-12 29-4l8-6c-1 4-1 10 1 15l-9-4c-9 7-23 7-29-1z" fill="#4d8fa8"/><path d="M8 30c7 5 18 5 26-1-9 7-20 7-26 1z" fill="#bfe0e6"/><circle cx="12" cy="27" r="1.600" fill="#12302f"/><path d="M19 22c2 3 2 7 0 10M25 21c2 3 2 7 0 11" stroke="#2f6b82" stroke-width="1.500" fill="none"/>`),
  tea: svg('<path d="M8 18h26v10c0 8-5 13-13 13S8 36 8 28z" fill="#5d9a7b"/><path d="M34 21h4a5 5 0 0 1 0 12h-5" fill="none" stroke="#5d9a7b" stroke-width="3"/><ellipse cx="21" cy="18" rx="13" ry="4" fill="#d9a441"/><path d="M16 11c-2-3 2-4 0-7M24 11c-2-3 2-4 0-7" stroke="#cfdcd8" stroke-width="2" fill="none" stroke-linecap="round"/>'),
  milk: svg('<path d="M11 8h26l-3 34H14z" fill="#dcecf2"/><path d="M12 16h24l-2.300 26H14.300z" fill="#fff"/><path d="M12 16h24" stroke="#c3d8e0" stroke-width="1.500"/><path d="M17 21l1 14" stroke="#e4eef2" stroke-width="3" stroke-linecap="round"/>'),
  water: svg('<path d="M20 4h8v6l4 6v25a3 3 0 0 1-3 3H19a3 3 0 0 1-3-3V16l4-6z" fill="#a9d8ec"/><path d="M19 3h10v5H19z" fill="#2f7fa5"/><path d="M16 22h16v11H16z" fill="#2f7fa5"/><path d="M24 24c2 3 3 4 3 5a3 3 0 0 1-6 0c0-1 1-2 3-5z" fill="#fff"/>'),
  beer: svg('<path d="M20 3h8v11c0 3 5 5 5 11v17a3 3 0 0 1-3 3H18a3 3 0 0 1-3-3V25c0-6 5-8 5-11z" fill="#3f7a3a"/><path d="M19.500 2h9v4h-9z" fill="#d9a441"/><path d="M15 27h18v11H15z" fill="#f6e7c1"/><path d="M24 29l1.200 2.500 2.800.3-2 1.900.5 2.800-2.500-1.300-2.500 1.300.5-2.800-2-1.900 2.800-.3z" fill="#c8402f"/>'),
  lamb: svg(`${PLATE}<path d="M9 31c1-8 8-13 16-12s14 6 14 12c-6 5-24 5-30 0z" fill="#a65a3a"/><path d="M15 25c4-3 8-3 11 0M25 30c3-3 7-3 10-1M12 31c3-2 6-2 9 0" stroke="#f0c9a8" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M22 17l3-4M29 18l5-3" stroke="#4f8a45" stroke-width="2.500" stroke-linecap="round"/>`),
  coffee: svg('<path d="M12 14h24l-3 28H15z" fill="#f3efe6"/><path d="M13 22h22l-1.300 12H14.300z" fill="#7a4a2a"/><path d="M10 10h28v5H10z" fill="#4a2c1a"/><path d="M24 24c-3 2-3 6 0 8 3-2 3-6 0-8z" fill="#f3efe6"/>'),
  apple: svg('<path d="M24 15c-9-6-17 1-16 11 1 9 7 16 11 16 2 0 3-1 5-1s3 1 5 1c4 0 10-7 11-16 1-10-7-17-16-11z" fill="#c8322a"/><path d="M24 15c0-4 1-7 4-10" stroke="#5b351c" stroke-width="2.500" fill="none" stroke-linecap="round"/><path d="M28 10c3-4 7-4 9-3-1 4-5 6-9 3z" fill="#4f8a45"/><path d="M14 21c-1 3-1 6 0 9" stroke="#f0938a" stroke-width="3" fill="none" stroke-linecap="round"/>'),
  bread: svg('<path d="M8 20c-4-6 2-11 8-10h16c6-1 12 4 8 10l-2 2v17H10V22z" fill="#b87333"/><path d="M12 19c-3-4 1-6 5-6h14c4 0 8 2 5 6l-2 2v15H14V21z" fill="#f7dda6"/>'),
  cake: svg('<path d="M6 24L34 12c5 2 8 7 8 12z" fill="#fff3f0"/><path d="M6 24h36v16H6z" fill="#f2c98a"/><path d="M6 30h36v4H6z" fill="#d9574a"/><path d="M6 24h36v3c-3 3-6 0-9 0s-6 3-9 0-6 3-9 0-6 2-9 0z" fill="#fff3f0"/><circle cx="30" cy="12" r="4.500" fill="#c8322a"/>'),
  melon: svg('<path d="M4 18h40c0 13-9 22-20 22S4 31 4 18z" fill="#3f7a3a"/><path d="M7 18h34c0 11-8 19-17 19S7 29 7 18z" fill="#e9f2d4"/><path d="M9 18h30c0 10-7 16-15 16S9 28 9 18z" fill="#dd4b41"/><path d="M17 22v3M24 22v3M31 22v3M20 28v2M28 28v2" stroke="#2b1a0c" stroke-width="2.200" stroke-linecap="round"/>'),
  banana: svg('<path d="M36 6c4 16-6 32-26 34-3 0-4-3-2-4C22 32 30 22 31 7z" fill="#f0c02e"/><path d="M34 8c2 13-5 25-21 30" fill="none" stroke="#c9921a" stroke-width="1.800"/><path d="M31 7l1-4h4l0 3z" fill="#5b351c"/><path d="M10 40c-3 0-4-3-2-4l3 1z" fill="#5b351c"/>'),
  soda: svg('<path d="M14 8h20l2 4v28l-2 4H14l-2-4V12z" fill="#e0803a"/><path d="M14 8h20l2 4H12zM12 40h24l-2 4H14z" fill="#d5dcdc"/><circle cx="24" cy="26" r="8" fill="#fff3d6"/><circle cx="24" cy="26" r="5" fill="#f0a53a"/><path d="M24 21v10M19 26h10" stroke="#fff3d6" stroke-width="1.300"/>')
};

// Khách: bán thân, khác nhau ở tóc, áo và đồ đeo. mood từ 0 (buồn) đến 5 (vui)
const GUESTS = [
  { skin: '#f3c9a0', hair: '#2a1c18', shirt: '#e0803a', style: 'bob' },
  { skin: '#e8b48a', hair: '#1d1a1f', shirt: '#3f73a8', style: 'short', glasses: true },
  { skin: '#f1cfae', hair: '#c9c7c2', shirt: '#8a4f7d', style: 'bun' },
  { skin: '#d99f73', hair: '#241812', shirt: '#4c8c5a', style: 'cap' },
  { skin: '#f5d3b3', hair: '#6a3420', shirt: '#d6b23c', style: 'tails' },
  { skin: '#e6b591', hair: '#8d8a86', shirt: '#6b7480', style: 'bald', glasses: true }
];
function guestArt(i, mood) {
  const g = GUESTS[i % GUESTS.length];
  const back = {
    bob: `<path d="M34 62c-4-34 8-46 26-46s30 12 26 46c-1 12-6 18-8 20H42c-2-2-7-8-8-20z" fill="${g.hair}"/>`,
    tails: `<circle cx="27" cy="62" r="11" fill="${g.hair}"/><circle cx="93" cy="62" r="11" fill="${g.hair}"/>`,
    bun: `<circle cx="60" cy="14" r="11" fill="${g.hair}"/>`
  }[g.style] || '';
  const front = {
    bob: `<path d="M37 48c0-18 9-26 23-26s23 8 23 26c-10-2-17-6-21-12-5 7-14 11-25 12z" fill="${g.hair}"/>`,
    short: `<path d="M36 48c-3-20 8-30 24-30s27 10 24 30c-3-4-4-9-5-12-10 2-26 1-36-2-3 4-5 9-7 14z" fill="${g.hair}"/>`,
    bun: `<path d="M36 48c-1-19 9-28 24-28s25 9 24 28c-5-9-12-15-24-15s-19 6-24 15z" fill="${g.hair}"/>`,
    cap: '<path d="M36 40c0-14 10-22 24-22s24 8 24 22z" fill="#c8402f"/><path d="M34 39h52c6 0 10 3 12 7H60c-10 0-20-1-26-3z" fill="#8f2a1e"/>',
    tails: `<path d="M36 48c-1-19 9-28 24-28s25 9 24 28c-3-7-6-11-11-14-8 4-19 4-26 0-5 3-8 7-11 14z" fill="${g.hair}"/>`,
    bald: `<path d="M35 56c-3-6-2-13 2-16l3 12zM85 56c3-6 2-13-2-16l-3 12z" fill="${g.hair}"/>`
  }[g.style];
  const mouth = mood >= 4 ? '<path d="M50 70c3 8 17 8 20 0z" fill="#7d2b22"/>' : mood >= 2 ? '<path d="M52 72c4 3 12 3 16 0" fill="none" stroke="#7d2b22" stroke-width="2.500" stroke-linecap="round"/>' : '<path d="M52 75c4-4 12-4 16 0" fill="none" stroke="#7d2b22" stroke-width="2.500" stroke-linecap="round"/>';
  const glasses = g.glasses ? '<g fill="none" stroke="#26302f" stroke-width="2"><circle cx="50" cy="56" r="7.500"/><circle cx="70" cy="56" r="7.500"/><path d="M57.500 56h5"/></g>' : '';
  return svg(`${back}<path d="M16 130c0-26 16-36 44-36s44 10 44 36z" fill="${g.shirt}"/><path d="M52 80h16v14c0 5-16 5-16 0z" fill="${g.skin}"/><path d="M52 86c5 4 11 4 16 0v5c-5 4-11 4-16 0z" fill="#00000018"/>
    <path d="M37 50c0-17 9-26 23-26s23 9 23 26c0 20-10 34-23 34S37 70 37 50z" fill="${g.skin}"/>${front}<circle cx="50" cy="56" r="2.800" fill="#221a18"/><circle cx="70" cy="56" r="2.800" fill="#221a18"/>
    <circle cx="44" cy="66" r="4" fill="#e2725b" opacity=".35"/><circle cx="76" cy="66" r="4" fill="#e2725b" opacity=".35"/>${mouth}${glasses}`, '0 0 120 130');
}
