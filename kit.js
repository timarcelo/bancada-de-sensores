// Peças do Kit de Robótica: LM35, DHT11, chuva, higrômetro, RTC, LCD paralelo, bomba, fonte, relé, ponte H L298N.
'use strict';
const tk = (x, y, a, z = 8, k = 'middle', c = '#fff') => `<text x="${x}" y="${y}" font-size="${z}" fill="${c}" text-anchor="${k}">${a}</text>`;
const pinoK = (x, y, w = 8) => `<rect x="${x - w / 2}" y="${y - w / 2}" width="${w}" height="${w}" rx="1" fill="#1a1c20"/><circle cx="${x}" cy="${y}" r="2.200" fill="#f1e2b8"/>`;
const borne = (x, y, n, passo = 20) => `<rect x="${x - 10}" y="${y}" width="${(n - 1) * passo + 20}" height="26" rx="2" fill="#2b63d9"/><rect x="${x - 10}" y="${y + 18}" width="${(n - 1) * passo + 20}" height="8" rx="2" fill="#1b459f"/>${Array.from({ length: n }, (_, i) => `<circle cx="${x + i * passo}" cy="${y + 9}" r="6" fill="#d3d8de"/><path d="M${x + i * passo - 4} ${y + 9}h8" stroke="#5b6270" stroke-width="2"/>`).join('')}`;

// aparência própria de alguns sensores (os criados pelo professor usam a placa padrão)
const VIS = {
  luz: (c, L, v) => `<path d="M32 44L20 62V80M48 44L60 62V80" fill="none" stroke="#8b8e94" stroke-width="2.4" stroke-linecap="round"/><circle cx="40" cy="28" r="25" fill="#b98a5a"/><circle cx="40" cy="27" r="22" fill="#e9c9a0"/><path d="M26 15h28v5H28v5h26v5H28v5h26v5H30" fill="none" stroke="#b3261e" stroke-width="2.600"/><circle cx="24" cy="28" r="2.500" fill="#d5d9de"/><circle cx="56" cy="28" r="2.500" fill="#d5d9de"/><text x="40" y="63" font-size="9" font-weight="600" text-anchor="middle" fill="var(--ink)">${L ? v : 'LDR'}</text>`,
  lm35: (c, L, v) => `${[20, 40, 60].map((x, i) => `<path d="M${30 + i * 10} 44L${x} 58V80" fill="none" stroke="#8b8e94" stroke-width="2.600"/>`).join('')}<path d="M14 48V22A26 20 0 0166 22V48Z" fill="#17181b"/><path d="M14 24h52v24H14z" fill="#26292e"/>${tk(40, 34, 'LM35', 10)}${tk(40, 45, L ? v : 'DZ', 9)}${['V+', 'OUT', 'GND'].map((t, i) => tk(20 + i * 20 + 2, 74, t, 6, 'start', 'var(--ink)')).join('')}`,
  solo: (c, L, v) => `${[10, 30, 50, 70].map(x => `<path d="M${x} 66V80" stroke="#8b8e94" stroke-width="2.400"/>`).join('')}<path d="M-34 -2h28v14l-2 40-4 12-4-12V14h-8v38l-4 12-4-12-2-40z" fill="#23262b"/><path d="M-31 14v34M-9 14v34" stroke="#d9b45b" stroke-width="3" stroke-dasharray="3 3"/><path d="M-6 4C2 -6 2 10 10 6" fill="none" stroke="#d8322a" stroke-width="2"/><path d="M-6 8C2 0 2 16 10 12" fill="none" stroke="#17181a" stroke-width="2"/>${moduloD(c, L, '#1c4f9c', v, 'SOLO')}`,
  chuva: (c, L, v) => `${[10, 30, 50, 70].map(x => `<path d="M${x} 66V80" stroke="#8b8e94" stroke-width="2.400"/>`).join('')}<rect x="-72" y="-8" width="66" height="74" rx="2" fill="#1d1f23"/><path d="${Array.from({ length: 11 }, (_, i) => `M${i % 2 ? -66 : -60} ${1 + i * 6}h50`).join('')}M-66 -2v64M-10 -2v64" stroke="#cfd3d8" stroke-width="2.600"/>${c.p.x > 8 ? [[-54, 12], [-28, 24], [-46, 38], [-20, 48], [-58, 54], [-34, 8]].slice(0, Math.ceil(c.p.x / 17)).map(([x, y]) => `<path d="M${x} ${y - 6}c4 5 5 7 5 9a5 5 0 01-10 0c0-2 1-4 5-9z" fill="#5aa9ff" stroke="#fff" stroke-width=".8"/>`).join('') : ''}<path d="M-6 10C2 2 2 14 10 8" fill="none" stroke="#1f9d5a" stroke-width="2.400"/>${moduloD(c, L, '#1c4f9c', v, 'CHUVA')}`
};
function moduloD(c, L, cor, v, nome) { const d = defs(c.p.def), on = L && digi(d, c.ef ?? c.p.x) === 0; return `<rect x="0" y="0" width="80" height="70" rx="3" fill="${cor}"/><path d="M0 62h80v5a3 3 0 01-3 3H3a3 3 0 01-3-3z" fill="#0004"/><rect x="26" y="8" width="26" height="22" rx="1" fill="#2f7bff"/><circle cx="39" cy="19" r="7" fill="#e6e8eb"/><path d="M39 13v12M33 19h12" stroke="#5b6270" stroke-width="2"/><rect x="60" y="10" width="8" height="5" rx="1" fill="${L ? '#ff4b3e' : '#7a2b26'}"/><rect x="60" y="22" width="8" height="5" rx="1" fill="${on ? '#4be36a' : '#2f5a3a'}"/>${tk(40, 46, L ? v : nome, 10)}${['VCC', 'GND', 'D0', 'A0'].map((t, i) => tk(10 + i * 20, 60, t, 7)).join('')}`; }

