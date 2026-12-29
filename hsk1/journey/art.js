// Rối bóng (皮影) vẽ bằng SVG. Mọi con rối đều quay mặt sang phải, quái được lật lại bằng CSS.
// Màu đậm là da rối, nét L là chỗ đục thủng cho ánh đèn lọt qua. Nhóm .arm xoay được để ra đòn.
const L = '#ffe9b0', INK = '#241713';
const cut = (d, w = 1.6) => `<path d="${d}" fill="none" stroke="${L}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const fill = (d, c) => `<path d="${d}" fill="${c}"/>`;
const puppet = body => `<svg viewBox="-16 -18 152 186" aria-hidden="true"><path d="M58 96L44 168M88 84l14 84" stroke="${INK}" stroke-width="1.500" opacity=".45"/>${body}</svg>`;

// Thân người: quần, ủng, áo dài có hoa văn đục
const torso = (robe, trim, pants = INK) =>
  fill('M46 112l-10 32h13l12-28zM62 112l12 32h13l-10-34z', pants) + fill('M32 142h18v7H29c0-3 1-5 3-7zM74 142h16c4 1 7 3 8 7H75z', INK) +
  fill('M44 60c10-6 24-6 32 0l5 26-3 9 9 27c-16 8-40 8-56 0l9-27-4-9z', robe) + fill('M39 87h40l1 9H38z', trim) +
  cut('M52 60l9 15 9-15M61 75v11') + cut('M36 118c5-6 9-6 13 0 4-6 9-6 13 0 4-6 9-6 13 0 3-4 6-5 9-2') + cut('M46 104v5M61 104v5M75 104v5') + cut('M44 91.500h6M57 91.500h7M71 91.500h5', 1.3);
const arm = (sleeve, hand, tool = '') => `<g class="arm">${tool}${fill('M56 64c6-4 14-3 17 2l22 15-6 9-27-10c-7-3-10-10-6-16z', sleeve)}${cut('M66 72l18 11')}<circle cx="94" cy="86" r="5.500" fill="${hand}"/></g>`;
const eye = (x, y, c = INK) => `<ellipse cx="${x}" cy="${y}" rx="3.400" ry="2.300" fill="${L}"/><circle cx="${x + 1}" cy="${y}" r="1.500" fill="${c}"/>`;

const RED = '#a3202c', GOLD = '#c8871a', JADE = '#1f6b57', FUR = '#7a3f16', SKIN = '#d58a55';

const HERO = puppet(
  // hai lông trĩ trên mũ
  `<g fill="none" stroke-linecap="round"><path d="M56 20C46-6 22-12-6 4" stroke="${RED}" stroke-width="4"/><path d="M62 18C60-10 36-18 8-12" stroke="${JADE}" stroke-width="4"/></g>` + cut('M50 8C40-3 22-7 4 0M57 4C50-9 34-14 18-13', 1.2) +
  torso(GOLD, RED, RED) +
  // váy da hổ
  fill('M38 96h42l5 17c-14 6-37 6-51 0z', '#d9731f') + fill('M42 97l4 9 3-9zM55 97l3 11 4-11zM68 97l4 10 4-10zM38 112l4-6 4 9zM52 116l4-7 4 7zM68 115l4-7 4 5z', INK) +
  // đầu khỉ, mặt hình quả đào
  fill('M42 42c-4-16 7-28 21-28 12 0 20 8 20 18 4 3 6 7 4 11-3 4-6 4-9 3-3 8-10 12-18 11-9-1-16-7-18-15z', FUR) + `<circle cx="47" cy="40" r="6.500" fill="${FUR}"/><circle cx="47" cy="40" r="3.500" fill="${SKIN}"/>` +
  fill('M62 27c6-4 15-2 18 5 5 2 7 6 5 9-2 4-6 3-8 3-3 6-9 8-14 6-7-3-8-18-1-23z', SKIN) + cut('M76 43c3 1 6 1 8-1') + eye(74, 33, RED) + fill('M66 28c4-3 9-3 13 0l-1-4c-4-2-9-2-12 0z', INK) +
  fill('M42 30c10-11 28-14 41-5l-1 5c-12-7-27-5-38 5z', '#e8b02e') + cut('M50 25l4 3M60 22l2 4M71 22l-1 4', 1.3) + fill('M40 52c10 8 28 10 40 2l4 8c-14 8-34 6-46-2z', RED) + cut('M46 58c10 5 22 6 32 2', 1.3) +
  arm(GOLD, SKIN, `<path d="M62 126L122 50" stroke="${RED}" stroke-width="6"/><path d="M62 126l7-9M122 50l-7 9" stroke="#e8b02e" stroke-width="7"/>`));

// ---------- Quái ----------
const BLADE = `<path d="M90 98l5-14" stroke="${INK}" stroke-width="5"/>${fill('M92 80c4-18 14-32 30-40 2 16-6 34-20 44z', '#5c6b73')}${cut('M100 74c4-10 9-18 16-25', 1.3)}`;
const FORK = `<path d="M80 124L112 38" stroke="${INK}" stroke-width="5"/><path d="M100 50c-2-10 0-18 4-26M112 38l6-20M124 58c4-8 8-16 7-26M100 50l24 8" fill="none" stroke="#5c6b73" stroke-width="4.500" stroke-linecap="round"/>`;
const FOES = {
  imp: puppet(torso('#4a5a2c', RED) +
    fill('M46 26C38 18 38 6 44-4c2 10 8 14 14 18zM70 16c4-8 12-12 20-12-4 8-6 14-8 20z', '#c8871a') +
    fill('M42 40c-2-16 8-27 22-27s22 9 21 20c7 1 10 6 8 11-3 4-8 4-11 3-3 9-11 12-19 11-11-1-19-8-21-18z', '#5f7a36') + fill('M44 40l-14-9c1 9 5 15 14 17z', '#5f7a36') +
    eye(72, 32, RED) + fill('M64 27l15 0-3-4z', INK) + cut('M64 48c7 3 14 3 21-1') + fill('M78 48l3-9 3 8z', L) + arm('#4a5a2c', '#5f7a36', FORK)),
  wolf: puppet(fill('M34 108C14 112 6 98 4 82c10 8 20 6 34 10z', '#46566b') + cut('M12 92c6 6 12 8 20 8', 1.3) + torso('#33506b', GOLD) +
    fill('M44 44C36 28 42 12 52 2l7 15c8-3 16 0 20 7l24 11c3 2 3 6 0 8L82 50c-6 9-18 12-28 8-5-2-8-7-10-14z', '#56687f') + fill('M50 13l5 9-9 5z', RED) + eye(72, 29, RED) +
    fill('M98 34h7v5l-6 1z', INK) + cut('M78 45l22-4') + fill('M84 43l2 6 3-7zM92 42l2 5 3-6z', L) + cut('M48 44l-6 6M52 50l-5 6') + arm('#33506b', '#56687f', BLADE)),
  tiger: puppet(torso(RED, GOLD) +
    `<circle cx="48" cy="20" r="8" fill="#c96a1b"/><circle cx="48" cy="20" r="4" fill="${INK}"/>` + fill('M40 40c-2-17 10-27 25-27 12 0 20 7 21 15 9 2 14 7 12 13-2 5-8 6-13 5-4 9-12 12-22 11-12-1-21-7-23-17z', '#d9781f') +
    fill('M54 14l4 11 4-12zM66 13l1 10 6-9zM40 34l12 2-11 5zM42 45l12-2-8 8z', INK) + eye(74, 30, RED) + fill('M90 29c5 0 9 2 9 6l-8 1z', INK) + fill('M80 41c6-2 12-1 17 1-3 5-9 6-14 5z', L) + cut('M78 47c7 3 13 2 18-2') + fill('M84 44l2 7 3-7z', '#fff') +
    `<g stroke="${INK}" stroke-width="2" stroke-linecap="round"><path d="M56 26h8M57 30h6M60 23v11"/></g>` + arm(RED, '#d9781f', BLADE)),
  snake: puppet(fill('M30 148c-22-2-22-24-2-26 16-1 22 10 40 6 14-4 12-16 2-22l10-10c18 12 18 38-6 44-18 4-28-6-38-4-6 2-4 6 4 6h52l10 6z', JADE) + cut('M20 134c4-6 12-6 18-2 10 6 22 8 34 4 12-5 14-16 8-24', 1.3) +
    fill('M46 62c8-6 24-6 30 0l6 28-8 24H46l-8-24z', '#4b2a5c') + fill('M40 88h40v8H40z', GOLD) + cut('M52 62l9 15 9-15') + cut('M44 106c6-5 10-5 14 0 5-5 10-5 14 0') +
    fill('M36 58C26 36 36 10 58 8c12 0 20 6 24 14l20 10c4 3 2 8-2 9L80 44c-4 8-8 12-8 18H48z', JADE) + cut('M44 50c-4-14 0-28 12-34M52 54c-3-12 0-22 8-28', 1.3) + eye(74, 27, RED) + cut('M80 38l20-3') +
    `<path d="M101 38l12 3 6-4M113 41l5 5" fill="none" stroke="${RED}" stroke-width="2.200" stroke-linecap="round"/>` + arm('#4b2a5c', JADE)),
  bat: puppet(fill('M50 66C30 40 4 34-14 44c10 4 12 12 10 22 10-4 16 0 18 10 8-4 16 0 18 12 6-6 12-6 18 0z', '#3b2440') + cut('M46 66C30 52 12 46-4 48M46 70C34 64 22 62 10 66M48 78c-6-2-12-2-18 2', 1.3) + torso('#5a2a4e', JADE) +
    fill('M46 30L42-2l16 18zM68 16L82-6l2 30z', '#4a2c50') + fill('M49 20l-2-12 6 8zM75 14l5-9 1 14z', RED) + fill('M42 38c0-15 9-24 22-24s22 9 21 20l6 6-7 4c-2 9-10 14-20 13-13-1-22-8-22-19z', '#4a2c50') + eye(74, 31, RED) + cut('M66 45c6 3 12 2 18-2') + fill('M72 47l2 7 3-7zM79 45l2 6 2-7z', L) +
    arm('#5a2a4e', '#4a2c50', FORK)),
  // Bạch Cốt Tinh biến hình ba lần: cô gái, bà lão, ông lão. Thua thì hiện nguyên hình là bộ xương.
  girl: puppet(torso('#b8567a', JADE, '#7d2f4d') + fill('M46 20C34 14 34-2 46-4s18 12 12 20zM62 12c0-12 12-18 20-10s2 20-8 20z', INK) + fill('M42 44c-4-20 8-32 22-32s22 12 18 24c-10-2-18-6-22-10-4 8-2 26-6 34-6-2-10-8-12-16z', INK) +
    fill('M58 28c10-4 22 0 23 10l4 5-4 2c-1 8-8 12-16 10-8-1-11-20-7-27z', '#e8b48c') + eye(73, 36) + fill('M66 31c4-3 8-3 12-1l-1-2c-4-2-8-1-11 1z', INK) + `<circle cx="77" cy="46" r="2.500" fill="${RED}"/>` + cut('M48 2c4 2 6 6 7 10M72 4c-3 3-4 6-4 9', 1.3) + `<circle cx="59" cy="14" r="4" fill="${RED}"/>` +
    arm('#b8567a', '#e8b48c', fill('M78 96h38l-6 24H84z', '#8a5a22') + cut('M82 104h30M84 112h26M90 97v22M103 97v22', 1.3) + `<path d="M82 96c0-22 30-22 30 0" fill="none" stroke="#8a5a22" stroke-width="3"/>`)),
  granny: puppet(torso('#4d5a6b', '#7a5230') + `<circle cx="40" cy="28" r="10" fill="#8d8b86"/>` + cut('M35 24c4 0 8 4 9 9', 1.3) + fill('M42 44c-4-18 6-30 21-30 12 0 20 7 20 16-10-3-20-3-26 2-6 8-4 18-6 26-5-3-8-8-9-14z', '#8d8b86') +
    fill('M58 30c8-5 21-3 23 6l8 7-7 3c0 8-8 11-16 9-9-2-13-18-8-25z', '#c99468') + eye(73, 36) + cut('M62 48c5 2 9 2 13 0M61 40l5 2M64 53l6 1', 1.2) + arm('#4d5a6b', '#c99468', `<path d="M96 148V70c0-9 14-9 14 1" fill="none" stroke="#5b351c" stroke-width="5" stroke-linecap="round"/>`)),
  oldman: puppet(torso('#6b5426', INK) + fill('M42 30c2-14 12-22 24-20 10 1 17 8 17 16-12-3-28-3-41 4z', INK) + fill('M38 34c14-9 34-11 50-6l-1 4c-16-4-34-1-47 7z', '#5b351c') + fill('M44 36c12-6 26-7 37-4l8 10-7 3c-1 8-8 11-17 10-12-1-20-8-21-19z', '#c99468') + eye(73, 38) +
    fill('M60 48c8 3 15 3 22-1-1 14-3 26-9 36-8-8-14-22-13-35z', '#d8d2c4') + cut('M66 54l4 18M74 53l-1 18', 1.2) + fill('M66 33c4-2 9-2 12 1l-1-4c-4-2-8-1-11 0z', '#d8d2c4') + arm('#6b5426', '#c99468', `<path d="M96 148V66" stroke="#5b351c" stroke-width="5" stroke-linecap="round"/><path d="M96 66c-6-8 4-14 10-8" fill="none" stroke="#5b351c" stroke-width="5" stroke-linecap="round"/>`)),
  bones: puppet(fill('M44 60c10-6 24-6 32 0l9 66c-14 8-42 8-56 0z', INK) + `<g fill="none" stroke="#f4ead2" stroke-width="4" stroke-linecap="round"><path d="M61 58v58M46 68c8 6 22 6 30 0M46 78c8 6 22 6 30 0M48 88c8 5 18 5 26 0M50 116h22M52 118l-6 28M70 118l8 28M46 146h-8M78 146h10"/></g>` +
    fill('M42 34c0-14 9-24 23-24s23 9 22 21c0 6-3 9-5 11l1 11c-6 4-17 5-24 2l-2-7c-9-1-15-6-15-14z', '#f4ead2') + `<ellipse cx="72" cy="31" rx="6" ry="6.500" fill="${INK}"/><circle cx="73" cy="31" r="2" fill="${RED}"/><ellipse cx="57" cy="32" rx="4" ry="5" fill="${INK}"/><path d="M83 38l3 4h-5zM64 48v7M70 48v8M76 47v7" stroke="${INK}" stroke-width="2"/>` +
    `<g class="arm"><path d="M64 66l16 14 16-2" fill="none" stroke="#f4ead2" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M96 78l10-6M96 78l12 0M96 78l9 6" stroke="#f4ead2" stroke-width="3" stroke-linecap="round"/></g>`)
};
// Núi và cây hai bên màn
const SCENERY = `<svg class="hills" viewBox="0 0 400 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <path d="M0 200v-62c22-30 40-52 58-54 14 2 22 26 38 30 18-22 34-46 52-48 22 4 34 44 58 52 20-16 36-40 56-40 22 2 34 34 52 40 24-18 52-40 86-34v116z" fill="#a8641f" opacity=".28"/>
  <path d="M0 200v-26c60-14 120-6 200-8s140-8 200 4v30z" fill="#4a2413" opacity=".75"/>
  <g fill="none" stroke="#4a2413" stroke-width="5" stroke-linecap="round" opacity=".8"><path d="M16 178c4-30-6-50 6-86M20 128c-8-8-14-10-22-10M20 112c8-8 16-10 24-8"/></g>
  <g fill="#4a2413" opacity=".8"><path d="M-10 118c4-12 18-14 26-4-8 6-18 8-26 4zM36 106c2-12 16-16 26-8-6 8-18 12-26 8zM6 92c0-14 14-22 28-16-2 12-16 20-28 16z"/></g></svg>`;
