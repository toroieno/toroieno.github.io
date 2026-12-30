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
// ---------- Hỏa Diệm Sơn ----------
const FAN = fill('M92 92l8-14 5 3-8 14z', '#5b351c') + fill('M100 80C84 60 88 26 116 10c22 20 20 52 2 72-6 4-12 4-18-2z', '#2f7d4f') + cut('M106 80c0-24 4-46 10-64M104 62l-10-10M106 48l-10-12M109 60l12-8M112 44l11-9', 1.4);
const CLUB = `<path d="M66 128L118 44" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>${cut('M74 115l5 3M80 105l5 3M104 66l5 3M110 56l5 3', 1.5)}`;
Object.assign(FOES, {
  flame: puppet(torso('#8c2318', GOLD) + fill('M40 44C30 26 44 18 42 2c12 6 14 14 14 20C58 8 68 2 68-14c14 12 12 24 10 32 6-4 8-8 9-14 10 14 8 28 2 40-4 10-14 16-25 15-12 0-21-6-24-15z', '#e0561b') + fill('M50 44c-4-10 4-14 4-22 8 6 8 10 8 14 4-4 6-8 6-14 8 8 8 14 6 20 4-1 6-3 7-6 4 8 2 14-2 18-6 6-24 6-29-10z', '#f2a52c') +
    eye(72, 40, RED) + eye(58, 40, RED) + cut('M58 50c5 4 12 4 17 0') + arm('#8c2318', '#e0561b', FORK)),
  ox: puppet(torso('#5a3a20', RED) + fill('M46 24C30 24 24 12 28-2c6 10 14 12 26 14zM74 16c8-4 12-12 10-22 10 10 10 24-2 32z', '#ead9b5') + fill('M42 34c0-14 10-22 23-22 12 0 20 7 21 16l12 12c4 6 0 14-8 14l-10 1c-6 5-14 6-21 4-10-2-17-12-17-25z', '#7a4a2a') + fill('M42 30l-14-2c2 8 8 12 15 11z', '#7a4a2a') +
    fill('M84 38l12 4c3 5 0 10-6 10l-10 0z', '#d9a57c') + eye(72, 30, RED) + `<circle cx="92" cy="45" r="1.800" fill="${INK}"/><path d="M90 50a5 5 0 1 0 8 0" fill="none" stroke="#e8b02e" stroke-width="2.200"/>` + cut('M48 20c6-4 16-6 26-4', 1.3) + arm('#5a3a20', '#7a4a2a', BLADE)),
  carp: puppet(fill('M36 84C22 78 12 84 4 74c0 14 0 24-4 36 14-4 26-2 38-8z', '#2b6f8a') + cut('M6 84c8 6 18 6 28 4M6 100c8-4 18-4 28-4', 1.3) + torso('#24566e', GOLD) +
    fill('M52 16C46 6 50-6 60-10c10 6 18 14 20 26z', RED) + cut('M58-4l4 16M66 0l4 12', 1.3) + fill('M42 38c0-16 12-26 26-25 12 1 20 8 26 18 3 5 2 8-3 9l5 5c-6 8-18 14-30 13-14 0-24-8-24-20z', '#2f86a3') + eye(74, 29, INK) + cut('M52 26c5 6 5 18 0 26M58 24c5 8 5 18 0 28', 1.3) + cut('M80 44l12-3') +
    `<path d="M88 46c6 4 8 10 6 16M84 48c2 6 2 10-2 14" fill="none" stroke="${RED}" stroke-width="2" stroke-linecap="round"/>` + arm('#24566e', '#2f86a3', FORK)),
  fox: puppet(fill('M40 104C18 112 0 98-4 74c10 8 14 6 18-2 4 12 14 18 28 16z', '#e6ded0') + fill('M-4 74c10 8 14 6 18-2 2 6 4 9 8 12-8 6-18 6-23 2z', '#c65a22') + torso('#7d3f7a', JADE, '#4b2a5c') +
    fill('M44 22L42-6l18 14zM68 10L84-8l2 28z', '#c65a22') + fill('M47 14l0-12 8 7zM74 9l7-9 1 14z', INK) + fill('M42 44c-4-20 6-34 23-34 12 0 20 8 21 18l14 10c1 4-2 6-6 6l-12 4c-4 8-10 12-18 11-10 0-20-4-22-15z', '#c65a22') + fill('M66 40c8 0 18-4 26-8l8 6c1 4-2 6-6 6l-12 4c-4 8-10 12-18 11 2-6 2-12 2-19z', '#f3e8d6') +
    eye(75, 28, RED) + `<circle cx="99" cy="38" r="2.500" fill="${INK}"/><circle cx="54" cy="12" r="4" fill="${RED}"/><circle cx="62" cy="9" r="3" fill="#e8b02e"/>` + arm('#7d3f7a', '#c65a22', BLADE)),
  princess: puppet(torso('#1f6b57', '#e8b02e', '#144536') + fill('M44 18c-4-12 6-24 18-24s20 10 16 22z', INK) + fill('M42 46c-4-22 8-34 22-34s22 12 18 24c-10-2-18-6-22-10-4 8-2 26-6 34-6-2-10-8-12-14z', INK) + fill('M58 28c10-4 22 0 23 10l4 5-4 2c-1 8-8 12-16 10-8-1-11-20-7-27z', '#e8b48c') + eye(73, 36) + fill('M65 32c4-4 9-3 13 0l1-3c-5-3-11-2-14 3z', INK) + `<circle cx="77" cy="46" r="2.500" fill="${RED}"/>` +
    fill('M42 14l6-14 6 9 6-15 6 13 9-8 2 15c-10-5-24-5-35 0z', '#e8b02e') + cut('M48 9c8-4 18-4 26-1', 1.3) + arm('#1f6b57', '#e8b48c', FAN)),
  // Ngưu Ma Vương: hình người, hóa gấu, rồi hiện nguyên hình là trâu trắng
  bullking: puppet(fill('M44 60C26 74 20 104 16 132c14 6 24 2 34-6z', RED) + torso('#3a3f52', '#e8b02e') + cut('M44 72c4 4 8 4 12 0M64 72c4 4 8 4 12 0M42 80c4 4 8 4 12 0M66 80c4 4 8 4 12 0', 1.3) +
    fill('M46 22C22 26 10 10 14-12c8 16 20 18 38 18zM72 12c14-2 24-12 24-28 14 18 8 40-14 44z', '#f0e2c0') + fill('M42 36c-2-16 10-26 24-26 12 0 21 7 22 17l12 12c4 6 0 14-8 14l-10 2c-6 5-14 6-22 4-10-2-17-12-18-23z', '#4a2a1c') + fill('M85 38l12 4c3 5 0 10-6 10l-10 1z', '#b87a55') + eye(73, 30, RED) + fill('M64 24l16 3-1-5c-5-2-10-2-15 2z', INK) +
    fill('M44 22c8-12 30-14 41-2l-2 5c-11-7-27-7-37 2z', '#e8b02e') + `<circle cx="66" cy="13" r="4" fill="${RED}"/><path d="M91 50a5 5 0 1 0 8 0" fill="none" stroke="#e8b02e" stroke-width="2.500"/>` + arm('#3a3f52', '#4a2a1c', CLUB)),
  bear: puppet(torso('#4a2f1c', INK, '#3a2415') + `<circle cx="46" cy="14" r="9" fill="#3a2415"/><circle cx="46" cy="14" r="4" fill="#8a5a32"/><circle cx="76" cy="10" r="8" fill="#3a2415"/>` + fill('M38 38c-2-18 10-29 27-29 14 0 23 9 24 19 8 1 12 6 11 12-2 6-8 7-13 7-5 9-14 12-24 11-14-1-23-8-25-20z', '#4a2f1c') + fill('M80 32c8-3 19 0 19 8-1 7-10 8-18 7z', '#a8743f') + fill('M92 30c5 0 9 3 8 7l-8 0z', INK) + eye(74, 27, RED) + fill('M80 45l2 7 3-7zM88 45l2 6 3-7z', L) + cut('M46 30l-5 5M50 40l-6 6M52 50l-5 5') +
    arm('#4a2f1c', '#3a2415', `<path d="M96 80l12-8M98 85l14-2M97 90l12 5" stroke="${L}" stroke-width="3" stroke-linecap="round"/>`)),
  bull: puppet(fill('M12 82C-6 84-12 104-8 126l6 2c0-18 4-30 16-34z', '#d9c9a8') + `<g>${fill('M6 80c8-18 36-26 62-20 10-14 28-18 40-8l20 24c5 8 0 16-9 16l-16 2c-4 12-10 18-18 20l2 36H72l-4-32c-12 3-24 3-34 0l-3 32H16l-1-42C6 100 2 90 6 80z', '#f4ead2')}${fill('M16 142h15v7H14zM72 142h15v7H70z', INK)}
    ${fill('M88 54C70 40 70 14 90-2c-4 18 2 32 18 44zM106 48c-2-18 8-34 26-40-6 14-6 26-4 44z', '#c8871a')}${fill('M116 74l14 4c3 6 0 12-7 12l-10 1z', '#e0a58a')}${eye(106, 66, RED)}<path d="M122 90a5 5 0 1 0 9-1" fill="none" stroke="${RED}" stroke-width="2.500"/>
    <path d="M20 86c10-8 24-10 36-6M24 98c12-6 26-6 38-2M76 74c4 8 4 18 0 26M84 70c4 8 5 20 1 30" fill="none" stroke="#a88a52" stroke-width="1.800" stroke-linecap="round"/></g>`)
});