Object.assign(T, {
  dht: {
    n: 'DHT11', w: 60, h: 90, p: { t: 25, u: 60 }, f: [['t', 'Temperatura (°C)', 'range', 0, 50], ['u', 'Umidade do ar (%)', 'range', 20, 80]], box: [-9, -20, 78, 96],
    pins: () => ['VCC', 'DADOS', 'sem uso', 'GND'].map((n, i) => ({ n, x: i * 20, y: 90 })),
    draw(c, L) { // como na foto: grade com 3 colunas de furos, recortes nas laterais e pernas retas
      const f = (x, y, w = 10) => `<rect x="${x}" y="${y}" width="${w}" height="9" rx="1" fill="#0a4a63"/><rect x="${x}" y="${y}" width="${w}" height="2.500" rx="1" fill="#06303f"/>`, ys = [-11, 2, 15, 28, 41];
      return `<path d="M0 72V90M20 72V90M40 72V90M60 72V90" stroke="#a9aeb6" stroke-width="3.200"/><path d="M-1 72V90M19 72V90M39 72V90M59 72V90" stroke="#e6e9ed" stroke-width="1"/><rect x="-9" y="-20" width="78" height="96" rx="4" fill="#0f7fb0"/><rect x="-9" y="-20" width="78" height="90" rx="4" fill="#17a3dc"/><path d="M-5 -18.500H65" stroke="#6fd0f5" stroke-width="2" stroke-linecap="round"/>${ys.map(y => [8, 25, 42].map(x => f(x, y)).join('')).join('')}${[2, 15, 41].map(y => f(-9, y, 6) + f(63, y, 6)).join('')}<path d="M13 -5l3 3M31 21l4 3M47 34l3 2M29 47l4 1M14 34l4 2" stroke="#8fa08a" stroke-width="1.600"/>${tk(30, 64, L ? `${Math.round(c.p.t)} °C  ${Math.round(c.p.u)} %` : 'DHT11', L ? 9.5 : 10)}`;
    },
    st: (s, c, n) => { s.R(n[0], n[3], 5000); s.R(n[1], n[0], 1e4); }
  },
  rtc: {
    n: 'Relógio RTC DS3231', w: 130, h: 90, p: {}, box: [10, 0, 120, 90], pins: () => ['32K', 'SQW', 'SCL', 'SDA', 'VCC', 'GND'].map((n, i) => ({ n, x: 0, y: 20 + i * 10 })),
    draw: (c, L) => `<path d="${[0, 1, 2, 3, 4, 5].map(i => `M0 ${20 + i * 10}h14`).join('')}" stroke="#8b8e94" stroke-width="2.400"/><rect x="10" y="0" width="120" height="90" rx="4" fill="#1c5fae"/><path d="M10 84h120v2a4 4 0 01-4 4H14a4 4 0 01-4-4z" fill="#0f3c74"/><circle cx="88" cy="43" r="36" fill="#17181b"/><circle cx="88" cy="42" r="28" fill="#c9ced4"/><path d="M62 34a28 28 0 0152 0z" fill="#e6e9ed"/><path d="M80 10h16v10H80zM84 74h8v8h-8z" fill="#d9b45b"/><text x="88" y="46" font-size="9" text-anchor="middle" fill="#4a4f58">CR2032</text>${['32K', 'SQW', 'SCL', 'SDA', 'VCC', 'GND'].map((t, i) => tk(18, 22.500 + i * 10, t, 7, 'start')).join('')}${tk(36, 12, L?.hora || 'DS3231', 8)}`,
    st: (s, c, n) => s.R(n[4], n[5], 5000)
  },
  lcdp: {
    n: 'LCD 16×2 (16 pinos)', w: 200, h: 90, p: {}, box: [0, 0, 200, 84], pins: () => ['VSS', 'VDD', 'V0', 'RS', 'RW', 'E', 'D0', 'D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7', 'A', 'K'].map((n, i) => ({ n, x: 20 + i * 10, y: 90 })),
    draw(c, L) { const m = c.vis, tela = [0, 1].map(r => m?.tx ? esc(m.tx[r].join('')).replace(/ /g, '\u00a0') : m?.bl && !r ? '█'.repeat(16) : ''); return `<path d="${this.pins().map(p => `M${p.x} 80V90`).join('')}" stroke="#8b8e94" stroke-width="2.400"/><rect width="200" height="84" rx="4" fill="#0f6b45"/><path d="M0 80h200a4 4 0 01-4 4H4a4 4 0 01-4-4z" fill="#0a4a30"/>${[[7, 7], [193, 7], [7, 74], [193, 74]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="var(--desk)"/>`).join('')}<rect x="14" y="6" width="172" height="58" rx="3" fill="#17181a"/><rect x="24" y="13" width="152" height="44" fill="${L?.i?.[0] > .003 ? '#8fd14a' : '#3f6b2c'}"/>${tela.map((t, r) => `<text x="28" y="${32 + r * 19}" font-size="15" textLength="${t ? 144 : 0}" lengthAdjust="spacing" fill="#12260c" style="font-family:'JetBrains Mono',monospace;white-space:pre">${t}</text>`).join('')}${this.pins().map(p => tk(p.x, 75, p.n, 5.5)).join('')}`; },
    st: (s, c, n) => { s.R(n[1], n[0], 3000); s.R(n[2], n[0], 2e5); for (const i of [3, 4, 5, 10, 11, 12, 13]) s.R(n[i], n[1], 1e6); s.D(c, 0, n[14], n[15], 3, 120); }, cur: (c, v, n) => [c.d?.[0] ? (v[n[14]] - v[n[15]] - 3) / 120 : 0]
  },
  bomba: {
    n: 'Bomba d’água 12 V', w: 100, h: 80, p: {}, box: [0, 0, 100, 62], pins: () => [{ n: '+', x: 60, y: 80 }, { n: '−', x: 80, y: 80 }],
    draw(c, L) { const v = Math.abs(L?.i?.[0] || 0) * 50, on = v > 5, k = Math.round((c.ang || 0) / 12) % 14; return `<path d="M60 56V80" stroke="#d8322a" stroke-width="3"/><path d="M80 56V80" stroke="#17181a" stroke-width="3"/><path d="M18 12V-14M30 12V-8" stroke="#e9e4cf" stroke-width="8"/>${on ? `<path d="M18 -14C18 -34 -6 -36 -14 -18V40" fill="none" stroke="#4b9dff" stroke-width="6" stroke-dasharray="9 5" stroke-dashoffset="${-k}" stroke-linecap="round"/>` : ''}<rect x="0" y="8" width="42" height="48" rx="6" fill="#efead8"/><rect x="0" y="46" width="42" height="10" rx="5" fill="#cfc8ac"/><circle cx="21" cy="30" r="13" fill="none" stroke="#cfc8ac" stroke-width="3"/><rect x="42" y="12" width="50" height="42" rx="5" fill="#b9bfc7"/><rect x="42" y="42" width="50" height="12" rx="5" fill="#8b929c"/><rect x="50" y="8" width="9" height="50" rx="3" fill="#23262b"/><rect x="78" y="8" width="9" height="50" rx="3" fill="#23262b"/><path d="M92 24h8v18h-8z" fill="#4a4f58"/>${tk(69, 36, L ? fmt(v) + ' V' : '12 V', 9, 'middle', '#17181a')}`; },
    st: (s, c, n) => s.R(n[0], n[1], 50), cur: (c, v, n) => [(v[n[0]] - v[n[1]]) / 50], chk: (c, i) => Math.abs(i[0]) * 50 > 15 ? 'A bomba é de 12 V e está recebendo tensão demais.' : null
  },
  fonte: {
    n: 'Fonte com adaptador P4', w: 110, h: 90, p: { v: '12' }, f: [['v', 'Tensão', 'sel', ['7', '12'], ['7 V, 1 A', '12 V, 1 A']]], box: [0, 0, 110, 80], pins: () => [{ n: '+', x: 80, y: 90 }, { n: '−', x: 100, y: 90 }],
    draw: c => `<path d="M8 -12v14M28 -12v14" stroke="#8b8e94" stroke-width="5" stroke-linecap="round"/><path d="M36 60C36 84 52 74 60 62S70 40 74 40" fill="none" stroke="#17181b" stroke-width="4"/><rect x="0" y="0" width="54" height="62" rx="5" fill="#1d1f23"/><rect x="0" y="52" width="54" height="10" rx="5" fill="#0c0d10"/><rect x="7" y="12" width="40" height="28" rx="2" fill="#33373e"/>${tk(27, 25, c.p.v + ' V', 12)}${tk(27, 36, '1 A', 8)}<path d="M80 74V90" stroke="#d8322a" stroke-width="3"/><path d="M100 74V90" stroke="#17181a" stroke-width="3"/><path d="M74 28h32v26H74z" fill="#17181b"/><path d="M74 34h32M74 41h32M74 48h32" stroke="#3a3f48" stroke-width="2"/><rect x="69" y="54" width="42" height="24" rx="2" fill="#2f8f3f"/><circle cx="80" cy="64" r="6" fill="#d3d8de"/><circle cx="100" cy="64" r="6" fill="#d3d8de"/><path d="M76 64h8M96 64h8" stroke="#5b6270" stroke-width="2"/>${tk(80, 77, '+', 9)}${tk(100, 77, '−', 9)}`,
    st: (s, c, n) => s.V(n[0], n[1], +c.p.v, .8), cur: (c, v, n) => [(+c.p.v - v[n[0]] + v[n[1]]) / .8], chk: (c, i) => i[0] > 1.2 ? 'A fonte aguenta no máximo 1 A. Procure um curto-circuito ou excesso de carga.' : null
  },
  l298: {
    n: 'Ponte H L298N grande', w: 180, h: 150, p: { ja: true, jb: true }, f: [['ja', 'Jumper em ENA (motor A sempre ativo)', 'chk'], ['jb', 'Jumper em ENB (motor B sempre ativo)', 'chk']], box: [10, 0, 160, 142],
    pins: () => [['12V', 20, 150], ['GND', 40, 150], ['5V', 60, 150], ['ENA', 100, 150], ['IN1', 110, 150], ['IN2', 120, 150], ['IN3', 130, 150], ['IN4', 140, 150], ['ENB', 150, 150], ['OUT1', 0, 60], ['OUT2', 0, 80], ['OUT3', 180, 60], ['OUT4', 180, 80]].map(([n, x, y]) => ({ n, x, y, l: { '5V': '5V (saída do regulador)', '12V': '+ dos motores (até 35 V)' }[n] })),
    draw(c) {
      const lat = (x, d) => `<rect x="${x}" y="46" width="28" height="48" rx="2" fill="#2b63d9"/><rect x="${d ? x + 20 : x}" y="46" width="8" height="48" rx="2" fill="#1b459f"/>${[60, 80].map(y => `<circle cx="${x + (d ? 10 : 18)}" cy="${y}" r="6.500" fill="#d3d8de"/><path d="M${x + (d ? 6 : 14)} ${y}h8" stroke="#5b6270" stroke-width="2"/><path d="M${d ? 172 : 0} ${y}h8" stroke="#8b8e94" stroke-width="3"/>`).join('')}`;
      return `<path d="${[20, 40, 60, 100, 110, 120, 130, 140, 150].map(x => `M${x} 136V150`).join('')}" stroke="#8b8e94" stroke-width="2.600"/><rect x="4" y="0" width="172" height="142" rx="4" fill="#a5281f"/><path d="M4 134h172v4a4 4 0 01-4 4H8a4 4 0 01-4-4z" fill="#6f140e"/><rect x="52" y="4" width="76" height="34" rx="2" fill="#17181b"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${55 + i * 9}" y="4" width="4" height="34" fill="#34383f"/>`).join('')}<path d="M62 40h56v26H62z" fill="#202329"/><path d="${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `M${66 + i * 7} 66v8`).join('')}" stroke="#d3d8de" stroke-width="2.600"/><circle cx="90" cy="48" r="4" fill="#6b717b"/>${tk(90, 62, 'L298N', 9)}${lat(8, 0)}${lat(144, 1)}<circle cx="52" cy="92" r="12" fill="#d3d8de"/><path d="M41 88a12 12 0 0122 0z" fill="#23262b"/><circle cx="84" cy="96" r="9" fill="#d3d8de"/><path d="M76 93a9 9 0 0116 0z" fill="#23262b"/>${borne(20, 110, 3)}<rect x="94" y="126" width="62" height="12" rx="1" fill="#1a1c20"/>${[100, 110, 120, 130, 140, 150].map((x, i) => `<circle cx="${x}" cy="132" r="2.400" fill="#f1e2b8"/><text transform="translate(${x + 2.5} 123) rotate(-90)" font-size="7" fill="#fff">${['ENA', 'IN1', 'IN2', 'IN3', 'IN4', 'ENB'][i]}</text>`).join('')}${c.p.ja ? '<rect x="95.500" y="124" width="9" height="16" rx="1.500" fill="#111"/>' : ''}${c.p.jb ? '<rect x="145.500" y="124" width="9" height="16" rx="1.500" fill="#111"/>' : ''}${tk(20, 108, '12V', 7)}${tk(40, 108, 'GND', 7)}${tk(60, 108, '5V', 7)}${tk(22, 42, 'MOTOR A', 6.500)}${tk(158, 42, 'MOTOR B', 6.500)}`;
    },
    st(s, c, n) {
      s.R(n[0], n[1], 1500); for (const i of [3, 4, 5, 6, 7, 8]) s.R(n[i], n[1], 2e4); if (c.v5) s.V(n[2], n[1], 5, .5); const h = c.hb; if (!h) return;
      for (let k = 0; k < 4; k++) if (h[k < 2 ? 4 : 5]) { const o = n[9 + k]; if (h[k]) s.D(c, k, n[0], o, 1, .8); else s.D(c, 4 + k, o, n[1], 1, .8); }
    },
    upd(c, v, n) { const g = v[n[1]], vs = v[n[0]] - g, ok = vs > 4.5, a = i => v[n[i]] - g > 2, h = [4, 5, 6, 7].map(a).concat([ok && (!!c.p.ja || a(3)), ok && (!!c.p.jb || a(8))]), r = vs > 6.8; if (h.join() !== (c.hb || []).join() || r !== !!c.v5) { c.hb = h; c.v5 = r; return true; } }
  }
});
// teclado de membrana 4×4: cada tecla liga uma linha (L) a uma coluna (C)
const TECLAS = ['123A', '456B', '789C', '*0#D'];
T.tecl = {
  n: 'Teclado 4×4', w: 160, h: 200, p: {}, box: [0, 0, 160, 176], pins: () => ['L1', 'L2', 'L3', 'L4', 'C1', 'C2', 'C3', 'C4'].map((n, i) => ({ n, l: `${n[0] === 'L' ? 'Linha' : 'Coluna'} ${n[1]}`, x: 50 + i * 10, y: 200 })),
  hot: TECLAS.flatMap((l, r) => [...l].map((_, c) => ({ k: `${r}${c}`, x: 27 + c * 35, y: 30 + r * 37, r: 17 }))),
  draw: c => `<path d="M45 170h80v22H45z" fill="#c9ced4"/><path d="${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `M${50 + i * 10} 170V188`).join('')}" stroke="#8b929c" stroke-width="2"/><rect x="43" y="186" width="84" height="9" rx="1" fill="#17181b"/><path d="${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `M${50 + i * 10} 195V200`).join('')}" stroke="#8b8e94" stroke-width="2.400"/><rect width="160" height="176" rx="8" fill="#1d2127"/><rect x="4" y="4" width="152" height="154" rx="5" fill="none" stroke="#5b6270"/>${TECLAS.flatMap((l, r) => [...l].map((t, k) => { const x = 12 + k * 35, y = 15 + r * 37, on = c.tc === `${r}${k}`; return `<rect x="${x}" y="${y}" width="30" height="30" rx="4" fill="${on ? '#fff' : k === 3 || t === '*' || t === '#' ? '#c9311c' : '#2b63d9'}"/><text x="${x + 15}" y="${y + 21}" font-size="17" font-weight="600" text-anchor="middle" fill="${on ? '#17181b' : '#fff'}">${t}</text>`; })).join('')}${['L1', '2', '3', '4', 'C1', '2', '3', '4'].map((t, i) => tk(50 + i * 10, 169, t, 7)).join('')}`,
  st(s, c, n) { if (c.tc) s.R(n[+c.tc[0]], n[4 + +c.tc[1]], 100); }
};
// relé do kit: vermelho, com NA, COM e NF
Object.assign(T.rele, {
  n: 'Módulo relé 5 V', w: 110, h: 80, box: [8, 0, 94, 80], pins: () => [{ n: 'VCC', x: 0, y: 20 }, { n: 'IN', x: 0, y: 60 }, { n: 'GND', x: 0, y: 40 }, { n: 'COM', x: 110, y: 40 }, { n: 'NA (abre)', x: 110, y: 20 }, { n: 'NF (fecha)', x: 110, y: 60 }],
  draw: c => `<path d="M0 20h12M0 40h12M0 60h12M100 20h10M100 40h10M100 60h10" stroke="#8b8e94" stroke-width="3"/><rect x="6" y="0" width="98" height="80" rx="4" fill="#c9311c"/><path d="M6 73h98v3a4 4 0 01-4 4H10a4 4 0 01-4-4z" fill="#8a1a0c"/><rect x="34" y="12" width="42" height="54" rx="2" fill="#2b63d9"/><rect x="34" y="58" width="42" height="8" rx="2" fill="#1b459f"/>${tk(52, 32, 'RELÉ', 9)}${tk(52, 46, c.rl ? 'ligado' : '5 V', 8)}<rect x="80" y="8" width="24" height="64" rx="2" fill="#2b63d9"/>${[20, 40, 60].map(y => `<circle cx="93" cy="${y}" r="6" fill="#d3d8de"/><path d="M89 ${y}h8" stroke="#5b6270" stroke-width="2"/>`).join('')}${[['VCC', 20], ['GND', 40], ['IN', 60]].map(([t, y]) => tk(12, y + 3, t, 7, 'start')).join('')}${[['NA', 20], ['COM', 40], ['NF', 60]].map(([t, y]) => tk(93, y + 10.5, t, 6)).join('')}<circle cx="24" cy="70" r="3" fill="${c.rl ? '#4be36a' : '#4a120a'}"/>`,
  st(s, c, n) { s.R(n[0], n[2], c.rl ? 70 : 5000); s.R(n[1], n[2], 1e4); s.R(n[3], c.rl ? n[4] : n[5], .05); }
});
Object.assign(T.buz, { n: 'Buzzer', p: { tp: 'passivo' }, f: [['tp', 'Tipo', 'sel', ['passivo', 'ativo'], ['Passivo (precisa de tone)', 'Ativo (apita só com tensão)']]] });
T.roda.chk = (c, i) => Math.abs(i[0]) * 40 > 8 ? 'O motor é de 3 a 6 V e está recebendo tensão demais.' : null;

