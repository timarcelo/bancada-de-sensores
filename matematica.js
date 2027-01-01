// Cenários de matemática (planos cartesiano e polar, relógios), ponteiros e dígitos do Palco.
'use strict';
{
  const T = (x, y, s, t = 11, c = '#33456b', a = 'middle', w = 600) => `<text x="${x}" y="${y}" font-family="Arial,Helvetica,sans-serif" font-size="${t}" font-weight="${w}" fill="${c}" text-anchor="${a}" dominant-baseline="central">${s}</text>`;
  const halo = (x, y, s, t, a) => `<g stroke="#fff" stroke-width="3" stroke-linejoin="round" paint-order="stroke">${T(x, y, s, t, '#33456b', a)}</g>`, L = (a, b, c, d, cor, w, x = '') => `<path d="M${a} ${b}L${c} ${d}" stroke="${cor}" stroke-width="${w}"${x}/>`, menos = n => String(n).replace('-', '−');
  const plano = num => { // um quadradinho = 10 passos; linha mais forte a cada 50
    let g = '<rect width="480" height="360" fill="#fff"/>'; for (let v = -240; v <= 240; v += 10) if (v % 50) g += L(240 + v, 0, 240 + v, 360, '#e3ecfa', 1); for (let v = -180; v <= 180; v += 10) if (v % 50) g += L(0, 180 - v, 480, 180 - v, '#e3ecfa', 1);
    for (let v = -200; v <= 200; v += 50) g += L(240 + v, 0, 240 + v, 360, '#a9c4ec', 1.2); for (let v = -150; v <= 150; v += 50) g += L(0, 180 - v, 480, 180 - v, '#a9c4ec', 1.2);
    g += L(0, 180, 474, 180, '#c8201c', 2.4) + L(240, 360, 240, 6, '#1456c4', 2.4) + '<path d="M480 180l-10-5v10z" fill="#c8201c"/><path d="M240 0l-5 10h10z" fill="#1456c4"/>'; if (!num) return g;
    for (let v = -200; v <= 200; v += 50) if (v) g += L(240 + v, 176, 240 + v, 184, '#c8201c', 2) + halo(240 + v, 192, menos(v), 11); for (let v = -150; v <= 150; v += 50) if (v) g += L(236, 180 - v, 244, 180 - v, '#1456c4', 2) + halo(233, 180 - v, menos(v), 11, 'end');
    return g + halo(232, 191, '0', 11) + T(470, 166, 'x', 16, '#c8201c') + T(254, 10, 'y', 16, '#1456c4');
  };
  const polar = (num, palco) => { // raio de 25 em 25 passos, ângulo de 15 em 15 graus
    let g = '<rect width="480" height="360" fill="#fff"/>'; for (let a = 0; a < 180; a += 15) { const c = Math.cos(a * Math.PI / 180) * 160, s = Math.sin(a * Math.PI / 180) * 160; g += L((240 - c).toFixed(1), (180 + s).toFixed(1), (240 + c).toFixed(1), (180 - s).toFixed(1), a % 30 ? '#dbe7f8' : '#a9c4ec', 1.1); }
    for (let r = 25; r <= 150; r += 25) g += `<circle cx="240" cy="180" r="${r}" fill="none" stroke="${r % 50 ? '#c9dbf4' : '#7fa8e0'}" stroke-width="${r % 50 ? 1 : 1.5}"/>`;
    g += palco ? L(240, 180, 240, 20, '#c8201c', 2.6) : L(240, 180, 400, 180, '#c8201c', 2.6); g += '<circle cx="240" cy="180" r="3.500" fill="#c8201c"/>'; if (!num) return g;
    for (const r of [50, 100, 150]) g += palco ? halo(240 + r, 189, r, 11) : halo(240 + r - 2, 189, r, 11);
    for (let a = 0; a < 360; a += 30) { const m = (palco ? 90 - a : a) * Math.PI / 180, n = palco && a > 180 ? a - 360 : a; g += T((240 + Math.cos(m) * (palco && Math.abs(Math.cos(m)) > .8 ? 176 : 173)).toFixed(1), (180 - Math.sin(m) * 169).toFixed(1), menos(n) + '°', 12, a ? '#1456c4' : '#c8201c'); }
    return g + T(8, 14, palco ? 'Direções do palco: 0° é para cima' : 'Plano polar: raio e ângulo', 12, '#465a80', 'start');
  };
  const face = (x, y, r) => { let g = `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#1456c4" stroke-width="${r * .06}"/>`; for (let k = 0; k < 60; k++) { const a = k * Math.PI / 30, s = Math.sin(a), c = Math.cos(a), h = k % 5 === 0, i = r * (h ? .84 : .89); g += L((x + s * i).toFixed(1), (y - c * i).toFixed(1), (x + s * r * .94).toFixed(1), (y - c * r * .94).toFixed(1), h ? '#0c1f42' : '#8fa6cc', h ? 3 : 1.3); if (h) g += T((x + s * r * .71).toFixed(1), (y - c * r * .71).toFixed(1), k / 5 || 12, Math.round(r * .17), '#0c1f42', 'middle', 700); } return g + `<circle cx="${x}" cy="${y}" r="${r * .035}" fill="#0c1f42"/>`; };
  const fundo = '<rect width="480" height="360" fill="#dcebfd"/>', pontos = (x, y, h) => `<circle cx="${x}" cy="${y - h}" r="${h * .32}" fill="#35e07a"/><circle cx="${x}" cy="${y + h}" r="${h * .32}" fill="#35e07a"/>`;
  const visor = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="#1d3154"/><rect x="${x + 9}" y="${y + 9}" width="${w - 18}" height="${h - 18}" rx="9" fill="#08120d"/>`, M_ = 'Matemática';
  Object.assign(CENA, {
    m_cart: ['Plano cartesiano', plano(true), M_], m_cart0: ['Plano cartesiano sem números', plano(false), M_], m_pol: ['Plano polar', polar(true), M_], m_pol0: ['Plano polar sem números', polar(false), M_], m_dir: ['Polar com direções do palco', polar(true, true), M_],
    m_ana: ['Relógio analógico', fundo + face(240, 180, 165), M_], m_dig: ['Relógio digital', fundo + visor(50, 95, 380, 170) + pontos(240, 180, 26), M_], m_rel: ['Relógio analógico e digital', fundo + face(145, 180, 130) + visor(292, 120, 180, 120) + pontos(382, 180, 16), M_]
  });
  // ponteiros: o meio do desenho é o eixo, para girarem no centro do relógio
  const pont = (n, comp, esp, cor, atras) => ({ n, w: comp * 2, h: 24, g: M_, r: 't', c: [[n.toLowerCase(), `<path d="M${comp - atras} 12H${comp * 2 - esp}" stroke="${cor}" stroke-width="${esp}" stroke-linecap="round"/><circle cx="${comp}" cy="12" r="${Math.max(5, esp * .8)}" fill="${cor}"/>`]] });
  const SEG = { a: 'M12 6h26l-6 6H18z', b: 'M41 9v26l-6-5V15z', c: 'M41 41v26l-6-6V46z', d: 'M12 70h26l-6-6H18z', e: 'M9 41v26l6-6V46z', f: 'M9 9v26l6-5V15z', g: 'M13 38l5-4h14l5 4-5 4H18z' }, NUM = ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcdfg'];
  const digito = s => Object.entries(SEG).map(([k, d]) => `<path d="${d}" fill="${s.includes(k) ? '#35e07a' : '#14301f'}"/>`).join('');
  Object.assign(PERS, { m_hora: pont('Ponteiro das horas', 88, 10, '#0c1f42', 16), m_min: pont('Ponteiro dos minutos', 132, 7, '#1456c4', 20), m_seg: pont('Ponteiro dos segundos', 140, 3, '#c8201c', 28), m_digito: { n: 'Dígito de relógio', w: 50, h: 76, g: M_, c: [...NUM.map((s, k) => [String(k), digito(s)]), ['apagado', digito('')]] }, m_ponto: { n: 'Ponto', w: 14, h: 14, g: M_, c: [['vermelho', '#c8201c'], ['azul', '#1456c4'], ['verde', '#2fa34a'], ['preto', '#17181a']].map(([n, c]) => [n, `<circle cx="7" cy="7" r="6" fill="${c}"/>`]) } });
  GRUPOS.splice(1, 0, M_);
}
