import type { Character } from '@/data/character';

function rawAvatar(c: Character, headOnly: boolean): string {
  const sk = c.skin, hc = c.hairC, oc = c.outC, dark = '#1D1D1B';
  const hairBack = c.hair === 'long' ? `<ellipse cx="60" cy="54" rx="24" ry="30" fill="${hc}"/>` : '';
  const hood = c.outfit === 'jacket' ? `<circle cx="60" cy="46" r="27" fill="${oc}" opacity=".85"/>` : '';
  const bag = c.acc === 'bag' ? `<rect x="30" y="66" width="60" height="44" rx="10" fill="#6B4E2E"/>` : '';
  let top = '';
  if (c.hair === 'short' || c.hair === 'long') top = `<path d="M39 42 Q38 18 60 18 Q82 18 81 42 Q75 29 60 29 Q46 29 39 42Z" fill="${hc}"/>`;
  if (c.hair === 'bun') top = `<circle cx="60" cy="15" r="8" fill="${hc}"/><path d="M39 42 Q38 18 60 18 Q82 18 81 42 Q75 30 60 30 Q46 30 39 42Z" fill="${hc}"/>`;
  if (c.hair === 'curly') top = [[42, 32], [48, 24], [56, 20], [64, 20], [72, 24], [78, 32], [40, 40], [80, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${hc}"/>`).join('');
  let hat = '';
  if (c.hat === 'nonla') hat = `<path d="M26 34 L60 4 L94 34Z" fill="#E6D3A0" stroke="#B89B5E"/><path d="M38 24 L82 24 M47 16 L73 16" stroke="#B89B5E"/>`;
  if (c.hat === 'cap') hat = `<path d="M39 34 Q40 15 60 15 Q80 15 81 34Z" fill="${oc}"/><rect x="72" y="30" width="24" height="5" rx="2.5" fill="${oc}"/>`;
  if (c.hat === 'bucket') hat = `<path d="M40 32 Q42 14 60 14 Q78 14 80 32Z" fill="#D9CDB4"/><ellipse cx="60" cy="33" rx="29" ry="5" fill="#C8BA9C"/>`;
  const head = `${hood}${hairBack}<circle cx="38" cy="45" r="4" fill="${sk}"/><circle cx="82" cy="45" r="4" fill="${sk}"/><circle cx="60" cy="44" r="21" fill="${sk}"/>${top}<circle cx="52.5" cy="45" r="2.3" fill="${dark}"/><circle cx="67.5" cy="45" r="2.3" fill="${dark}"/><path d="M54 53 Q60 58 66 53" stroke="${dark}" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="48" cy="51" r="3" fill="#E58A7A" opacity=".35"/><circle cx="72" cy="51" r="3" fill="#E58A7A" opacity=".35"/>${hat}`;
  if (headOnly) return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="26 2 68 66">${head}</svg>`;
  let body = '';
  const legs = c.outfit === 'aodai' ? '#E4DCCD' : '#2F3B45';
  body += `<rect x="44" y="112" width="13" height="38" rx="5" fill="${legs}"/><rect x="63" y="112" width="13" height="38" rx="5" fill="${legs}"/><rect x="41" y="146" width="17" height="7" rx="3.5" fill="${dark}"/><rect x="62" y="146" width="17" height="7" rx="3.5" fill="${dark}"/>`;
  body += `<path d="M34 72 L24 104 L31 106 L40 80Z" fill="${sk}"/><path d="M86 72 L96 104 L89 106 L80 80Z" fill="${sk}"/>`;
  if (c.outfit === 'aodai') body += `<path d="M42 64 Q60 58 78 64 L86 138 H34Z" fill="${oc}"/><path d="M52 64 Q60 70 68 64" stroke="#fff" stroke-opacity=".5" fill="none"/><path d="M42 64 L32 84 L38 88 L44 76 M78 64 L88 84 L82 88 L76 76" fill="${oc}"/>`;
  else body += `<path d="M40 64 Q60 57 80 64 L82 116 H38Z" fill="${oc}"/><path d="M40 64 L30 82 L37 86 L44 74Z M80 64 L90 82 L83 86 L76 74Z" fill="${oc}"/>`;
  if (c.outfit === 'jacket') body += `<path d="M60 63 V116" stroke="#fff" stroke-opacity=".6" stroke-width="1.5"/><path d="M50 62 L60 72 L70 62" stroke="#fff" stroke-opacity=".5" fill="none"/>`;
  if (c.outfit === 'floral') body += [[48, 76], [66, 74], [56, 90], [72, 96], [46, 104], [62, 108]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#fff" opacity=".75"/><circle cx="${x}" cy="${y}" r="1.2" fill="#E8B04B"/>`).join('');
  if (c.acc === 'bag') body += `<path d="M44 64 L46 112 M76 64 L74 112" stroke="#4E3820" stroke-width="4"/>`;
  if (c.acc === 'camera') body += `<path d="M46 63 L56 88 M74 63 L64 88" stroke="${dark}" stroke-width="1.5"/><rect x="51" y="84" width="18" height="13" rx="2.5" fill="${dark}"/><circle cx="60" cy="90.5" r="4" fill="#5C6B73"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 160">${bag}${body}${head}</svg>`;
}

function rcParts(id: string, sk: string): { body: string; hat: string } {
  const dk = '#1D1D1B';
  const legs = (c: string) => `<rect x="44" y="112" width="13" height="38" rx="5" fill="${c}"/><rect x="63" y="112" width="13" height="38" rx="5" fill="${c}"/>`;
  const feet = `<rect x="41" y="146" width="17" height="7" rx="3.5" fill="${dk}"/><rect x="62" y="146" width="17" height="7" rx="3.5" fill="${dk}"/>`;
  const arms = `<path d="M34 72 L24 104 L31 106 L40 80Z" fill="${sk}"/><path d="M86 72 L96 104 L89 106 L80 80Z" fill="${sk}"/>`;
  const sleeves = (c: string) => `<path d="M40 64 L28 96 L36 99 L45 76Z M80 64 L92 96 L84 99 L75 76Z" fill="${c}"/>`;
  const P: Record<string, { body: string; hat: string }> = {
    tuthan: {
      body: `${legs('#2B2320')}${feet}${arms}${sleeves('#7A4E2D')}<path d="M40 64 Q60 57 80 64 L88 142 H32Z" fill="#7A4E2D"/><path d="M50 63 L60 84 L70 63Z" fill="#C0392B"/><rect x="36" y="96" width="48" height="7" rx="2" fill="#E8B04B"/><path d="M58 103 L54 126 M62 103 L66 126" stroke="#E8B04B" stroke-width="3"/><path d="M36 106 L32 142 H48 L52 104Z" fill="#5C3A20" opacity=".55"/>`,
      hat: `<ellipse cx="60" cy="27" rx="37" ry="8" fill="#3B2A1A"/><ellipse cx="60" cy="25" rx="20" ry="5" fill="#5A4129"/>${[28, 36, 84, 92].map((x) => `<path d="M${x} 30 V${x < 60 ? 40 : 40}" stroke="#E8B04B" stroke-width="1.5"/>`).join('')}`,
    },
    daodo: {
      body: `${legs('#262A4A')}${feet}${arms}${sleeves('#262A4A')}<path d="M40 64 Q60 57 80 64 L84 128 H36Z" fill="#262A4A"/><path d="M52 62 L52 128 M68 62 L68 128" stroke="#C0392B" stroke-width="4"/><rect x="36" y="120" width="48" height="8" fill="#C0392B"/><path d="M36 124 H84" stroke="#E8B04B" stroke-width="1.5" stroke-dasharray="3 3"/>${[70, 80, 90].map((y) => `<circle cx="52" cy="${y}" r="2" fill="#E8B04B"/><circle cx="68" cy="${y}" r="2" fill="#E8B04B"/>`).join('')}`,
      hat: `<ellipse cx="60" cy="24" rx="28" ry="15" fill="#C0392B"/><path d="M34 26 Q60 14 86 26" stroke="#8E2418" stroke-width="2" fill="none"/>${[40, 50, 60, 70, 80].map((x) => `<circle cx="${x}" cy="12" r="3" fill="#E74C3C"/>`).join('')}`,
    },
    hmong: {
      body: `${legs(sk)}${feet}${arms}${sleeves('#1F2A44')}<path d="M40 64 Q60 57 80 64 L80 96 H40Z" fill="#1F2A44"/><path d="M28 92 L34 99 M86 92 L92 99" stroke="#C0392B" stroke-width="3"/><path d="M38 96 L82 96 L92 134 H28Z" fill="#2C3E66"/>${([['#C0392B', 104], ['#E8B04B', 112], ['#2E8B57', 120], ['#C0392B', 128]] as [string, number][]).map(([c, y]) => `<path d="M${32 + (y - 96) * 0.09} ${y} H${88 - (y - 96) * 0.09}" stroke="${c}" stroke-width="4"/>`).join('')}<rect x="52" y="96" width="16" height="36" fill="#B0325A" opacity=".85"/>`,
      hat: `<path d="M36 40 Q36 14 60 14 Q84 14 84 40 Q72 30 60 30 Q48 30 36 40Z" fill="#D94F7A"/>${[42, 50, 58, 66, 74].map((x) => `<path d="M${x} 18 V36" stroke="#fff" stroke-opacity=".6" stroke-width="1.5"/>`).join('')}<path d="M38 24 H82" stroke="#fff" stroke-opacity=".6" stroke-width="1.5"/>`,
    },
    thai: {
      body: `${legs(dk)}${feet}${arms}${sleeves('#3AA6A0')}<path d="M40 64 Q60 57 80 64 L79 92 H41Z" fill="#3AA6A0"/>${[70, 76, 82, 88].map((y) => `<circle cx="60" cy="${y}" r="2.2" fill="#E5E7EB" stroke="#9CA3AF" stroke-width=".6"/>`).join('')}<path d="M41 92 H79 L83 148 H37Z" fill="#1E1E1E"/><rect x="37" y="136" width="46" height="8" fill="#B4573A"/><path d="M38 140 H82" stroke="#E8B04B" stroke-width="1.2" stroke-dasharray="2 2"/>`,
      hat: `<path d="M36 40 Q36 16 60 16 Q84 16 84 40 L88 46 L84 44 Q72 30 60 30 Q48 30 36 44 L32 46Z" fill="#1E1E1E"/><path d="M84 40 L92 52 M84 40 L88 54" stroke="#C0392B" stroke-width="2.5"/><path d="M86 46 L90 50" stroke="#E8B04B" stroke-width="2"/>`,
    },
    hue: {
      body: `${legs('#F2EEE6')}${feet}${arms}<path d="M42 64 Q60 58 78 64 L86 138 H34Z" fill="#6B3FA0"/><path d="M52 64 Q60 70 68 64" stroke="#fff" stroke-opacity=".5" fill="none"/><path d="M42 64 L32 84 L38 88 L44 76 M78 64 L88 84 L82 88 L76 76" fill="#6B3FA0"/><path d="M60 70 V136" stroke="#4E2A7A" stroke-width="1"/>`,
      hat: `<path d="M38 34 Q38 20 60 20 Q82 20 82 34" fill="#5A2E8C"/><ellipse cx="60" cy="30" rx="24" ry="8" fill="none" stroke="#5A2E8C" stroke-width="7"/><path d="M39 30 Q60 37 81 30" stroke="#8A5CC4" stroke-width="2" fill="none"/>`,
    },
    cham: {
      body: `${legs('#F4EFE6')}${feet}${arms}${sleeves('#F4EFE6')}<path d="M40 64 Q60 57 80 64 L86 140 H34Z" fill="#F4EFE6"/><path d="M60 62 V140" stroke="#C0392B" stroke-width="3"/><path d="M34 136 H86" stroke="#C0392B" stroke-width="5"/><path d="M28 94 L36 98 M92 94 L84 98" stroke="#C0392B" stroke-width="3"/>`,
      hat: `<path d="M36 42 Q34 14 60 14 Q86 14 84 42 L88 62 L82 60 L80 38 Q70 26 60 26 Q50 26 40 38 L38 60 L32 62Z" fill="#F4EFE6"/><path d="M38 24 Q60 12 82 24" stroke="#C0392B" stroke-width="4" fill="none"/>`,
    },
    kho: {
      body: `${legs('#1E1E1E')}${feet}${arms}${sleeves('#1E1E1E')}<path d="M40 64 Q60 57 80 64 L82 118 H38Z" fill="#1E1E1E"/>${[78, 86, 104].map((y, i) => `<rect x="39" y="${y}" width="42" height="${i === 2 ? 6 : 4}" fill="${i === 1 ? '#F2EEE6' : '#C0392B'}"/>`).join('')}<path d="M28 90 L36 94 M92 90 L84 94" stroke="#C0392B" stroke-width="3"/>`,
      hat: `<rect x="37" y="30" width="46" height="6" rx="3" fill="#C0392B"/>${[44, 52, 60, 68, 76].map((x) => `<circle cx="${x}" cy="33" r="1.6" fill="#F2EEE6"/>`).join('')}`,
    },
    baba: {
      body: `${legs(dk)}${feet}${arms}${sleeves('#4A3A33')}<path d="M40 64 Q60 57 80 64 L84 120 H36Z" fill="#4A3A33"/><path d="M60 66 V120" stroke="#2E241F" stroke-width="1.2"/>${[74, 84, 94, 104].map((y) => `<circle cx="62.5" cy="${y}" r="1.8" fill="#E8DCC8"/>`).join('')}<path d="M46 62 Q60 74 74 62 L76 68 Q60 82 44 68Z" fill="#1E1E1E"/>${[50, 56, 62, 68].map((x) => `<rect x="${x}" y="66" width="3" height="3" fill="#F2EEE6"/>`).join('')}<path d="M68 68 L72 86 L66 84Z" fill="#1E1E1E"/>`,
      hat: `<path d="M26 34 L60 4 L94 34Z" fill="#E6D3A0" stroke="#B89B5E"/><path d="M38 24 L82 24 M47 16 L73 16" stroke="#B89B5E"/>`,
    },
  };
  return P[id];
}

const hairBackOf = (c: Character) => `<ellipse cx="60" cy="54" rx="24" ry="30" fill="${c.hairC}"/>`;

/** Nhân vật mặc đồ thường. Tóc dài vẽ sau thân áo. */
export function avatarXml(c: Character, headOnly = false): string {
  let s = rawAvatar(c, headOnly);
  if (!headOnly && c.hair === 'long') {
    const e = hairBackOf(c), o = s.indexOf('>') + 1;
    s = s.replace(e, '');
    s = s.slice(0, o) + e + s.slice(o);
  }
  return s;
}

/** Nhân vật mặc trang phục vùng miền `rcId` (không kiểm tra đã mở khoá hay chưa). */
export function costumeXml(c: Character, rcId: string, headOnly = false): string {
  const parts = rcParts(rcId, c.skin);
  const svg = avatarXml({ ...c, hat: 'none', outfit: 'tee', acc: 'none' }, headOnly);
  if (headOnly) return svg.replace('</svg>', parts.hat + '</svg>');
  const open = svg.indexOf('>') + 1, headAt = svg.indexOf('<circle cx="38" cy="45"');
  return svg.slice(0, open) + (c.hair === 'long' ? hairBackOf(c) : '') + parts.body + svg.slice(headAt).replace('</svg>', parts.hat + '</svg>');
}

/** Bóng xám cho trang phục chưa mở khoá. */
export const silhouetteXml = (xml: string, color = '#CBD5CF') =>
  xml.replace(/fill="(?!none)[^"]*"/g, `fill="${color}"`).replace(/stroke="[^"]*"/g, `stroke="${color}"`);

/** Bản đen trắng, nhạt đi: dùng cho bộ trang phục bạn bè chưa mở. */
export const grayXml = (xml: string) =>
  xml.replace(/(fill|stroke)="#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})"/g, (_, attr: string, hex: string) => {
    const full = hex.length === 3 ? [...hex].map((ch) => ch + ch).join('') : hex;
    const [r, g, b] = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16));
    const v = Math.round((0.3 * r + 0.59 * g + 0.11 * b) * 0.55 + 255 * 0.45).toString(16).padStart(2, '0');
    return `${attr}="#${v}${v}${v}"`;
  });