// ---- bibliotecas DHT, RTClib e LiquidCrystal ----
Object.assign(Sim.prototype, {
  newDHT(p) {
    const R = this, pin = this.P_(p), le = k => { if (R.now - (R['dt' + pin] ?? -1e9) > 1e6 || !R['dv' + pin]) { R.sinc(); const c = R.P.comps.find(c => c.t === 'dht' && c.n[1] === R.pn[pin] && R.v[c.n[0]] - R.v[c.n[3]] > 2.9); R['dt' + pin] = R.now; R.now += 25000; R['dv' + pin] = c ? { t: Math.round(c.p.t), u: Math.round(c.p.u) } : { t: NaN, u: NaN }; if (!c) R.avisa('dht', `O DHT11 não respondeu no pino ${R.np(pin)}. Confira DADOS, VCC e GND.`); } return R['dv' + pin][k]; };
    return { begin() { }, readTemperature: () => le('t'), readHumidity: () => le('u') };
  },
  rtcOk() { this.sinc(); const c = this.P.comps.find(c => c.t === 'rtc' && c.n[3] === this.pn[this.mb ? 20 : 18] && c.n[2] === this.pn[19] && this.v[c.n[4]] - this.v[c.n[5]] > 2.9); if (!c) this.avisa('rtc', 'O relógio RTC não respondeu. Ligue SDA em ' + (this.mb ? 'P20 e SCL em P19, no conector I2C da Robotbit' : 'A4 e SCL em A5') + ', além de VCC e GND.'); return c; },
  agora() { return new Date((this.rt0 ??= Date.now()) + this.now / 1000 + (this.rtd || 0)); },
  data(...a) { const d = a.length === 1 && a[0] instanceof Date ? a[0] : a.length >= 3 ? new Date(a[0], a[1] - 1, a[2], a[3] || 0, a[4] || 0, a[5] || 0) : a.length === 2 ? new Date() : null, z = f => () => d ? f() : 0; return { d, year: z(() => d.getFullYear()), month: z(() => d.getMonth() + 1), day: z(() => d.getDate()), hour: z(() => d.getHours()), minute: z(() => d.getMinutes()), second: z(() => d.getSeconds()), dayOfTheWeek: z(() => d.getDay()) }; },
  newKeypad(mapa, lin, col) { // biblioteca Keypad: a tecla só é entregue uma vez por aperto
    lin.concat(col).forEach(p => this.P_(p)); let ult = null; return { getKey: () => {
      this.now += 300; const c = this.P.comps.find(c => c.t === 'tecl'); if (!c) { this.avisa('tc', 'Coloque um teclado 4×4 na bancada.'); return 0; }
      const L = lin.map(p => c.n.indexOf(this.pn[p])), C = col.map(p => c.n.indexOf(this.pn[p])); if (L.some(i => i < 0 || i > 3) || C.some(i => i < 4)) this.avisa('tf', 'Os fios do teclado não combinam com o programa. Linhas L1 a L4 e colunas C1 a C4 precisam estar nos pinos escritos no código.');
      if (c.tc === ult) return 0; ult = c.tc; if (!c.tc) return 0; const i = L.indexOf(+c.tc[0]), j = C.indexOf(4 + +c.tc[1]); return mapa[i]?.[j] || 0;
    } };
  },
  newRTC() { return { begin: () => +!!this.rtcOk(), lostPower: () => 0, now: () => { this.now += 800; return this.rtcOk() ? this.data(this.agora()) : this.data(); }, adjust: x => { if (x.d) { this.rtd = 0; this.rtd = x.d - this.agora(); } } }; },
  newLCD4(...a) { const o = this.newLCD(); this.lcds.pop(); o.pinos = a.length > 6 ? [a[0], a[a.length - 5], ...a.slice(-4)] : a; if (a.length < 6) throw new ErroC('LiquidCrystal precisa de 6 pinos: RS, E, D4, D5, D6 e D7.', 0); o.pinos.forEach(p => { this.pin[this.P_(p)].m = 1; }); (this.lcd4 ??= []).push(o); return o; },
  verLCD4(c) {
    const n = c.n, g = this.v[n[0]], liga = this.v[n[1]] - g > 4, cont = liga && this.v[n[2]] - g < 1.3, o = (this.lcd4 || []).find(o => o.pinos.every((p, i) => this.pn[p] === n[[3, 5, 10, 11, 12, 13][i]])), rw = this.v[n[4]] - g < .8;
    c.vis = !cont ? null : o?.ok && rw ? { tx: o.tx } : { bl: true };
    if (this.now > 6e5 && this.lcd4) { if (!liga) this.avisa('l4a', 'O LCD está sem energia: ligue VSS em GND e VDD em 5V.'); else if (!cont) this.avisa('l4b', 'O LCD está sem contraste: ligue V0 ao cursor de um potenciômetro e gire até aparecer (perto de 0,5 V), ou ligue V0 em GND.'); else if (!rw) this.avisa('l4c', 'Ligue o pino RW do LCD em GND.'); else if (!o) this.avisa('l4d', 'Os fios de RS, E e D4 a D7 não combinam com os pinos escritos em LiquidCrystal.'); }
  }
});
// ---- relógio no MakeCode (extensão AlexandreFrolov/DS3231) ----
{ const le = (R, k) => (R.now += 800, R.rtcOk() ? R.data(R.agora())[k]() : 0), z = n => String(n).padStart(2, '0');
  for (const [a, k] of [['hours', 'hour'], ['minutes', 'minute'], ['seconds', 'second'], ['day', 'day'], ['month', 'month'], ['year', 'year'], ['weekday', 'dayOfTheWeek']]) M['DS3231.' + a] = [0, 0, R => le(R, k)];
  M['DS3231.timeString'] = [0, 0, R => ['hour', 'minute', 'second'].map(k => z(le(R, k))).join(':')]; M['DS3231.dateString'] = [0, 0, R => ['day', 'month', 'year'].map(k => z(le(R, k))).join('/')];
  const acerta = (R, f) => { if (!R.rtcOk()) return; const d = R.agora(); f(d); R.rtd = (R.rtd || 0) + (d - R.agora()); };
  M['DS3231.setTime'] = [3, 3, (R, h, m, s) => acerta(R, d => d.setHours(n_(h), n_(m), n_(s), 0))]; M['DS3231.setDate'] = [4, 4, (R, w, d, m, a) => acerta(R, x => x.setFullYear(n_(a) < 100 ? 2000 + a : a, n_(m) - 1, n_(d)))]; MESP.add('DS3231'); }
