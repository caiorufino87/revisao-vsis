/* Ilustrações em SVG: o Zé Gotinha (img/ze.png) com sistemas digitais do SUS,
   nas cores do layout (grafite + turquesa). */
const SCENES = (() => {
  const T = "#40a0a0", T2 = "#b0e0e0", D = "#1b1c1c", G = "#383e3e";
  const defs = id => `<defs>
    <filter id="glow${id}" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="0" stdDeviation="7" flood-color="${T}" flood-opacity=".75"/></filter>
    <linearGradient id="scr${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#173232"/><stop offset="1" stop-color="#0d1a1a"/></linearGradient>
    <radialGradient id="halo${id}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${T}" stop-opacity=".35"/><stop offset="1" stop-color="${T}" stop-opacity="0"/></radialGradient>
  </defs>`;
  const ze = (x, y, h, id, flip) => {
    const w = h * 304 / 550;
    const tr = flip ? `transform="translate(${2 * x + w} 0) scale(-1 1)"` : "";
    return `<ellipse cx="${x + w / 2}" cy="${y + h - 4}" rx="${w * .42}" ry="${h * .03}" fill="#000" opacity=".45"/>
      <g ${tr}><image href="img/ze.png" x="${x}" y="${y}" width="${w}" height="${h}" filter="url(#glow${id})"/></g>`;
  };
  const hex = (cx, cy, r, icon) => {
    const p = [...Array(6)].map((_, i) => { const a = Math.PI / 3 * i + Math.PI / 6; return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`; }).join(" ");
    return `<g><polygon points="${p}" fill="rgba(64,160,160,.12)" stroke="${T2}" stroke-width="2"/>${icon(cx, cy, r)}</g>`;
  };
  const cross = (cx, cy, r) => `<path d="M${cx - r * .14} ${cy - r * .45}h${r * .28}v${r * .31}h${r * .31}v${r * .28}h-${r * .31}v${r * .31}h-${r * .28}v-${r * .31}h-${r * .31}v-${r * .28}h${r * .31}z" fill="${T2}"/>`;
  const heart = (cx, cy, r) => `<path d="M${cx} ${cy + r * .38}C${cx - r * .7} ${cy - r * .05} ${cx - r * .35} ${cy - r * .55} ${cx} ${cy - r * .18}C${cx + r * .35} ${cy - r * .55} ${cx + r * .7} ${cy - r * .05} ${cx} ${cy + r * .38}z" fill="none" stroke="${T2}" stroke-width="3"/>`;
  const doc = (cx, cy, r) => `<rect x="${cx - r * .3}" y="${cy - r * .42}" width="${r * .6}" height="${r * .84}" rx="4" fill="none" stroke="${T2}" stroke-width="3"/><path d="M${cx - r * .17} ${cy - r * .15}h${r * .34}M${cx - r * .17} ${cy + r * .05}h${r * .34}M${cx - r * .17} ${cy + r * .25}h${r * .2}" stroke="${T2}" stroke-width="3"/>`;
  const db = (cx, cy, r) => `<ellipse cx="${cx}" cy="${cy - r * .3}" rx="${r * .36}" ry="${r * .12}" fill="none" stroke="${T2}" stroke-width="3"/><path d="M${cx - r * .36} ${cy - r * .3}v${r * .6}c0 ${r * .16} ${r * .72} ${r * .16} ${r * .72} 0v-${r * .6}M${cx - r * .36} ${cy}c0 ${r * .16} ${r * .72} ${r * .16} ${r * .72} 0" fill="none" stroke="${T2}" stroke-width="3"/>`;
  const pulse = (cx, cy, r) => `<path d="M${cx - r * .45} ${cy}h${r * .22}l${r * .1}-${r * .3}l${r * .16} ${r * .55}l${r * .1}-${r * .25}h${r * .32}" fill="none" stroke="${T2}" stroke-width="3" stroke-linejoin="round"/>`;
  const label = (x, y, t, s = 15, c = T2, w = 700) => `<text x="${x}" y="${y}" fill="${c}" font-family="Montserrat,Inter,sans-serif" font-size="${s}" font-weight="${w}">${t}</text>`;

  function monitor(x, y, w, h){
    const bars = [["SIM", .72], ["SINASC", .55], ["SINAN", .86], ["SIH", .62], ["SIA", .44]];
    const bw = (w - 80) / bars.length;
    const bh = h * .48, by = y + h * .82;
    return `<rect x="${x + w / 2 - 14}" y="${y + h}" width="28" height="44" fill="${G}"/>
      <rect x="${x + w / 2 - 80}" y="${y + h + 40}" width="160" height="12" rx="6" fill="${G}"/>
      <rect x="${x - 10}" y="${y - 10}" width="${w + 20}" height="${h + 20}" rx="18" fill="#0a0a0a" stroke="${G}" stroke-width="3"/>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="url(#scrH)"/>
      ${label(x + 22, y + 34, "Painel de SIS · SUS", 16, "#fff")}
      ${label(x + 22, y + 56, "dados → informação → decisão", 12, T2, 500)}
      <polyline points="${x + w * .68},${y + 40} ${x + w * .75},${y + 28} ${x + w * .82},${y + 34} ${x + w * .88},${y + 18} ${x + w * .95},${y + 22}" fill="none" stroke="${T2}" stroke-width="3"/>
      ${bars.map(([n, v], i) => {
        const bx = x + 40 + i * bw;
        return `<rect x="${bx}" y="${by - bh * v}" width="${bw * .55}" height="${bh * v}" rx="4" fill="${i % 2 ? T2 : T}"/>
          <text x="${bx + bw * .275}" y="${by + 18}" text-anchor="middle" fill="#cfe" font-family="Inter,sans-serif" font-size="11">${n}</text>`;
      }).join("")}`;
  }

  function hero(){
    return `<svg viewBox="0 0 640 520" role="img" aria-label="Zé Gotinha ao lado de um monitor com painel dos sistemas de informação do SUS">${defs("H")}
      <circle cx="330" cy="270" r="250" fill="url(#haloH)"/>
      <path d="M40 40h560L320 500z" fill="none" stroke="${T}" stroke-width="18" opacity=".9"/>
      ${monitor(90, 150, 330, 210)}
      ${hex(110, 95, 40, cross)}${hex(560, 140, 34, heart)}${hex(70, 420, 32, doc)}${hex(585, 300, 30, db)}${hex(205, 470, 26, pulse)}
      ${ze(420, 170, 320, "H")}
    </svg>`;
  }

  function tablet(){
    const cards = [["DO", "SIM"], ["DN", "SINASC"], ["AIH", "SIH"], ["Ficha", "SINAN"]];
    return `<svg viewBox="0 0 520 300" role="img" aria-label="Zé Gotinha com um tablet mostrando os documentos de cada sistema">${defs("S")}
      <circle cx="270" cy="150" r="150" fill="url(#haloS)"/>
      <rect x="40" y="40" width="300" height="220" rx="22" fill="#0a0a0a" stroke="${G}" stroke-width="3"/>
      <rect x="56" y="56" width="268" height="188" rx="10" fill="url(#scrS)"/>
      ${cards.map(([a, b], i) => { const cx = 70 + (i % 2) * 128, cy = 70 + Math.floor(i / 2) * 84;
        return `<rect x="${cx}" y="${cy}" width="112" height="70" rx="10" fill="rgba(64,160,160,.16)" stroke="${T}" stroke-width="2"/>
          ${label(cx + 14, cy + 32, a, 20, "#fff", 800)}${label(cx + 14, cy + 54, b, 13, T2, 600)}`; }).join("")}
      ${hex(470, 60, 30, cross)}
      ${ze(345, 70, 220, "S")}
    </svg>`;
  }

  function quiz(){
    return `<svg viewBox="0 0 520 300" role="img" aria-label="Zé Gotinha ao lado de um cartão de questão com alternativas">${defs("Q")}
      <circle cx="260" cy="150" r="150" fill="url(#haloQ)"/>
      <rect x="40" y="40" width="290" height="220" rx="18" fill="${D}" stroke="${T}" stroke-width="2"/>
      ${label(64, 84, "Questão", 18, "#fff", 800)}
      <rect x="64" y="96" width="220" height="8" rx="4" fill="${G}"/><rect x="64" y="112" width="160" height="8" rx="4" fill="${G}"/>
      ${["A", "B", "C", "D"].map((l, i) => `<circle cx="78" cy="${148 + i * 28}" r="11" fill="${i === 2 ? T : G}"/>
        <text x="78" y="${153 + i * 28}" text-anchor="middle" font-family="Inter" font-weight="700" font-size="12" fill="${i === 2 ? "#071414" : "#ddd"}">${l}</text>
        <rect x="98" y="${143 + i * 28}" width="${[150, 120, 170, 100][i]}" height="9" rx="4" fill="${i === 2 ? T2 : "#2c3232"}"/>`).join("")}
      <text x="300" y="70" font-family="Montserrat" font-weight="800" font-size="64" fill="${T2}" opacity=".8">?</text>
      ${ze(350, 70, 220, "Q")}
    </svg>`;
  }

  function prova(){
    return `<svg viewBox="0 0 520 300" role="img" aria-label="Zé Gotinha ao lado de uma prova corrigida e um cronômetro">${defs("P")}
      <circle cx="260" cy="150" r="150" fill="url(#haloP)"/>
      <rect x="60" y="30" width="230" height="250" rx="12" fill="#e9f3f3" transform="rotate(-4 175 155)"/>
      <g transform="rotate(-4 175 155)">
        ${label(84, 70, "Simulado · 20 questões", 15, "#0f2b2b", 800)}
        ${[0, 1, 2, 3, 4].map(i => `<path d="M86 ${102 + i * 34}l8 8l14-16" fill="none" stroke="${i === 3 ? "#c95555" : T}" stroke-width="4" stroke-linecap="round"/>
          <rect x="118" y="${100 + i * 34}" width="${[140, 110, 150, 120, 130][i]}" height="9" rx="4" fill="#b9cfcf"/>`).join("")}
      </g>
      <circle cx="330" cy="70" r="36" fill="${D}" stroke="${T}" stroke-width="5"/><path d="M330 46v26l16 10" stroke="${T2}" stroke-width="5" fill="none" stroke-linecap="round"/>
      ${ze(360, 70, 220, "P")}
    </svg>`;
  }

  return { hero, tablet, quiz, prova };
})();