// ---------- Động Bàn Tơ ----------
const SILK = '#e6dcc6', PLUM = '#5b2a5e';
const wing = (d, veins) => `<path d="${d}" fill="${SILK}" opacity=".9"/><path d="${veins}" fill="none" stroke="#7d6a55" stroke-width="1.300" stroke-linecap="round"/>`;
const feelers = (d, tips = []) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="2.600" stroke-linecap="round"/>${tips.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.200" fill="${INK}"/>`).join('')}`;
// Chân nhện, mỗi chân gồm hai đốt
const legs = (list, c, w = 5) => `<g fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${list.map(d => `<path d="${d}"/>`).join('')}</g>`;
const WEB = `<g fill="none" stroke="${SILK}" stroke-width="1.800" stroke-linecap="round"><path d="M94 86L128 44M94 86l40-16M94 86l42 8M94 86l22-46M94 86l36 30"/><path d="M104 64l9 0 7 9 2 13-7 11M110 51l13 2 9 15 1 23-11 15" stroke-width="1.400"/></g>`;
Object.assign(FOES, {
  bee: puppet(wing('M52 68C36 32 6 14-10 24c-6 18 24 44 60 50z', 'M46 66C32 48 14 34-2 30M48 70C30 62 14 52 0 40') + wing('M50 78C28 66 2 66-10 78c8 14 36 16 60 8z', 'M46 80C30 76 14 74 0 78') +
    `<g transform="rotate(-32 40 112)"><ellipse cx="22" cy="112" rx="27" ry="17" fill="#d99a1f"/><path d="M8 98c-4 9-4 19 0 28M20 95c-4 11-4 23 0 34M32 97c-3 9-3 21 0 30" fill="none" stroke="${INK}" stroke-width="6"/><path d="M-4 108l-14 4 14 4z" fill="${INK}"/></g>` + torso('#c8871a', INK) +
    feelers('M58 14C54 0 44-8 34-8M70 12c2-12 10-18 20-18', [[34, -8], [90, -6]]) + fill('M40 38c0-16 10-26 25-26s24 10 24 24c0 15-9 25-24 25s-25-9-25-23z', '#d99a1f') + fill('M42 28c8-12 34-18 44-4-14-2-30 0-44 4z', INK) + `<ellipse cx="77" cy="35" rx="7" ry="9" fill="${INK}"/><circle cx="79" cy="32" r="2.500" fill="${L}"/>` + cut('M66 51c6 3 11 2 16-2') + arm('#c8871a', INK, FORK)),
  dragonfly: puppet(fill('M48 84C30 92 8 112-10 142l8 4c14-20 34-38 54-46z', '#1f7a80') + cut('M34 94l6 8M22 104l6 8M10 116l7 7M0 130l7 5', 2) + wing('M52 66C34 30 4 0-14 2c-4 14 26 50 62 70z', 'M46 62C30 40 10 18-6 10M48 66C28 50 10 36-2 20') + wing('M50 74C28 56-4 48-14 58c4 14 34 24 62 22z', 'M44 74C28 66 10 60-4 62') +
    torso('#17606b', GOLD) + fill('M44 42c0-12 10-20 22-20s20 7 20 17c0 12-8 20-20 20s-22-6-22-17z', '#1f7a80') + `<ellipse cx="56" cy="22" rx="13" ry="12" fill="${RED}"/><ellipse cx="80" cy="24" rx="12" ry="13" fill="${RED}"/>` + cut('M48 20c4-6 10-7 14-4M73 20c4-5 9-5 13-1M50 27h12M73 29h13', 1.400) + `<circle cx="84" cy="23" r="3" fill="${INK}"/><circle cx="60" cy="22" r="3" fill="${INK}"/>` + cut('M68 50c5 3 10 2 15-1') + arm('#17606b', '#1f7a80', BLADE)),
  beetle: puppet(fill('M54 54C22 48 0 74 2 104c2 20 18 30 40 26l12-20z', '#33241c') + cut('M50 60C28 60 12 80 12 106M46 70c-12 6-20 18-20 34M42 124c-8 2-16 0-22-6', 1.500) + torso('#7a2f1c', GOLD) +
    fill('M66 18C66 0 80-14 100-14c-4 4-6 8-5 12 5-2 9-1 13 2-14 2-22 10-24 24z', INK) + fill('M40 40c0-16 11-26 27-26 13 0 22 8 23 19 5 2 7 6 5 10-3 4-7 4-10 4-4 9-12 13-21 12-14 0-24-7-24-19z', '#33241c') + cut('M46 34c4-8 12-13 22-13M50 42c1-4 3-7 6-9', 1.400) + eye(76, 34, RED) + fill('M88 46l8 3-3 6-8-4z', '#7a2f1c') + cut('M66 49c5 3 10 3 15 0') + arm('#7a2f1c', '#33241c', CLUB)),
  hopper: puppet(legs(['M46 104L10 62L2 146l-12 2'], '#4f7a26', 8) + cut('M42 98L14 66', 1.500) + fill('M50 66C30 74 8 100-4 128c20 0 44-10 58-26z', '#7fa03a') + cut('M44 76C28 88 12 106 4 122M48 86c-12 8-22 18-30 30', 1.300) + torso('#4f7a26', RED) +
    feelers('M66 8C58-10 40-16 22-12M76 8c4-14 18-22 34-18') + fill('M42 26c2-12 14-18 28-16 12 2 18 10 18 20l4 20c0 8-8 12-16 10C58 58 40 46 42 26z', '#7fa03a') + `<ellipse cx="66" cy="26" rx="8" ry="10" fill="${INK}"/><circle cx="68" cy="23" r="2.600" fill="${L}"/>` + cut('M78 48c4 2 8 2 12 0M50 38c4 8 10 13 18 16', 1.500) + arm('#4f7a26', '#7fa03a', BLADE)),
  weaver: puppet(legs(['M50 74L16 44L-8 70', 'M48 82L8 74L-12 104', 'M48 92L12 104L0 140'], PLUM, 4.500) + torso('#8a4a86', JADE, PLUM) + fill('M42 44c-4-20 8-32 22-32s22 12 18 24c-10-2-18-6-22-10-4 8-2 26-6 34-6-2-10-8-12-16z', INK) + `<circle cx="46" cy="10" r="10" fill="${INK}"/><circle cx="76" cy="6" r="9" fill="${INK}"/><circle cx="52" cy="17" r="3.500" fill="${RED}"/><circle cx="72" cy="13" r="3.500" fill="${RED}"/>` +
    fill('M58 28c10-4 22 0 23 10l4 5-4 2c-1 8-8 12-16 10-8-1-11-20-7-27z', '#e8b48c') + eye(73, 36) + fill('M66 31c4-3 8-3 12-1l-1-2c-4-2-8-1-11 1z', INK) + `<circle cx="77" cy="46" r="2.500" fill="${RED}"/>` + arm('#8a4a86', '#e8b48c', WEB)),
  // Trùm: Nhện chúa, nguyên hình con nhện, rồi Đa Mục Quái là con rết trăm mắt
  queen: puppet(legs(['M50 68L18 20L-10 34', 'M48 76L4 48L-14 78', 'M48 86L4 84L-12 118', 'M50 96L16 112L6 146'], INK, 5) + fill('M44 62C26 78 22 110 20 136c14 4 24 0 34-8z', RED) + torso(PLUM, '#e8b02e', '#3a1a3d') + fill('M42 48c-6-24 6-38 22-38s24 12 19 26c-10-2-19-6-23-10-4 8-1 30-6 38-6-2-10-8-12-16z', INK) +
    fill('M58 28c10-4 22 0 23 10l4 5-4 2c-1 8-8 12-16 10-8-1-11-20-7-27z', '#e6c3a6') + eye(73, 36, RED) + fill('M65 32c4-4 9-3 13 0l1-3c-5-3-11-2-14 3z', INK) + `<circle cx="77" cy="46" r="2.600" fill="${RED}"/>` + fill('M40 16l2-20 9 11 4-19 8 15 8-17 5 18 11-9-2 21c-14-6-31-6-45 0z', '#e8b02e') + cut('M46 9c10-4 24-4 36-1', 1.400) + `<circle cx="64" cy="6" r="3.500" fill="${RED}"/>` + arm(PLUM, '#e6c3a6', WEB)),
  spider: puppet(legs(['M70 98L46 40L20 28', 'M76 96L74 34L96 8', 'M66 104L14 78L-10 100', 'M66 110L22 120L4 150'], '#3a1a3d', 6.500) + `<ellipse cx="34" cy="92" rx="42" ry="35" fill="${PLUM}"/>` + cut('M4 82c10-14 24-20 40-20M8 100c14-14 32-18 52-14M20 116c10-8 24-10 38-8') + fill('M24 74l12 14 12-14-12-10zM24 108l12-14 12 14-12 8z', RED) +
    legs(['M84 104L112 58L130 80', 'M88 108L120 92L134 122', 'M82 114L104 126L112 152', 'M74 114L66 136L70 154'], INK, 6.500) + fill('M66 92c2-18 18-26 34-22 14 3 22 14 20 28-2 14-14 22-28 21-16-1-28-11-26-27z', '#3a1a3d') + eye(102, 84, RED) + eye(112, 90, RED) + eye(92, 80, RED) + eye(104, 94, RED) + `<path d="M108 112l4 13 5-12M97 116l2 12 6-11" fill="${L}"/>`),
  centipede: puppet((() => {
    const at = [[8, 138], [24, 128], [40, 124], [56, 126], [70, 118], [74, 102], [66, 88], [54, 76], [48, 60], [54, 44]]; // các đốt thân, từ đuôi lên cổ
    return legs(at.map(([x, y], i) => i < 5 ? `M${x} ${y}l-8 14l-2 10M${x} ${y}l6-18l-4-8` : `M${x} ${y}l20 2l8 9M${x} ${y}l-20-2l-9 7`), '#a8451f', 3.600) +
      at.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" fill="${INK}"/><circle cx="${x}" cy="${y}" r="11" fill="#7a1f1c"/>${eye(x, y, RED)}`).join('');
  })() + feelers('M66 8C60-8 44-16 28-14M80 8c6-14 20-20 34-16') + fill('M42 30c0-15 12-24 28-24 15 0 25 9 26 22 0 14-11 23-26 23-16 0-28-8-28-21z', '#a8451f') + eye(80, 24, RED) + eye(66, 20, RED) + eye(54, 26, RED) + eye(70, 32, RED) + `<path d="M90 38c10 0 16 6 14 16-4-4-9-6-16-6zM82 46c6 4 8 10 4 17-3-5-6-8-12-10z" fill="${INK}"/>`)
});

// ---------- Cảnh ----------
const scene = body => `<svg class="hills" viewBox="0 0 400 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${body}</svg>`;
const flame = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><g class="flame" style="animation-delay:-${(x * 7 % 13) / 10}s"><path d="M0 0c-16-10-16-30-4-42-1 10 4 12 6 16 4-8 2-18-2-28 16 12 26 36 12 52-3 3-8 4-12 2z" fill="#d8401a"/><path d="M1-2c-9-6-8-18-2-24 1 6 4 7 5 10 3-3 3-7 2-11 8 8 11 18 4 25-3 2-6 2-9 0z" fill="#ffc24a"/></g></g>`;
// Mạng nhện: tâm (x, y), bán kính r, các nan từ góc a đến góc b (độ)
const cobweb = (x, y, r, a, b) => {
  const n = 6, p = (i, k) => { const t = (a + (b - a) * i / n) * Math.PI / 180; return [x + Math.cos(t) * r * k, y + Math.sin(t) * r * k].map(v => v.toFixed(1)).join(' '); };
  const rays = [...Array(n + 1)].map((_, i) => `M${x} ${y}L${p(i, 1)}`).join('');
  const rings = [.3, .5, .7, .9].map(k => `M${p(0, k)}` + [...Array(n)].map((_, i) => `Q${p(i + .5, k * .86)} ${p(i + 1, k)}`).join('')).join('');
  return `<path d="${rays}${rings}" fill="none" stroke="#fffaf0" stroke-width="1.600" opacity=".85"/>`;
};
const cocoon = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0-90V-24" stroke="#fffaf0" stroke-width="2"/><ellipse rx="12" ry="25" fill="#efe4d2"/><path d="M-10-12c8 5 14 5 20 0M-12-2c8 6 16 6 24 0M-12 8c8 6 16 6 24 0M-8 18c6 4 11 4 16 0" fill="none" stroke="#9a8570" stroke-width="1.600"/></g>`;
const SCENERY = {
  tiger: scene(`<path d="M0 200v-62c22-30 40-52 58-54 14 2 22 26 38 30 18-22 34-46 52-48 22 4 34 44 58 52 20-16 36-40 56-40 22 2 34 34 52 40 24-18 52-40 86-34v116z" fill="#a8641f" opacity=".28"/>
    <path d="M0 200v-26c60-14 120-6 200-8s140-8 200 4v30z" fill="#4a2413" opacity=".75"/>
    <g fill="none" stroke="#4a2413" stroke-width="5" stroke-linecap="round" opacity=".8"><path d="M16 178c4-30-6-50 6-86M20 128c-8-8-14-10-22-10M20 112c8-8 16-10 24-8"/></g>
    <g fill="#4a2413" opacity=".8"><path d="M-10 118c4-12 18-14 26-4-8 6-18 8-26 4zM36 106c2-12 16-16 26-8-6 8-18 12-26 8zM6 92c0-14 14-22 28-16-2 12-16 20-28 16z"/></g>`),
  fire: scene(`<path d="M0 200v-80l34-46 22 26 38-62 34 54 26-30 40 62 32-52 30 34 44-70 36 60 24-26 40 48v82z" fill="#9c2c12" opacity=".4"/>
    <g class="flames">${flame(94, 112, .7)}${flame(300, 116, .8)}${flame(154, 122, .6)}${flame(228, 118, .7)}${flame(34, 116, .6)}${flame(364, 114, .6)}</g>
    <path d="M0 200v-26l50-6 40 6 60-8 50 6 60-6 60 8 80-6v32z" fill="#3d120a" opacity=".85"/>
    <g class="flames">${flame(12, 178, .7)}${flame(190, 178, .5)}${flame(212, 180, .7)}${flame(388, 178, .7)}</g>`),
  web: scene(`<path d="M0 0h400v24l-18 34-14-30-22 14-18 44-16-46-30-10-24 26-14-30-40 6-20 34-18-38-34-2-22 42-20-40-28 8-20 44-22-40-20 10z" fill="#3a2040" opacity=".26"/>
    <path d="M0 0v200h44c-20-30-26-64-14-96C38 70 30 34 0 0zM400 0v200h-44c18-34 26-60 14-98-8-30-2-66 30-102z" fill="#3a2040" opacity=".55"/>
    <g class="webs">${cobweb(0, 0, 130, 0, 90)}${cobweb(400, 0, 140, 90, 180)}${cobweb(200, 84, 58, 0, 360)}${cocoon(150, 88, .8)}${cocoon(262, 74, .65)}</g>
    <path d="M0 200v-24c60-12 130-4 200-6s140-10 200 2v28z" fill="#2a1430" opacity=".85"/>`)
};