// ---- DHT11 no MakeCode ----
Object.assign(EN, { 'DHTtype.DHT11': 11, 'DHTtype.DHT22': 22, 'dataType.humidity': 0, 'dataType.temperature': 1 });
M['dht11_dht22.queryData'] = [5, 5, (R, t, p) => { R.dhtm = (R['dhto' + p] ??= R.newDHT(p)); }]; M['dht11_dht22.readData'] = [1, 1, (R, k) => { if (!R.dhtm) throw new ErroC('Use dht11_dht22.queryData antes de readData.', 0); return k ? R.dhtm.readTemperature() : R.dhtm.readHumidity(); }];
['dht11_dht22', 'DHTtype', 'dataType'].forEach(k => MESP.add(k));
// ---- teclado no MakeCode (extensão MarceloSestrem/keypad, namespace keypad4x4) ----
{ const PAD = () => [['D', 'C', 'B', 'A'], ['#', '9', '6', '3'], ['0', '8', '5', '2'], ['*', '7', '4', '1']];
  const kp = R => { if (!R.kp) throw new ErroC('Use keypad4x4.init(...) antes de ler o teclado.', 0); return R.kp; };
  function* varre(R) { // como na extensão: espera 150 ms e só devolve a tecla quando ela é solta
    const k = kp(R); for (let i = 0; i < 4; i++) { M['pins.digitalWritePin'][2](R, k.l[i], 0); yield* R.delayUs(20); for (let j = 0; j < 4; j++) if (M['pins.digitalReadPin'][2](R, k.c[j]) === 0) { yield* R.pausa(150); while (M['pins.digitalReadPin'][2](R, k.c[j]) === 0) yield* R.pausa(10); M['pins.digitalWritePin'][2](R, k.l[i], 1); return k.k[i]?.[j] ?? ''; } M['pins.digitalWritePin'][2](R, k.l[i], 1); } return ''; }
  const quando = (R, f) => R.fibra(function* () { for (;;) { const t = yield* varre(R); if (t) yield* f(t); yield* R.pausa(50); } });
  const S_ = 'keypad4x4.';
  M[S_ + 'init'] = [8, 8, (R, ...p) => { R.kp = { l: p.slice(0, 4), c: p.slice(4), k: R.kp?.k || PAD(), u: '', t: '' }; R.kp.l.forEach(q => { R.pinMode(q, 1); R.dw(q, 1); }); R.kp.c.forEach(q => R.pinMode(q, 2)); }];
  M[S_ + 'readKey'] = [0, 0, function* (R) { return yield* varre(R); }]; M[S_ + 'keyPressed'] = [0, 0, function* (R) { const t = yield* varre(R); if (t) R.kp.u = t; return t !== ''; }]; M[S_ + 'lastKeyPressed'] = [0, 0, R => kp(R).u];
  M[S_ + 'onKeyPressed'] = [1, 1, (R, f) => { kp(R); quando(R, f); }];
  M[S_ + 'iniciar'] = [1, 1, (R, f) => { const k = kp(R); k.t = ''; k.f = f; quando(R, function* (t) { if (t === '*') k.t = k.t.slice(0, -1); else if (t !== '#') k.t += t; yield* f(k.t); }); }];
  M[S_ + 'limpar'] = [0, 0, function* (R) { const k = kp(R); k.t = ''; if (k.f) yield* k.f(''); }]; M[S_ + 'valor'] = [0, 0, R => kp(R).t];
  M[S_ + 'setLayout'] = [1, 1, (R, k) => { if (!Array.isArray(k) || k.length !== 4 || k.some(l => !Array.isArray(l) || l.length !== 4)) throw new ErroC('O layout precisa ter 4 linhas com 4 teclas.', 0); kp(R).k = k; }]; M[S_ + 'defaultLayout'] = [0, 0, R => { kp(R).k = PAD(); }];
  M[S_ + 'invertPins'] = [0, 0, R => { const k = kp(R); [k.l, k.c] = [k.c, k.l]; R.avisa('kpi', 'Na extensão, invertPins troca linhas e colunas, mas não liga o pull-up nas novas colunas. É mais seguro trocar a ordem dos pinos no init.'); }];
  MESP.add('keypad4x4'); }
// ---- leitor RFID RC522 (extensão MarceloSestrem/rc522-teste, namespace MFRC522_SED) ----
// Na extensão: MOSI P13, MISO P12, SCK P14 e CS (SDA) P15. O ID junta os 4 bytes do cartão e o byte de conferência.
const CARTOES = [['Cartão 1', [0x93, 0x1a, 0x5f, 0x0c]], ['Chaveiro', [0x47, 0xb2, 0x08, 0x6e]], ['Cartão 2', [0xd1, 0x3c, 0x77, 0x25]]];
const idCartao = i => { const u = CARTOES[i][1]; return [...u, u.reduce((a, b) => a ^ b)].reduce((a, b) => a * 256 + b, 0); };
const desCartao = k => k == null ? '' : k === 1 ? `<path d="M90 -14a34 34 0 0134 34c0 26-22 34-34 50-12-16-34-24-34-50A34 34 0 0190 -14z" fill="#2f7bff" stroke="#fff" stroke-width="2" opacity=".94"/><circle cx="90" cy="20" r="21" fill="none" stroke="#1746b8" stroke-width="3"/><circle cx="90" cy="60" r="5" fill="#1f5fae"/><circle cx="90" cy="76" r="17" fill="none" stroke="#c3c8ce" stroke-width="3.500"/>${tk(90, 24, 'Chaveiro', 9)}` : `<rect x="22" y="-12" width="136" height="88" rx="9" fill="#f7f9fc" stroke="#9fb1cc" stroke-width="1.500" opacity=".95"/><path d="M31 68h118" stroke="#d5dde9" stroke-width="1.500"/>${tk(90, 38, CARTOES[k][0], 15, 'middle', '#5b6a85')}`;
T.rfid = {
  n: 'Leitor RFID RC522', w: 180, h: 150, box: [0, 0, 180, 132], p: { d0: '', d1: '', d2: '' }, f: CARTOES.map(([n], i) => ['d' + i, `${n}: ID ${idCartao(i)}. Dados gravados`, 'txt', 48]),
  pins: () => [['SDA', 'SDA (CS)'], ['SCK'], ['MOSI'], ['MISO'], ['IRQ'], ['GND'], ['RST'], ['3.3V', '3,3 V']].map(([n, l], i) => ({ n, l, x: 20 + i * 20, y: 150 })),
  draw(c, L) {
    const cart = desCartao(c.cart);
    return `<path d="${this.pins().map(p => `M${p.x} 128V150`).join('')}" stroke="#8b8e94" stroke-width="2.600"/><rect width="180" height="132" rx="5" fill="#1f5fae"/><path d="M0 126h180v2a4 4 0 01-4 4H4a4 4 0 01-4-4z" fill="#123f78"/>${[0, 1, 2].map(i => `<rect x="${14 + i * 4}" y="${7 + i * 4}" width="${152 - i * 8}" height="${74 - i * 8}" rx="${10 - i * 2}" fill="none" stroke="#8fb8ea" stroke-width="1.800"/>`).join('')}${[7, 13, 19].map(q => `<path d="M${90 - q} ${52 - q * .55}A${q * 1.15} ${q * 1.15} 0 01${90 + q} ${52 - q * .55}" fill="none" stroke="#dbe9ff" stroke-width="2.200" stroke-linecap="round"/>`).join('')}<circle cx="90" cy="53" r="2.600" fill="#dbe9ff"/>${tk(90, 67, 'RFID-RC522', 7.5)}<rect x="76" y="86" width="24" height="22" rx="1.500" fill="#17191e"/><rect x="112" y="90" width="26" height="11" rx="5.500" fill="#d3d8de"/><rect x="50" y="93" width="9" height="6" rx="1" fill="${L ? '#ff4b3e' : '#6d2b26'}"/><circle cx="12" cy="98" r="5" fill="var(--desk)"/><circle cx="168" cy="98" r="5" fill="var(--desk)"/>${this.pins().map(p => `<rect x="${p.x - 6}" y="118" width="12" height="12" rx="1" fill="#17191e"/>` + tk(p.x, 116, p.n, 7)).join('')}${cart}`;
  },
  st: (s, c, n) => s.R(n[7], n[5], 200)
};
{ const acha = R => { // cartão que está sobre um leitor bem ligado
    if (!R.rf) throw new ErroC('Use MFRC522_SED.Init() no início do programa.', 0); R.sinc(); const c = R.P.comps.find(c => c.t === 'rfid'); if (!c) { R.avisa('rf0', 'Coloque o leitor RFID RC522 na bancada.'); return null; }
    const n = c.n, v = R.v[n[7]] - R.v[n[5]]; if (v > 4) { R.avisa('rf5', 'O RC522 é de 3,3 V. Com 5 V ele pode queimar: use a fileira vermelha de 3V3.'); return null; } if (v < 2.8) { R.avisa('rfv', 'O leitor RC522 está sem energia: ligue 3.3V em 3V3 e GND em GND.'); return null; }
    if ([[0, 15], [1, 14], [2, 13], [3, 12]].some(([i, p]) => n[i] !== R.pn[p])) { R.avisa('rfp', 'O leitor não respondeu. Nesta extensão: SDA em P15, SCK em P14, MOSI em P13 e MISO em P12.'); return null; }
    return R.rf.ant && c.cart != null ? c : null; };
  function* espera(R) { for (;;) { R.now += 3000; const c = acha(R); if (c) return c; yield* R.pausa(50); } } // como na extensão: tenta a cada 50 ms até conseguir
  const N = 'MFRC522_SED.';
  M[N + 'Init'] = [0, 0, R => { [13, 14, 15].forEach(p => R.pinMode(p, 1)); R.dw(15, 1); R.rf = { ant: true }; }]; M[N + 'AntennaOff'] = [0, 0, R => { if (R.rf) R.rf.ant = false; }];
  M[N + 'getID'] = [0, 0, function* (R) { return idCartao((yield* espera(R)).cart); }];
  M[N + 'read'] = [0, 0, function* (R) { const c = yield* espera(R), t = c.p['d' + c.cart]; yield* R.pausa(30); return String(t).replace(/[ \0]+$/, ''); }];
  M[N + 'write'] = [1, 1, function* (R, t) { const c = yield* espera(R), k = c.cart; yield* R.pausa(40); c.p['d' + k] = String(t).slice(0, 48); R.gravou = true; }];
  MESP.add('MFRC522_SED'); }
// ---- leitor NFC PN532 vermelho, em I2C (extensão fablabSP/pxt-pn532-nfc, namespace nfc) ----
const uidCartao = i => CARTOES[i][1].map(b => b.toString(16).toUpperCase().padStart(2, '0')).join('');
T.pn532 = {
  n: 'Leitor NFC PN532', w: 180, h: 170, box: [10, 0, 170, 170], p: { s0: false, s1: false, d0: '', d1: '', d2: '' }, f: [['s0', 'Chave 1 (SEL0) em ON', 'chk'], ['s1', 'Chave 2 (SEL1) em ON', 'chk'], ...CARTOES.map(([n], i) => ['d' + i, `${n}: código ${uidCartao(i)}. Texto no bloco 4`, 'txt', 16])],
  pins: () => ['GND', 'VCC', 'SDA', 'SCL'].map((n, i) => ({ n, x: 0, y: 50 + i * 20 })),
  draw(c, L) { // como na foto do módulo: antena na borda, I2C à esquerda, SPI em cima, chaves embaixo à esquerda
    const modo = c.p.s0 ? c.p.s1 ? '—' : 'I2C' : c.p.s1 ? 'SPI' : 'HSU', ch = (x, on, t) => `<rect x="${x}" y="128" width="11" height="22" rx="1.500" fill="#17191e"/><rect x="${x + 1.5}" y="${on ? 129.5 : 139.5}" width="8" height="9" rx="1" fill="#f7f9fc"/>${tk(x + 5.5, 158.500, t, 7.5, 'middle', '#17191e')}`;
    const smd = (x, y, v) => `<rect x="${x}" y="${y}" width="${v ? 4 : 8}" height="${v ? 8 : 4}" fill="#cfc6b0"/>`;
    return `<path d="${this.pins().map(p => `M0 ${p.y}H26`).join('')}" stroke="#8b8e94" stroke-width="2.600"/><rect x="10" y="0" width="170" height="170" rx="9" fill="#d3261f"/><path d="M10 161a9 9 0 009 9h152a9 9 0 009-9v-3H10z" fill="#8f1510"/><rect x="17" y="7" width="156" height="153" rx="13" fill="none" stroke="#fdf3f1" stroke-width="5"/><rect x="22.500" y="12.500" width="145" height="142" rx="9" fill="none" stroke="#ee8c86" stroke-width="1.500"/>
${['SCK', 'MISO', 'MOSI', 'SS', 'VCC', 'GND', 'IRQ', 'RSTO'].map((t, k) => `<circle cx="${70 + k * 11}" cy="25" r="3.200" fill="#e8d9a6"/><circle cx="${70 + k * 11}" cy="25" r="1.500" fill="#5d120f"/><text transform="translate(${72 + k * 11} 32) rotate(90)" font-size="6" fill="#fff">${t}</text>`).join('')}
${this.pins().map(p => `<rect x="24" y="${p.y - 6}" width="12" height="12" rx="1" fill="#17191e"/><circle cx="30" cy="${p.y}" r="2.200" fill="#f1e2b8"/>` + tk(39, p.y + 3, p.n, 8, 'start')).join('')}
<rect x="88" y="66" width="30" height="30" rx="1.500" fill="#17191e"/><circle cx="93" cy="71" r="1.800" fill="#565d69"/><path d="${[0, 1, 2, 3, 4, 5].map(k => `M${91 + k * 4.8} 66v-3M${91 + k * 4.8} 96v3M88 ${69 + k * 4.8}h-3M118 ${69 + k * 4.8}h3`).join('')}" stroke="#d3d8de" stroke-width="2"/><rect x="142" y="68" width="16" height="26" rx="4" fill="#d3d8de"/><rect x="145" y="71" width="5" height="20" rx="2.500" fill="#f1f3f6"/>${smd(74, 62, 1)}${smd(74, 76, 1)}${smd(128, 62, 1)}${smd(128, 78, 1)}${smd(92, 104)}${smd(106, 104)}${smd(122, 104)}${smd(98, 114)}${smd(114, 114)}<rect x="138" y="108" width="9" height="6" rx="1" fill="${L ? '#4be36a' : '#6d1a16'}"/>
<g transform="translate(0 -8)"><rect x="34" y="124" width="34" height="37" rx="2" fill="#e3b422"/>${ch(38, c.p.s0, '1')}${ch(53, c.p.s1, '2')}${tk(33, 136, 'ON', 5.5, 'end')}</g><rect x="74" y="128" width="28" height="22" rx="2" fill="none" stroke="#fff"/>${tk(88, 143, modo, 10)}${tk(136, 138, 'PN532', 12)}${tk(136, 149, 'NFC', 9)}<g transform="translate(29 18)">${desCartao(c.cart)}</g>`;
  },
  st: (s, c, n) => s.R(n[1], n[0], 150)
};
{ const resp = R => { // o módulo responde no I2C?
    R.sinc(); const c = R.P.comps.find(c => c.t === 'pn532'); if (!c) { R.avisa('nf0', 'Coloque o leitor NFC PN532 na bancada.'); return null; }
    const n = c.n, v = R.v[n[1]] - R.v[n[0]]; if (v < 2.8) { R.avisa('nfv', 'O PN532 está sem energia: ligue VCC em 3V e GND em GND.'); return null; }
    if (!c.p.s0 || c.p.s1) { R.avisa('nfs', `O PN532 está no modo ${c.p.s1 ? c.p.s0 ? 'inválido' : 'SPI' : 'HSU (serial), que vem de fábrica'}. Para I2C, deixe a chave 1 em ON e a chave 2 em OFF.`); return null; }
    if (n[2] !== R.pn[R.mb ? 20 : 18] || n[3] !== R.pn[19]) { R.avisa('nfp', `O PN532 não respondeu no I2C: ligue SDA em ${R.mb ? 'P20 e SCL em P19' : 'A4 e SCL em A5'}.`); return null; } return c; };
  Sim.prototype.respPN = function () { return resp(this); };
  const N = 'nfc.', cart = R => { const c = resp(R); return c && c.cart != null ? c : null; }, veda = b => b < 1 || b > 62 || (b + 1) % 4 === 0;
  function* le(R) { const c = cart(R); yield* R.pausa(c ? 40 : 100); return c && c.cart != null ? uidCartao(c.cart) : ''; }
  M[N + 'init'] = [0, 0, function* (R) { resp(R); yield* R.pausa(20); }]; M[N + 'isConnected'] = [0, 0, function* (R) { yield* R.pausa(5); return !!resp(R); }]; M[N + 'firmwareVersion'] = [0, 0, R => resp(R) ? 'PN532 v1.6' : ''];
  M[N + 'cardPresent'] = [0, 0, function* (R) { return (yield* le(R)) !== ''; }]; M[N + 'readUID'] = [0, 0, function* (R) { return yield* le(R); }]; M[N + 'cardType'] = [0, 0, function* (R) { return (yield* le(R)) ? 'MIFARE Classic' : ''; }];
  M[N + 'onCardDetected'] = [1, 1, (R, f) => { if (R.nfev) return; R.nfev = true; R.fibra(function* () { let u = '', fora = 0; for (;;) { const x = yield* le(R); if (x) { fora = 0; if (x !== u) { u = x; yield* f(x); } } else if (++fora >= 2) u = ''; yield* R.pausa(R.nfms || 200); } }); }];
  M[N + 'readBlockText'] = [1, 1, function* (R, b) { yield* R.pausa(40); const c = cart(R); if (!c || veda(b)) return ''; return b === 4 ? c.p['d' + c.cart] : c.bl?.[c.cart + ':' + b] || ''; }];
  M[N + 'writeBlockText'] = [2, 2, function* (R, b, t) { yield* R.pausa(50); const c = cart(R); if (!c) return false; if (veda(b)) { R.avisa('nfb', `O bloco ${b} é protegido. Use 4, 5 ou 6.`); return false; } t = String(t).slice(0, 16); if (b === 4) { c.p['d' + c.cart] = t; R.gravou = true; } else (c.bl ??= {})[c.cart + ':' + b] = t; return true; }];
  M[N + 'setKey'] = [1, 1, () => { }]; M[N + 'setPollInterval'] = [1, 1, (R, t) => { R.nfms = Math.max(50, n_(t)); }]; MESP.add('nfc'); }
// ---- os dois leitores no Arduino (bibliotecas MFRC522 e Adafruit PN532) ----
Object.assign(Sim.prototype, {
  barra: { begin() { } },
  newRC522(ss, rst) {
    const R = this; let ok = false, parado = null; const o = {
      uid: Array(10).fill(0), n: 0, tam: () => o.n, PCD_Init() { ok = true; }, PCD_StopCrypto1() { }, PICC_HaltA() { parado = o.k ?? null; },
      leitor() {
        if (!ok) { R.avisa('ri', 'Use SPI.begin() e rfid.PCD_Init() no setup().'); return; } R.sinc(); const c = R.P.comps.find(c => c.t === 'rfid'); if (!c) { R.avisa('rf0', 'Coloque o leitor RFID RC522 na bancada.'); return; }
        const n = c.n, v = R.v[n[7]] - R.v[n[5]]; if (v > 4) { R.avisa('rf5', 'O RC522 é de 3,3 V. Com 5 V ele pode queimar: use o pino 3V3.'); return; } if (v < 2.8) { R.avisa('rfv', 'O leitor RC522 está sem energia: ligue 3.3V em 3V3 e GND em GND.'); return; }
        if ([[0, ss], [1, 13], [2, 11], [3, 12], [6, rst]].some(([i, p]) => n[i] !== R.pn[p])) { R.avisa('rfp', `O leitor não respondeu. Ligue SDA em ${ss}, SCK em 13, MOSI em 11, MISO em 12 e RST em ${rst}.`); return; } return c;
      },
      *PICC_IsNewCardPresent() { const c = o.leitor(); if (c?.cart == null) parado = null; if (c?.cart != null && c.cart !== parado) { yield* R.delayUs(3000); return 1; } yield* R.delayUs(25000); return 0; }, // depois do HaltA, o cartão só responde de novo se for afastado
      PICC_ReadCardSerial() { const c = o.leitor(); if (c?.cart == null) return 0; o.k = c.cart; o.n = 4; CARTOES[c.cart][1].forEach((b, i) => { o.uid[i] = b; }); return 1; }
    }; return o;
  },
  newPN532() {
    const R = this; let ini = false; return {
      begin() { ini = true; }, SAMConfig: () => +!!R.respPN(), getFirmwareVersion: () => ini && R.respPN() ? 0x32010607 : 0,
      *readPassiveTargetID(tipo, uid, tam, ms = 1000) { if (!ini) R.avisa('nfi', 'Use nfc.begin() no setup().'); const fim = R.now + Math.max(20, ms) * 1000; for (;;) { const c = ini && R.respPN(); if (c && c.cart != null) { const k = c.cart; yield* R.delayUs(30000); CARTOES[k][1].forEach((b, i) => { if (i < uid.length) uid[i] = b; }); tam.set(4); return 1; } if (R.now >= fim) return 0; yield* R.delayUs(20000); } }
    };
  }
});
