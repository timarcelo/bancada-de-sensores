// Palco: personagens animados por blocos, que leem e comandam a placa do circuito.
'use strict';
const TECP = [['espaço', ' '], ['seta para cima', 'arrowup'], ['seta para baixo', 'arrowdown'], ['seta para a esquerda', 'arrowleft'], ['seta para a direita', 'arrowright'], ['enter', 'enter'], ['qualquer tecla', '*'], ...'abcdefghijklmnopqrstuvwxyz0123456789'.split('').map(c => [c, c])];
const SONS = [['pop', 'pop'], ['moeda', 'moeda'], ['pulo', 'pulo'], ['laser', 'laser'], ['batida', 'bate'], ['acerto', 'certo'], ['erro', 'erro'], ['vitória', 'vitoria']];
const PALMAX = 30, LP = 240, AP_ = 180; // personagens por projeto; metade da largura e da altura do palco
const eu = () => P.palco.per.find(c => c.id === Palco.sel) || P.palco.per.find(c => c.id === 'zip') || P.palco.per[0];
const outros = (...x) => () => { const l = P.palco.per.filter(c => c !== eu()).map(c => [c.n, c.id]); const r = [...x, ...l]; return r.length ? r : [['nenhum', '-']]; };
const V_ = { k: 'VAR', va: 1 }, C_ = (k, v) => ({ k, co: v });
// tipo: [categoria, texto, campos, forma], como em BL
const PB = {
  p_band: ['Eventos', 'quando ▶ for clicado %1 %2', [0, { k: 'DO', s: 1 }], 'h'], p_tecla: ['Eventos', 'quando a tecla %1 for pressionada %2 %3', [D('K', TECP), 0, { k: 'DO', s: 1 }], 'h'], p_clique: ['Eventos', 'quando este personagem for clicado %1 %2', [0, { k: 'DO', s: 1 }], 'h'],
  p_quando: ['Eventos', 'quando %1 acontecer %2 %3', [{ k: 'C', b: 1 }, 0, { k: 'DO', s: 1 }], 'h'], p_bot: ['Eventos', 'quando o botão %1 da micro:bit for pressionado %2 %3', [D('B', [['A', 'A'], ['B', 'B'], ['A+B', 'AB']]), 0, { k: 'DO', s: 1 }], 'h', 'mb'], p_gesto: ['Eventos', 'quando a micro:bit %1 %2 %3', [D('G', [['for agitada', 's'], ['inclinar à esquerda', 'e'], ['inclinar à direita', 'd']]), 0, { k: 'DO', s: 1 }], 'h', 'mb'],
  p_msg: ['Eventos', 'quando receber a mensagem %1 %2 %3', [{ k: 'M', t: 'mensagem 1' }, 0, { k: 'DO', s: 1 }], 'h'], p_envia: ['Eventos', 'enviar a mensagem %1', [{ k: 'M', t: 'mensagem 1' }], 's'], p_enviae: ['Eventos', 'enviar a mensagem %1 e esperar', [{ k: 'M', t: 'mensagem 1' }], 's'],
  p_mova: ['Movimento', 'mover %1 passos', [E_('N', 10)], 's'], p_gd: ['Movimento', 'girar ↻ %1 graus', [E_('N', 15)], 's'], p_ge: ['Movimento', 'girar ↺ %1 graus', [E_('N', 15)], 's'],
  p_xy: ['Movimento', 'ir para x: %1 y: %2', [E_('X', 0), E_('Y', 0)], 's'], p_vai: ['Movimento', 'ir para %1', [D('A', outros(['posição aleatória', '?'], ['ponteiro do mouse', '!']))], 's'], p_pol: ['Movimento', 'ir para o ângulo %1 ° e raio %2', [E_('A', 45), E_('R', 100)], 's'], p_des: ['Movimento', 'deslizar por %1 s até x: %2 y: %3', [E_('S', 1), E_('X', 0), E_('Y', 0)], 's'],
  p_dir: ['Movimento', 'apontar para a direção %1', [E_('N', 90)], 's'], p_apo: ['Movimento', 'apontar para %1', [D('A', outros(['ponteiro do mouse', '!']))], 's'], p_mx: ['Movimento', 'somar %1 a x', [E_('N', 10)], 's'], p_sx: ['Movimento', 'mudar x para %1', [E_('N', 0)], 's'], p_my: ['Movimento', 'somar %1 a y', [E_('N', 10)], 's'], p_sy: ['Movimento', 'mudar y para %1', [E_('N', 0)], 's'],
  p_borda: ['Movimento', 'se tocar na borda, voltar', [], 's'], p_rot: ['Movimento', 'ao girar: %1', [D('R', [['só esquerda e direita', 'l'], ['girar tudo', 't'], ['não girar', 'n']])], 's'], p_vx: ['Movimento', 'posição x', [], 'n'], p_vy: ['Movimento', 'posição y', [], 'n'], p_vd: ['Movimento', 'direção', [], 'n'],
  p_digas: ['Aparência', 'dizer %1 por %2 segundos', [E_('V', 'Olá!'), E_('S', 2)], 's'], p_diga: ['Aparência', 'dizer %1', [E_('V', 'Olá!')], 's'], p_pensa: ['Aparência', 'pensar %1', [E_('V', 'Hum...')], 's'],
  p_fan: ['Aparência', 'mudar para a fantasia %1', [D('F', () => eu().fa.map((f, i) => [`${i + 1}. ${f.n}`, String(i)]))], 's'], p_fann: ['Aparência', 'mudar para a fantasia número %1', [E_('N', 1)], 's'], p_pfan: ['Aparência', 'próxima fantasia', [], 's'], p_fun: ['Aparência', 'mudar o cenário para %1', [D('F', () => P.palco.fu.map((f, i) => [`${i + 1}. ${f.n}`, String(i)]))], 's'], p_pfun: ['Aparência', 'próximo cenário', [], 's'],
  p_mt: ['Aparência', 'somar %1 ao tamanho', [E_('N', 10)], 's'], p_st: ['Aparência', 'mudar o tamanho para %1 %%', [E_('N', 100)], 's'], p_mef: ['Aparência', 'somar %2 ao efeito %1', [D('E', [['cor', 'cor'], ['transparência', 'fan'], ['brilho', 'bri']]), E_('N', 25)], 's'], p_sef: ['Aparência', 'mudar o efeito %1 para %2', [D('E', [['cor', 'cor'], ['transparência', 'fan'], ['brilho', 'bri']]), E_('N', 0)], 's'], p_lef: ['Aparência', 'limpar efeitos', [], 's'],
  p_mos: ['Aparência', 'mostrar', [], 's'], p_esc: ['Aparência', 'esconder', [], 's'], p_fre: ['Aparência', 'ir para a %1', [D('F', [['frente', 'f'], ['parte de trás', 't']])], 's'], p_vfan: ['Aparência', 'número da fantasia', [], 'n'], p_vt: ['Aparência', 'tamanho', [], 'n'],
  p_som: ['Som', 'tocar o som %1', [D('S', SONS)], 's'], p_nota: ['Som', 'tocar a nota %1 por %2 segundos', [D('N', NOTAS), E_('S', .5)], 's'],
  p_esp: ['Controle', 'esperar %1 segundos', [E_('S', 1)], 's'], p_semp: ['Controle', 'sempre %1 %2', [0, { k: 'DO', s: 1 }], 'f'], p_ate: ['Controle', 'repetir até que %1 %2 %3', [{ k: 'C', b: 1 }, 0, { k: 'DO', s: 1 }], 's'], p_espa: ['Controle', 'esperar até que %1', [{ k: 'C', b: 1 }], 's'], p_para: ['Controle', 'parar %1', [D('Q', [['tudo', 't'], ['este programa', 'e'], ['os outros programas do personagem', 'o']])], 's'],
  p_clo: ['Controle', 'quando eu começar como clone %1 %2', [0, { k: 'DO', s: 1 }], 'h'], p_cria: ['Controle', 'criar clone de %1', [D('A', outros(['mim', '.']))], 's'], p_apag: ['Controle', 'apagar este clone', [], 'f'],
  p_toca: ['Sensores do palco', 'tocando em %1 ?', [D('A', outros(['borda', '_'], ['ponteiro do mouse', '!']))], 'b'], p_tcor: ['Sensores do palco', 'tocando na cor %1 ?', [C_('C', '#17181a')], 'b'], p_dist: ['Sensores do palco', 'distância até %1', [D('A', outros(['ponteiro do mouse', '!']))], 'n'], p_perg: ['Sensores do palco', 'perguntar %1 e esperar', [E_('V', 'Qual é o seu nome?')], 's'], p_resp: ['Sensores do palco', 'resposta', [], 't'],
  p_tecp: ['Sensores do palco', 'tecla %1 pressionada?', [D('K', TECP)], 'b'], p_mou: ['Sensores do palco', 'mouse pressionado?', [], 'b'], p_mox: ['Sensores do palco', 'mouse x', [], 'n'], p_moy: ['Sensores do palco', 'mouse y', [], 'n'], p_cro: ['Sensores do palco', 'cronômetro', [], 'n'], p_zcr: ['Sensores do palco', 'zerar cronômetro', [], 's'], p_hora: ['Sensores do palco', '%1 agora', [D('Q', [['hora', 'h'], ['minuto', 'm'], ['segundo', 's'], ['dia', 'd'], ['mês', 'M'], ['ano', 'a'], ['dia da semana (1 = domingo)', 'w']])], 'n'],
  p_div: ['Operadores', 'parte inteira de %1 ÷ %2', [E_('A', 10), E_('B', 3)], 'n'], p_resto: ['Operadores', 'resto de %1 ÷ %2', [E_('A', 10), E_('B', 3)], 'n'], p_mat: ['Operadores', '%1 de %2', [D('F', [['raiz quadrada', 'raiz'], ['módulo', 'abs'], ['seno', 'sen'], ['cosseno', 'cos'], ['tangente', 'tan'], ['arco seno', 'asen'], ['arco cosseno', 'acos'], ['arco tangente', 'atan']]), E_('N', 9)], 'n'],
  p_clim: ['Caneta', 'apagar tudo', [], 's'], p_car: ['Caneta', 'carimbar', [], 's'], p_cba: ['Caneta', 'baixar a caneta', [], 's'], p_cle: ['Caneta', 'levantar a caneta', [], 's'], p_cco: ['Caneta', 'cor da caneta %1', [C_('C', '#1456c4')], 's'], p_ces: ['Caneta', 'espessura da caneta %1', [E_('N', 3)], 's'],
  p_vmo: ['Variáveis', 'mostrar %1 no palco', [V_], 's'], p_ves: ['Variáveis', 'esconder %1', [V_], 's']
};
// blocos da placa e de cálculo que já existem no circuito e também valem aqui
const PBL = { Placa: ['led', 'led_brilho', 'led_rgb', 'dig_esc', 'ana_esc', 'servo', 'ponte', 'ponte_p', 'nota', 'nota_a', 'dig_le', 'ana_le', 'tensao', 'sensor', 'dist', 'dht', 'ds18', 'bmp', 'botao', 'interno', 'icone', 'seta', 'desenho', 'numero_t', 'texto_t', 'barras', 'limpa_t', 'lcd', 'lcd_l'], Robotbit: ['rb_motor', 'rb_dois', 'rb_para', 'rb_servo', 'rb_cor', 'rb_px'], Controle: ['repetir', 'se', 'senao', 'enquanto'], Operadores: ['conta', 'sorteio', 'comp', 'eou', 'nao', 'mapear', 'arred', 'juntar'] };
const CATP = { Eventos: '#1d4ed8', Movimento: '#2476d2', 'Aparência': '#7b4bc4', Som: '#b0408a', Controle: '#b25a12', Placa: '#a83a34', Robotbit: '#6d3fc0', 'Sensores do palco': '#0b7a75', 'Inteligência artificial': '#4453c9', 'Jogo em dupla': '#a8326e', Operadores: '#2a8a4a', Caneta: '#0f7a52', 'Variáveis': '#c0392b' };
const TIPB = new Set([...Object.keys(PB), ...Object.values(PBL).flat()]);

const FAMAX = 120; // fantasias por personagem
const novoPer = (k, x = 0, y = 0, n) => { const d = PERS[k]; return { id: 'p' + Math.random().toString(36).slice(2, 9), n: n || d.n, x, y, d: 90, t: 100, v: true, r: d.r || 'l', fi: 0, fa: d.c.map((c, i) => ({ n: c[0], s: k + '/' + i })), b: est([], b('p_band')) }; };
const palcoVazio = () => ({ on: false, fi: 0, fu: [{ n: 'Branco', s: 'branco' }], per: [novoPer('zippzy')], vars: [], lis: [], fun: [] });
function limpaPalco(j) {
  const p = palcoVazio(); if (!j || typeof j !== 'object' || !Array.isArray(j.per)) return p; p.on = !!j.on; const ids = new Set();
  const figs = (a, c) => (Array.isArray(a) ? a : []).slice(0, FAMAX).filter(f => f && figOk(f.s, c)).map(f => ({ n: tx(f.n, 40) || 'imagem', s: f.s }));
  const fu = figs(j.fu, true); if (fu.length) p.fu = fu; p.fi = nu(j.fi, 0, 0, p.fu.length - 1) | 0;
  p.vars = (Array.isArray(j.vars) ? j.vars : []).slice(0, 100).filter(v => v && typeof v.id === 'string' && typeof v.name === 'string').map(v => ({ id: v.id.slice(0, 40), name: v.name.slice(0, 40) }));
  const L = j.per.slice(0, PALMAX).map(c => { if (!c) return; const fa = figs(c.fa); if (!fa.length) return; const o = { id: /^\w{1,16}$/.test(c.id) && !ids.has(c.id) ? c.id : 'p' + uid(), n: tx(c.n, 24) || 'Personagem', x: nu(c.x, 0, -300, 300), y: nu(c.y, 0, -240, 240), d: nu(c.d, 90, -180, 180), t: nu(c.t, 100, 5, 500), v: c.v !== false, r: 'ltn'.includes(c.r) && c.r ? c.r : 'l', fa, fi: nu(c.fi, 0, 0, fa.length - 1) | 0, b: c.b?.blocks ? c.b : est([], b('p_band')) }; ids.add(o.id); return o; }).filter(Boolean);
  if (j.du === 'm' || j.du === 's') p.du = j.du; const ia = IA.limpa(j.ia); if (ia) p.ia = ia;
  if (L.length || !j.per.length) p.per = L.length ? L : p.per; Fn.limpa(j, p); return p;
}

// ---------- comandos da placa (circuito simulado) ----------
const PlacaV = {
  n(p) { return sim.mb ? +String(p).slice(1) : p[0] === 'A' ? 14 + +p.slice(1) : +p; },
  liga(p, v) { const n = this.n(p); sim.pinMode(n, 1); sim.dw(n, v); }, pwm(p, v) { const n = this.n(p), k = lim(num_(v), 0, 100) / 100; sim.pinMode(n, 1); if (sim.mb) sim.poe(sim.P_(n), k); else sim.aw(n, k * 255); },
  servo(p, a) { const n = this.n(p); let s = sim.servos.find(s => s.pin === n); if (!s) { s = sim.newServo(); s.attach(n); } s.write(num_(a)); },
  le(p) { return sim.ar(this.n(p)); }, volt(p) { return this.le(p) / 1023 * (sim.mb ? 3.3 : 5); }, leD(p, up) { const n = this.n(p); sim.pinMode(n, up ? 2 : 0); return !!sim.dr(n); },
  dist(t, e) { const a = this.n(t), z = this.n(e); sim.pinMode(a, 1); sim.sinc(); const c = sim.P.comps.find(c => c.t === 'sen' && defs(c.p.def).out === 'pulse' && c.n[2] === sim.pn[z] && c.n[1] === sim.pn[a] && c.vcc > 2.4); if (!c) { sim.avisa('pi', `Não achei um sensor de distância alimentado com TRIG em ${t} e ECHO em ${e}.`); return 0; } const u = c.sig; return u > 30000 ? 0 : Math.round(u / 58 * 10) / 10; },
  dht(p, k) { const n = this.n(p), d = sim['pdht' + n] ??= sim.newDHT(n); return (k === 'u' ? d.readHumidity() : d.readTemperature()) || 0; }, ds(p) { return sim.dsLe(sim.P_(this.n(p))) ?? 0; },
  bmp(k) { const c = sim.bmpOk(118); if (!c) return 0; return k === 'p' ? c.p.h : k === 't' ? c.p.t : Math.round(44330 * (1 - Math.pow(c.p.h / 1013.25, .1903))); },
  tom(p, f) { const n = this.n(p); if (f) sim.tone(n, f); else sim.noTone(n); }, tela(m) { if (sim.pfib) { const i = sim.fb.indexOf(sim.pfib); if (i >= 0) sim.fb.splice(i, 1); sim.pfib = null; } if (m) sim.mx = m; }, escreve(s) { this.tela(); sim.pfib = sim.fibra(function* () { yield* sim.escreve(s, 120); }); },
  lcd() { if (!sim.plcd) { sim.plcd = sim.newLCD(0); sim.plcd.init(); sim.plcd.backlight(); } return sim.plcd; },
  nota(f) { sim.nota(f || 0); }, barras(v, h) { this.tela(); M['led.plotBarGraph'][2](sim, v, h); }, lcdEsc(x, y, t) { const l = this.lcd(); l.setCursor(Math.round(x), y); l.print(t); }, lcdLimpa() { this.lcd().clear(); },
  motor(m, v) { sim.mot(m, v); }, motores0() { sim.rb(); for (let k = 1; k < 5; k++) sim.mot(k, 0); }, servoR(s, a) { sim.rb(); sim.sv[s] = lim(a, 0, 180); }, botoes() { return sim.bt || {}; }, interno(k) { const a = sim.amb || AMB(); return Math.round({ temp: a.t, luz: a.l, som: a.s, bus: a.b, x: a.x, y: a.y }[k]); }, gestoAgora() { return sim.now < (sim.agita || 0) ? 's' : sim.amb?.x < -400 ? 'e' : sim.amb?.x > 400 ? 'd' : ''; },
  rgb(i, c) { sim.rb(); const f = sim.fita ??= new Fita(sim, 16, 4); if (i < 0) f.showColor(c); else { f.setPixelColor(i, c); f.show(); } }
};
const num_ = v => { if (typeof v === 'string') v = v.trim().replace(',', '.'); v = +v; return Number.isFinite(v) ? v : 0; };
const txt_ = v => typeof v === 'number' ? String(Math.round(v * 100) / 100).replace('.', ',') : typeof v === 'boolean' ? (v ? 'sim' : 'não') : String(v ?? '');
const temNum = v => typeof v === 'number' || typeof v === 'string' && v.trim() !== '' && Number.isFinite(+v.replace(',', '.'));
const angulo = d => { d = ((d + 180) % 360 + 360) % 360 - 180; return d === -180 ? 180 : d; };
const fld = (b, k) => { const v = b.fields?.[k]; return v && typeof v === 'object' ? v.id : v; }, ent = (b, k) => b.inputs?.[k]?.block || b.inputs?.[k]?.shadow;

const Palco = {
  sel: null, on: false, R: null, im: new Map(),
  // ---------- imagens e desenho ----------
  img(s, cena) { const k = (cena ? 'c' : 'p') + s; let o = this.im.get(k); if (!o) { const f = figura(s, cena); if (f.falta) return { ok: false, w: f.w, h: f.h }; o = { im: new Image(), w: f.w, h: f.h, ok: false }; o.im.onload = () => { o.ok = true; if (!o.w) { const q = cena ? 1 : Math.min(1, 140 / Math.max(o.im.naturalWidth, o.im.naturalHeight)); o.w = o.im.naturalWidth * q; o.h = o.im.naturalHeight * q; } this.pinta(); }; o.im.src = figSrc(s, cena); this.im.set(k, o); } return o; },
  inst(c) { return { m: c, x: c.x, y: c.y, d: c.d, t: c.t, v: c.v, r: c.r, fi: c.fi, ef: { cor: 0, fan: 0, bri: 0 }, fala: null, can: { on: false, cor: '#1456c4', esp: 3 }, clone: false }; },
  lista() { return this.R ? this.R.inst : P.palco.per.map(c => this.inst(c)); },
  bicho(g, i, so) { // desenha um personagem no contexto g, em coordenadas do palco
    const o = this.img((i.m.fa[i.fi] || i.m.fa[0]).s); if (!o.ok) return; const k = i.t / 100; g.save(); g.translate(LP + i.x, AP_ - i.y); if (i.r === 't') g.rotate((i.d - 90) * Math.PI / 180); else if (i.r === 'l' && i.d < 0) g.scale(-1, 1);
    if (!so) { g.globalAlpha = 1 - lim(i.ef.fan, 0, 100) / 100; if (i.ef.cor || i.ef.bri) g.filter = `hue-rotate(${i.ef.cor * 1.8}deg) brightness(${lim(100 + i.ef.bri, 0, 250)}%)`; }
    g.drawImage(o.im, -o.w * k / 2, -o.h * k / 2, o.w * k, o.h * k); g.restore();
  },
  fundo(g) { const f = P.palco.fu[this.R ? this.R.fi : P.palco.fi] || P.palco.fu[0], o = this.img(f.s, true); g.fillStyle = '#fff'; g.fillRect(0, 0, 480, 360); if (o.ok) { const k = Math.max(480 / o.w, 360 / o.h); g.drawImage(o.im, 240 - o.w * k / 2, 180 - o.h * k / 2, o.w * k, o.h * k); } IA.fundo(g); if (this.R) g.drawImage(this.R.pen, 0, 0, 480, 360); },
  meia(i) { const o = this.img((i.m.fa[i.fi] || i.m.fa[0]).s), k = i.t / 200; let w = (o.w || 40) * k, h = (o.h || 40) * k; if (i.r === 't') { const a = (i.d - 90) * Math.PI / 180, c = Math.abs(Math.cos(a)), s = Math.abs(Math.sin(a)); [w, h] = [w * c + h * s, w * s + h * c]; } return [w, h]; },
  pinta() { if (!P?.palco.on || this.rq) return; if (sim) return this.desenha(); this.rq = requestAnimationFrame(() => { this.rq = 0; this.desenha(); }); },
  desenha() {
    const c = $('pcv'); if (!c || !P.palco.on || Dupla.espelho()) return; const g = c.getContext('2d'); g.setTransform(2, 0, 0, 2, 0, 0); this.fundo(g); IA.pontos(g); const L = this.lista(); for (const i of L) if (i.v) this.bicho(g, i);
    if (!this.R) { const i = L.find(i => i.m === eu()); if (i) { const [w, h] = this.meia(i); g.strokeStyle = '#2f7bff'; g.lineWidth = 1.5; g.setLineDash([5, 4]); g.strokeRect(LP + i.x - w - 3, AP_ - i.y - h - 3, w * 2 + 6, h * 2 + 6); g.setLineDash([]); } }
    for (const i of L) if (i.v && i.fala) this.balao(g, i);
    if (this.R) { let y = 8; for (const id of this.R.mon) { const v = P.palco.vars.find(v => v.id === id); if (!v) continue; g.font = '600 13px Barlow, sans-serif'; const a = v.name, z = txt_(this.R.va[id] ?? 0), wa = g.measureText(a).width, wz = Math.max(26, g.measureText(z).width + 12); g.fillStyle = '#ffffffee'; g.strokeStyle = '#9db9e6'; g.lineWidth = 1; g.beginPath(); g.roundRect(8, y, wa + wz + 20, 24, 6); g.fill(); g.stroke(); g.fillStyle = '#0c1f42'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(a, 15, y + 12.5); g.fillStyle = '#1456c4'; g.beginPath(); g.roundRect(20 + wa, y + 3, wz, 18, 4); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.fillText(z, 20 + wa + wz / 2, y + 12.5); y += 28; } }
    Fn.quadros(g); Dupla.cursores(g);
  },
  balao(g, i) {
    g.font = '500 14px Barlow, sans-serif'; const ls = []; let l = ''; for (const p of i.fala.t.slice(0, 300).split(/\s+/).flatMap(p => p.match(/.{1,22}/g) || [])) { if (l && g.measureText(l + ' ' + p).width > 150) { ls.push(l); l = p; } else l = l ? l + ' ' + p : p; } if (l) ls.push(l); if (!ls.length) return; ls.splice(9);
    const w = Math.max(30, ...ls.map(l => g.measureText(l).width)) + 20, h = ls.length * 17 + 14, [mw, mh] = this.meia(i), dir = LP + i.x + mw * .6 + w < 478, x = lim(dir ? LP + i.x + mw * .6 : LP + i.x - mw * .6 - w, 2, 478 - w), y = lim(AP_ - i.y - mh - h - 4, 2, 346 - h), px = dir ? x + 16 : x + w - 16;
    g.fillStyle = '#fff'; g.strokeStyle = '#8aa3c9'; g.lineWidth = 1.5; g.beginPath(); g.roundRect(x, y, w, h, 10); g.fill(); g.stroke(); if (i.fala.p) { for (const [q, r] of [[6, 4], [14, 2.5]]) { g.beginPath(); g.arc(px + (dir ? -q * .5 : q * .5), y + h + q, r, 0, 7); g.fill(); g.stroke(); } } else { g.beginPath(); g.moveTo(px, y + h - .8); g.lineTo(px + (dir ? -8 : 8), y + h + 11); g.lineTo(px + (dir ? 12 : -12), y + h - .8); g.fill(); g.beginPath(); g.moveTo(px, y + h); g.lineTo(px + (dir ? -8 : 8), y + h + 11); g.lineTo(px + (dir ? 12 : -12), y + h); g.stroke(); }
    g.fillStyle = '#0c1f42'; g.textAlign = 'left'; g.textBaseline = 'middle'; ls.forEach((l, k) => g.fillText(l, x + 10, y + 16 + k * 17));
  },
  // ---------- contato entre personagens ----------
  tela(n) { const c = (this.of ??= {})[n] ??= Object.assign(document.createElement('canvas'), { width: 240, height: 180 }), g = c.getContext('2d', { willReadFrequently: true }); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, 240, 180); g.setTransform(.5, 0, 0, .5, 0, 0); return g; },
  area(i) { const [w, h] = this.meia(i), x = Math.max(0, Math.floor((LP + i.x - w) / 2)), y = Math.max(0, Math.floor((AP_ - i.y - h) / 2)); return [x, y, Math.min(240, Math.ceil((LP + i.x + w) / 2)) - x, Math.min(180, Math.ceil((AP_ - i.y + h) / 2)) - y]; },
  cruza(g, i) { const [x, y, w, h] = this.area(i); if (w < 1 || h < 1) return false; const d = g.getImageData(x, y, w, h).data; for (let k = 3; k < d.length; k += 4) if (d[k] > 90) return true; return false; },
  toca(i, a) {
    const R = this.R; if (a === '_') { const [w, h] = this.meia(i); return i.x + w > LP || i.x - w < -LP || i.y + h > AP_ || i.y - h < -AP_; } if (!i.v) return false;
    if (a === '!') return this.sobre(i, R.mx, R.my); const q = R.inst.filter(j => j.m.id === a && j !== i && j.v), [w, h] = this.meia(i), pt = q.filter(j => { const [a, b] = this.meia(j); return Math.abs(i.x - j.x) < w + a && Math.abs(i.y - j.y) < h + b; }); if (!pt.length) return false;
    const m = this.tela('b'); for (const j of pt) this.bicho(m, j, 1); const g = this.tela('a'); this.bicho(g, i, 1); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-in'; g.drawImage(this.of.b, 0, 0); return this.cruza(g, i);
  },
  cor(i, c) {
    const m = this.tela('b'); this.fundo(m); for (const j of this.R.inst) if (j !== i && j.v) this.bicho(m, j); const g = this.tela('a'); this.bicho(g, i, 1); const [x, y, w, h] = this.area(i); if (w < 1 || h < 1) return false;
    const a = g.getImageData(x, y, w, h).data, z = m.getImageData(x, y, w, h).data, q = [1, 3, 5].map(k => parseInt(c.slice(k, k + 2), 16)); for (let k = 0; k < a.length; k += 4) if (a[k + 3] > 90 && Math.abs(z[k] - q[0]) < 26 && Math.abs(z[k + 1] - q[1]) < 26 && Math.abs(z[k + 2] - q[2]) < 26) return true; return false;
  },
  sobre(i, x, y) { const [w, h] = this.meia(i); if (Math.abs(x - i.x) > w || Math.abs(y - i.y) > h) return false; const g = this.tela('a'); this.bicho(g, i, 1); const d = g.getImageData(lim(Math.floor((LP + x) / 2) - 1, 0, 237), lim(Math.floor((AP_ - y) / 2) - 1, 0, 177), 3, 3).data; for (let k = 3; k < 36; k += 4) if (d[k] > 60) return true; return false; },
  // ---------- execução ----------
  comeca() {
    const pen = Object.assign(document.createElement('canvas'), { width: 960, height: 720 }); pen.getContext('2d').setTransform(2, 0, 0, 2, 0, 0);
    this.R = { inst: P.palco.per.map(c => this.inst(c)), th: [], va: Object.fromEntries(P.palco.vars.map(v => [v.id, 0])), mon: [], fi: P.palco.fi, t: 0, cro: 0, pen, tec: new Set(), mx: 0, my: 0, md: false, resp: '', ac: 0, ql: new Map(), bt: {}, ge: '', vivo: true };
    this.recolhe(); this.R.ia = IA.comeca(this.R); if (Elo.pronta && this.usaPlaca()) this.R.falta = PlacaR.pede(); else if (!this.R.ia) this.dispara(b => b.type === 'p_band'); $('ppg').classList.add('on');
  },
  para() { if (!this.R) return; this.R.vivo = false; this.R.th = []; PlacaR.para(); IA.para(); Dupla.parou(); for (const i of this.R.inst) i.fala = null; $('ppg').classList.remove('on'); this.fecha(); this.pinta(); }, // a cena final continua no palco
  solta() { if (this.R && !this.R.vivo) { this.R = null; this.pinta(); } },
  tops(i) { return i.m.b?.blocks?.blocks || []; },
  dispara(f, i, re = true) { const R = this.R, n = []; for (const k of i ? [i] : [...R.inst]) for (const b of this.tops(k)) if (f(b, k)) { const v = R.th.find(t => t.top === b && t.i === k); if (v) { if (!re) continue; v.fim = true; } const th = { top: b, i: k }; th.g = this.corre(ent(b, 'DO'), k, th); R.th.push(th); n.push(th); } return n; },
  quadro(dt) { const R = this.R; if (!R?.vivo) return; R.ac = Math.min(R.ac + dt, .1); while (R.ac >= 1 / 30 && R.vivo) { R.ac -= 1 / 30; this.passo(); } this.desenha(); },
  passo() {
    const R = this.R; if (R.ia) { if (!IA.ok) return; R.ia = false; if (!R.falta) this.dispara(b => b.type === 'p_band'); } R.t += 1 / 30; R.cro += 1 / 30;
    if (R.falta) { if (R.falta.every(k => Elo.val[k] !== undefined) || R.t > (R.falta.some(k => /^[th]\d/.test(k)) ? 4 : 1.5)) { R.falta = null; R.t = R.cro = 0; this.dispara(b => b.type === 'p_band'); } return; } // espera as primeiras leituras da placa real
    const pl = Elo.pronta ? Elo.tipo === 'mb' && this.placa() : sim?.bt && PlacaV; if (pl) { const q = pl.botoes(), B = { A: !!q.A && !q.B, B: !!q.B && !q.A, AB: !!(q.A && q.B) }; for (const k in B) { if (B[k] && !R.bt[k]) this.dispara(b => b.type === 'p_bot' && fld(b, 'B') === k); R.bt[k] = B[k]; } const g = pl.gestoAgora(); if (g !== R.ge) { R.ge = g; if (g) this.dispara(b => b.type === 'p_gesto' && fld(b, 'G') === g); } }
    IA.passo(R); Dupla.passo(R);
    for (const i of R.inst) for (const b of this.tops(i)) if (b.type === 'p_quando') { const k = b.id + '|' + R.inst.indexOf(i), v = this.tenta(() => this.sim_(b, 'C', i)); if (v && !R.ql.get(k)) this.dispara(x => x === b, i, false); R.ql.set(k, v); }
    for (let k = 0; k < R.th.length && k < 600; k++) { const t = R.th[k]; if (t.fim || !R.vivo) continue; // quem começa por mensagem já anda neste quadro
      try { R.at = t; if (t.g.next().done) t.fim = true; } catch (e) { t.fim = true; this.erro(e); } } R.at = null; R.th = R.th.filter(t => !t.fim);
  },
  tenta(f) { try { return f(); } catch (e) { this.erro(e); return 0; } },
  erro(e) { if (!(e instanceof ErroC)) console.error(e); sim?.avisa('pe' + e.message, e instanceof ErroC ? e.message : 'Um bloco do palco não funcionou: ' + e.message); },
  placa() { if (Elo.pronta) { if (!placa() || familia() === Elo.tipo) return PlacaR; sim?.avisa('pf', 'A placa ligada no computador é diferente da placa do circuito. Troque a placa do circuito.'); return null; } if (sim?.uno && !sim.uno.burnt) return PlacaV; sim?.avisa('pp', sim.uno ? 'A placa queimou.' : 'Este programa usa a placa, mas não há nenhuma no circuito. Coloque um Arduino ou uma micro:bit.'); return null; },
  v(b, k, i) { const x = ent(b, k); return x ? this.val(x, i) : 0; }, nv(b, k, i) { return num_(this.v(b, k, i)); }, tv(b, k, i) { const x = ent(b, k); return x ? txt_(this.val(x, i)) : ''; }, sim_(b, k, i) { const v = this.v(b, k, i); return !!v && v !== '0'; },
  alvo(a, i) { const R = this.R; return a === '!' ? [R.mx, R.my] : a === '?' ? [Math.round(Math.random() * 440 - 220), Math.round(Math.random() * 320 - 160)] : (j => j && [j.x, j.y])(R.inst.find(j => j.m.id === a)); },
  val(b, i) {
    const R = this.R, f = k => fld(b, k), n = k => this.nv(b, k, i); if (b.type.startsWith('ia_')) return IA.val(b); if (b.type.startsWith('d_')) return Dupla.val(b);
    switch (b.type) {
      case 'num': return num_(f('N')); case 'txt': return String(f('T') ?? ''); case 'variables_get': return R.va[f('VAR')] ?? 0; case 'math_number': return num_(f('NUM'));
      case 'conta': { const x = n('A'), y = n('B'); return f('O') === '+' ? x + y : f('O') === '-' ? x - y : f('O') === '*' ? x * y : y ? x / y : 0; }
      case 'comp': { let x = this.v(b, 'A', i), y = this.v(b, 'B', i); if (temNum(x) && temNum(y)) { x = num_(x); y = num_(y); } else { x = txt_(x).toLowerCase(); y = txt_(y).toLowerCase(); } switch (f('O')) { case '==': return x === y; case '!=': return x !== y; case '<': return x < y; case '>': return x > y; case '<=': return x <= y; default: return x >= y; } }
      case 'eou': return f('O') === '&&' ? this.sim_(b, 'A', i) && this.sim_(b, 'B', i) : this.sim_(b, 'A', i) || this.sim_(b, 'B', i); case 'nao': return !this.sim_(b, 'A', i);
      case 'sorteio': { let x = n('A'), y = n('B'); if (x > y) [x, y] = [y, x]; return Number.isInteger(x) && Number.isInteger(y) ? x + Math.floor(Math.random() * (y - x + 1)) : x + Math.random() * (y - x); }
      case 'arred': return Math.round(n('A')); case 'mapear': { const a = n('B'), z = n('C'), c = n('D'), d = n('E'); return z === a ? c : (n('A') - a) * (d - c) / (z - a) + c; } case 'juntar': return this.tv(b, 'A', i) + this.tv(b, 'B', i);
      case 'p_vx': return Math.round(i.x * 100) / 100; case 'p_vy': return Math.round(i.y * 100) / 100; case 'p_vd': return i.d; case 'p_vfan': return i.fi + 1; case 'p_vt': return i.t;
      case 'p_toca': return this.toca(i, f('A')); case 'p_tcor': return this.cor(i, f('C') || '#000000'); case 'p_dist': { const q = this.alvo(f('A'), i); return q ? Math.hypot(q[0] - i.x, q[1] - i.y) : 10000; }
      case 'p_resp': return R.resp; case 'p_tecp': return f('K') === '*' ? R.tec.size > 0 : R.tec.has(f('K')); case 'p_mou': return R.md; case 'p_mox': return Math.round(R.mx); case 'p_moy': return Math.round(R.my); case 'p_cro': return R.cro; case 'p_hora': { const d = new Date(); return { h: d.getHours(), m: d.getMinutes(), s: d.getSeconds(), d: d.getDate(), M: d.getMonth() + 1, a: d.getFullYear(), w: d.getDay() + 1 }[f('Q')] ?? 0; }
      case 'p_div': return n('B') ? Math.floor(n('A') / n('B')) : 0; case 'p_resto': { const a = n('A'), z = n('B'); return z ? a - z * Math.floor(a / z) : 0; } case 'p_mat': { const x = n('N'), g = Math.PI / 180, r = { raiz: () => Math.sqrt(x), abs: () => Math.abs(x), sen: () => Math.sin(x * g), cos: () => Math.cos(x * g), tan: () => Math.tan(x * g), asen: () => Math.asin(x) / g, acos: () => Math.acos(x) / g, atan: () => Math.atan(x) / g }[f('F')]?.() ?? 0; return Number.isFinite(r) ? Math.round(r * 1e9) / 1e9 : 0; }
    }
    const q = this.placa(); if (!q) return 0;
    switch (b.type) {
      case 'ana_le': return q.le(f('P')); case 'tensao': return q.volt(f('P')); case 'dig_le': return q.leD(f('P'), f('U') === '1'); case 'dist': return q.dist(f('T'), f('E')); case 'dht': return q.dht(f('P'), f('K')); case 'ds18': return q.ds(f('P')); case 'bmp': return q.bmp(f('K'));
      case 'sensor': { const d = defs(f('S')); return d ? Math.round(lim(d.min + (q.volt(f('P')) - d.y0) * (d.max - d.min) / ((d.y1 - d.y0) || 1), d.min, d.max) * 10) / 10 : 0; }
      case 'botao': { const t = q.botoes(); return f('B') === 'AB' ? !!(t.A && t.B) : !!t[f('B')]; } case 'interno': return q.interno(interno_(f('S')));
    } return 0;
  },
  anda(i, x, y) { x = lim(x, -290, 290); y = lim(y, -230, 230); if (i.can.on) this.risca(i, i.x, i.y, x, y); i.x = x; i.y = y; },
  risca(i, a, b, c, d) { const g = this.R.pen.getContext('2d'); g.strokeStyle = i.can.cor; g.lineWidth = Math.max(1, i.can.esp); g.lineCap = 'round'; g.beginPath(); g.moveTo(LP + a, AP_ - b); g.lineTo(LP + c + (a === c && b === d ? .01 : 0), AP_ - d); g.stroke(); },
  *espera(s) { if (this.R.sinc) return; const fim = this.R.t + s - 1e-6; do yield; while (this.R.t < fim); },
  *corre(b, i, th) { for (; b; b = b.next?.block) yield* this.faz(b, i, th); },
  *faz(b, i, th) {
    const R = this.R, f = k => fld(b, k), n = k => this.nv(b, k, i), t = k => this.tv(b, k, i), dentro = k => this.corre(ent(b, k), i, th); if (b.type.startsWith('ia_')) { yield* IA.faz(b, i); return; } if (b.type.startsWith('d_')) { yield* Dupla.faz(b, i); return; }
    switch (b.type) {
      case 'variables_set': R.va[f('VAR')] = this.v(b, 'VALUE', i); return; case 'math_change': R.va[f('VAR')] = num_(R.va[f('VAR')]) + n('DELTA'); return; case 'p_vmo': if (!R.mon.includes(f('VAR'))) R.mon.push(f('VAR')); return; case 'p_ves': R.mon = R.mon.filter(x => x !== f('VAR')); return;
      case 'p_esp': yield* this.espera(n('S')); return; case 'p_semp': for (;;) { yield* dentro('DO'); yield; } case 'repetir': for (let k = Math.round(n('N')); k > 0; k--) { yield* dentro('DO'); yield; } return; case 'p_ate': while (!this.sim_(b, 'C', i)) { yield* dentro('DO'); yield; } return; case 'enquanto': while (this.sim_(b, 'C', i)) { yield* dentro('DO'); yield; } return; case 'p_espa': while (!this.sim_(b, 'C', i)) yield; return;
      case 'se': if (this.sim_(b, 'C', i)) yield* dentro('DO'); return; case 'senao': yield* dentro(this.sim_(b, 'C', i) ? 'DO' : 'EL'); return;
      case 'p_para': { const q = f('Q'); if (q === 't') { setTimeout(() => sim && para(), 0); R.vivo = false; yield; } else if (q === 'e') { th.fim = true; yield; } else for (const x of R.th) if (x.i === i && x !== th) x.fim = true; return; }
      case 'p_envia': case 'p_enviae': { const m = String(f('M')).trim().toLowerCase(), l = this.dispara(x => x.type === 'p_msg' && String(fld(x, 'M')).trim().toLowerCase() === m); if (b.type === 'p_enviae') while (l.some(x => !x.fim && x !== th)) yield; return; }
      case 'p_cria': { const o = f('A') === '.' ? i : R.inst.find(j => j.m.id === f('A')); if (!o || R.inst.length > 200) return; const c = { ...o, ef: { ...o.ef }, can: { ...o.can }, fala: null, clone: true }; R.inst.splice(R.inst.indexOf(o), 0, c); this.dispara(x => x.type === 'p_clo', c); return; }
      case 'p_apag': if (i.clone) { R.inst = R.inst.filter(j => j !== i); for (const x of R.th) if (x.i === i) x.fim = true; yield; } return;
      case 'p_mova': { const a = i.d * Math.PI / 180, k = n('N'); this.anda(i, i.x + Math.sin(a) * k, i.y + Math.cos(a) * k); return; } case 'p_gd': i.d = angulo(i.d + n('N')); return; case 'p_ge': i.d = angulo(i.d - n('N')); return; case 'p_dir': i.d = angulo(n('N')); return;
      case 'p_xy': this.anda(i, n('X'), n('Y')); return; case 'p_pol': { const a = n('A') * Math.PI / 180, r = n('R'); this.anda(i, Math.cos(a) * r, Math.sin(a) * r); return; } case 'p_vai': { const q = this.alvo(f('A'), i); if (q) this.anda(i, ...q); return; } case 'p_apo': { const q = this.alvo(f('A'), i); if (q && Math.hypot(q[0] - i.x, q[1] - i.y) > .5) i.d = angulo(Math.atan2(q[0] - i.x, q[1] - i.y) * 180 / Math.PI); return; }
      case 'p_des': { const s = n('S'), x = n('X'), y = n('Y'), a = i.x, c = i.y, t0 = R.t; while (R.t - t0 < s && !R.sinc) { const k = (R.t - t0) / s; this.anda(i, a + (x - a) * k, c + (y - c) * k); yield; } this.anda(i, x, y); return; }
      case 'p_mx': this.anda(i, i.x + n('N'), i.y); return; case 'p_sx': this.anda(i, n('N'), i.y); return; case 'p_my': this.anda(i, i.x, i.y + n('N')); return; case 'p_sy': this.anda(i, i.x, n('N')); return; case 'p_rot': i.r = f('R'); return;
      case 'p_borda': { const [w, h] = this.meia(i), a = i.d * Math.PI / 180; let dx = Math.sin(a), dy = Math.cos(a), m = false; if (i.x + w > LP && dx > 0 || i.x - w < -LP && dx < 0) { dx = -dx; m = true; } if (i.y + h > AP_ && dy > 0 || i.y - h < -AP_ && dy < 0) { dy = -dy; m = true; } if (m) { i.d = angulo(Math.round(Math.atan2(dx, dy) * 1800 / Math.PI) / 10); this.anda(i, w < LP ? lim(i.x, w - LP, LP - w) : i.x, h < AP_ ? lim(i.y, h - AP_, AP_ - h) : i.y); } return; }
      case 'p_diga': case 'p_pensa': { const s = t('V'); i.fala = s ? { t: s, p: b.type === 'p_pensa' } : null; return; } case 'p_digas': { const q = i.fala = { t: t('V') }; yield* this.espera(n('S')); if (i.fala === q) i.fala = null; return; }
      case 'p_fan': i.fi = lim(+f('F') || 0, 0, i.m.fa.length - 1); return; case 'p_fann': { const q = i.m.fa.length; i.fi = ((Math.round(n('N')) - 1) % q + q) % q; return; } case 'p_pfan': i.fi = (i.fi + 1) % i.m.fa.length; return; case 'p_fun': R.fi = lim(+f('F') || 0, 0, P.palco.fu.length - 1); return; case 'p_pfun': R.fi = (R.fi + 1) % P.palco.fu.length; return;
      case 'p_mt': i.t = lim(i.t + n('N'), 5, 500); return; case 'p_st': i.t = lim(n('N'), 5, 500); return; case 'p_mef': i.ef[f('E')] += n('N'); return; case 'p_sef': i.ef[f('E')] = n('N'); return; case 'p_lef': i.ef = { cor: 0, fan: 0, bri: 0 }; return; case 'p_mos': i.v = true; return; case 'p_esc': i.v = false; return;
      case 'p_fre': R.inst = R.inst.filter(j => j !== i); if (f('F') === 'f') R.inst.push(i); else R.inst.unshift(i); return;
      case 'p_som': this.efeito(f('S')); return; case 'p_nota': { const s = n('S'); this.nota(+f('N'), 0, s, .12); yield* this.espera(s); return; }
      case 'p_zcr': R.cro = 0; return; case 'p_perg': { let ok = false; while (R.perg) yield; R.perg = true; i.fala = i.v ? { t: t('V') } : null; this.abre(t('V'), r => { ok = true; R.resp = r; }); while (!ok) yield; R.perg = false; i.fala = null; return; }
      case 'p_clim': { const g = R.pen.getContext('2d'); g.clearRect(0, 0, 480, 360); return; } case 'p_car': this.bicho(R.pen.getContext('2d'), i); return; case 'p_cba': i.can.on = true; this.risca(i, i.x, i.y, i.x, i.y); return; case 'p_cle': i.can.on = false; return; case 'p_cco': i.can.cor = f('C') || '#000000'; return; case 'p_ces': i.can.esp = lim(n('N'), 1, 100); return;
    }
    const q = this.placa(); if (!q) return; const cor = k => EN['NeoPixelColors.' + f(k)] || 0;
    switch (b.type) {
      case 'led': case 'dig_esc': q.liga(f('P'), +f('V')); return; case 'led_brilho': case 'ana_esc': q.pwm(f('P'), n('V')); return; case 'servo': q.servo(f('P'), n('V')); return; case 'led_rgb': ['R', 'G', 'B'].forEach((k, j) => q.liga(f(k), +String(f('C'))[j])); return;
      case 'ponte': case 'ponte_p': { const v = b.type === 'ponte' ? lim(n('V'), -100, 100) : 0; q.pwm(f('A'), Math.max(0, v)); q.pwm(f('B'), Math.max(0, -v)); return; }
      case 'nota_a': { q.tom(f('P'), +f('N')); yield* this.espera(n('T') / 1000); q.tom(f('P'), 0); return; } case 'nota': { q.nota(+f('N')); yield* this.espera(n('T') / 1000); q.nota(0); return; }
      case 'icone': q.tela(imagem(ICO[f('I')] || '0')); return; case 'seta': q.tela(imagem(SETA[f('I')] || '0')); return; case 'limpa_t': q.tela(Array(25).fill(0)); return; case 'desenho': q.tela(Array.from({ length: 25 }, (_, k) => { const v = f('L' + (k / 5 | 0) + k % 5); return v === true || v === 'TRUE' ? 255 : 0; })); return;
      case 'numero_t': case 'texto_t': { const s = t('V'); if (sim?.ptx === s && sim.pfib && !sim.pfib.fim) return; if (sim) sim.ptx = s; q.escreve(s); return; } case 'barras': q.barras(n('V'), n('M')); return;
      case 'lcd': q.lcdEsc(n('X'), +f('Y'), t('V')); return; case 'lcd_l': q.lcdLimpa(); return;
      case 'rb_motor': q.motor(EN['robotbit.Motors.' + f('M')], n('V')); return; case 'rb_dois': q.motor(EN['robotbit.Motors.' + f('M')], n('V')); q.motor(EN['robotbit.Motors.' + f('N')], n('W')); return; case 'rb_para': q.motores0(); return;
      case 'rb_servo': q.servoR(+f('S').slice(1), n('V')); return; case 'rb_cor': q.rgb(-1, cor('C')); return; case 'rb_px': q.rgb(+f('I') - 1, cor('C')); return;
    }
  },
  // ---------- sons do palco ----------
  nota(f, em, dur, vol = .1, tp = 'triangle', ate) { if (!au || mudo) return; const t = au.currentTime + em, o = au.createOscillator(), g = au.createGain(); o.type = tp; o.frequency.setValueAtTime(f, t); if (ate) o.frequency.exponentialRampToValueAtTime(ate, t + dur); g.gain.setValueAtTime(vol, t); g.gain.setValueAtTime(vol, t + dur * .6); g.gain.linearRampToValueAtTime(0, t + dur); o.connect(g).connect(au.destination); o.start(t); o.stop(t + dur + .02); },
  efeito(s) { const n = (...a) => this.nota(...a); ({ pop: () => n(300, 0, .09, .2, 'sine', 900), moeda: () => { n(988, 0, .08, .1, 'square'); n(1319, .08, .25, .1, 'square'); }, pulo: () => n(220, 0, .2, .12, 'square', 700), laser: () => n(1400, 0, .22, .1, 'sawtooth', 160), bate: () => n(140, 0, .2, .3, 'sine', 45), certo: () => { n(523, 0, .12); n(784, .12, .25); }, erro: () => { n(220, 0, .18, .12, 'sawtooth'); n(165, .18, .32, .12, 'sawtooth'); }, vitoria: () => [523, 659, 784, 1047].forEach((f, k) => n(f, k * .13, k === 3 ? .45 : .14)) }[s] || (() => { }))(); },
  abre(q, cb) { this.cb = cb; $('ppq').textContent = q; $('ppi').value = ''; $('pperg').hidden = false; $('ppi').focus(); }, fecha() { $('pperg').hidden = true; this.cb = null; }
};

// ---------- blocos e painéis ----------
const reduz = (arq, max) => new Promise((ok, ko) => { const u = URL.createObjectURL(arq), m = new Image(); m.onload = () => { const k = Math.min(1, max / Math.max(m.naturalWidth, m.naturalHeight)), c = Object.assign(document.createElement('canvas'), { width: Math.max(1, Math.round(m.naturalWidth * k)), height: Math.max(1, Math.round(m.naturalHeight * k)) }); c.getContext('2d').drawImage(m, 0, 0, c.width, c.height); URL.revokeObjectURL(u); let s = c.toDataURL('image/webp', .86); if (s.length > 590000) s = c.toDataURL('image/jpeg', .7); ok(s); }; m.onerror = () => { URL.revokeObjectURL(u); ko(Error()); }; m.src = u; });
Object.assign(Palco, {
  define() {
    if (this.feito) return; this.feito = true; const B = Blockly;
    for (const [tp, [cat, msg, args, forma]] of Object.entries(PB)) B.Blocks[tp] = { init() {
      const j = { message0: msg, args0: args.map(a => !a ? { type: 'input_dummy' } : a.o ? { type: 'field_dropdown', name: a.k, options: typeof a.o === 'function' ? [['-', '-']] : a.o } : a.s ? { type: 'input_statement', name: a.k } : a.b ? { type: 'input_value', name: a.k, check: 'Boolean' } : a.va ? { type: 'field_variable', name: 'VAR' } : a.co ? { type: 'field_colour', name: a.k, colour: a.co, colourOptions: CORP, columns: 6 } : 't' in a ? { type: 'field_input', name: a.k, text: a.t } : { type: 'input_value', name: a.k }), colour: CATP[cat], inputsInline: true };
      if (forma === 's' || forma === 'f') { j.previousStatement = null; if (forma === 's') j.nextStatement = null; } else if (forma !== 'h') j.output = forma === 'b' ? 'Boolean' : forma === 'n' ? 'Number' : 'String';
      const dy = args.find(a => a && typeof a.o === 'function'); this.jsonInit(j);
      if (dy) { const f0 = this.getField(dy.k), inp = f0.getParentInput(), k = inp.fieldRow.indexOf(f0); inp.removeField(dy.k); inp.insertFieldAt(k, new B.FieldDropdown(dy.o), dy.k); } // a lista acompanha os personagens do projeto
      if (forma === 'h') this.hat = 'cap';
    } };
  },
  caixa(fam, rb) {
    const cats = {}, poe = (c, tp, args, campos) => { const inputs = {}; for (const a of args) if (a && 'e' in a) inputs[a.k] = { shadow: typeof a.e === 'string' ? { type: 'txt', fields: { T: a.e } } : { type: 'num', fields: { N: a.e } } }; (cats[c] ??= []).push({ kind: 'block', type: tp, inputs, ...(campos && { fields: campos }) }); };
    for (const [tp, d] of Object.entries(PB)) if (d[0] !== 'Variáveis' && (!d[4] || d[4] === fam)) poe(d[0], tp, d[2]);
    for (const c in PBL) for (const tp of PBL[c]) { const fm = BL[tp][0]; if (fm === 'ard' && fam !== 'ard' || fm === 'mb' && fam !== 'mb' || fm === 'rbit' && !rb) continue; poe(c, tp, BL[tp][3], Blocos.campos(tp, fam)); }
    return { kind: 'categoryToolbox', contents: Object.keys(CATP).filter(c => cats[c] || c === 'Variáveis').map(c => c === 'Variáveis' ? { kind: 'category', name: c, colour: CATP[c], custom: 'PVAR' } : { kind: 'category', name: c, colour: CATP[c], contents: c === 'Inteligência artificial' ? [{ kind: 'button', text: 'Treinar minha IA', callbackkey: 'treinaIA' }, ...cats[c]] : cats[c] }) };
  },
  blocos(forca) { // abre os blocos do personagem escolhido
    if (!P.palco.on) return; const c = eu(), f = familia(), rb = placa()?.t === 'rbit', ch = f + rb; this.sel = c.id; $('pqn').innerHTML = `<img src="${figSrc(c.fa[c.fi].s)}" alt=""> Blocos de <b>${esc(c.n)}</b>`;
    if (!Blocos.ok()) { $('pb').innerHTML = '<p style="padding:16px">O editor de blocos não carregou. Confira a internet e recarregue a página.</p>'; return; }
    Blocos.define(); this.define(); if (Blocos.fam !== f) Blocos.fam = f;
    if (!this.ws) {
      this.ws = Blockly.inject($('pb'), { ...Blocos.opcoes(), toolbox: this.caixa(f, rb) }); this.ch = ch; this.ws.registerButtonCallback('treinaIA', () => IA.treina()); this.ws.registerToolboxCategoryCallback('PVAR', ws => { const l = Blockly.Variables.flyoutCategory(ws); if (ws.getAllVariables().length) { const v = ws.getAllVariables().at(-1); for (const t of ['p_vmo', 'p_ves']) { const e = Blockly.utils.xml.textToDom(`<block type="${t}" gap="12"></block>`), q = Blockly.utils.xml.createElement('field'); q.setAttribute('name', 'VAR'); q.setAttribute('id', v.getId()); q.textContent = v.name; e.append(q); l.push(e); } } return l; });
      this.ws.addChangeListener(ev => { if (ev.isUiEvent || this.mudo || ev.type === 'finished_loading') return; clearTimeout(this.tm); this.tm = setTimeout(() => this.salva(), 120); }); Mochila.prende(this.ws);
    } else if (this.ch !== ch) { this.ws.updateToolbox(this.caixa(f, rb)); this.ch = ch; }
    if (!forca && this.aberto === c.b) return; this.recolhe(); this.mudo = true; this.dono = c; this.aberto = c.b;
    try { this.ws.clear(); Blockly.serialization.workspaces.load({ ...c.b, variables: P.palco.vars.map(v => ({ ...v })) }, this.ws); } catch (e) { console.error(e); avisoApp('Alguns blocos não puderam ser abertos.'); }
    const d = this.dono; setTimeout(() => { if (this.dono !== d) return; this.mudo = false; this.ws.clearUndo(); if (this.s0) this.ws.scroll(...this.s0); else this.s0 = [this.ws.scrollX, this.ws.scrollY]; Blocos.fam = familia(); Blockly.svgResize(this.ws); }, 150); Blockly.svgResize(this.ws);
  },
  recolhe() { if (this.ws) { Blockly.hideChaff?.(); this.ws.getToolbox()?.clearSelection?.(); } }, // fecha a lista de blocos aberta
  salva() { clearTimeout(this.tm); this.tm = 0; if (!this.ws || this.mudo || !this.dono || !P.palco.per.includes(this.dono)) return; if (sim && this.R) para(); this.solta(); const j = Blockly.serialization.workspaces.save(this.ws), v = j.variables || []; delete j.variables; this.dono.b = this.aberto = j; const usa = JSON.stringify(P.palco.per.filter(c => c !== this.dono).map(c => c.b)); P.palco.vars = [...v.map(({ id, name }) => ({ id, name })), ...P.palco.vars.filter(o => !v.some(q => q.id === o.id) && usa.includes(JSON.stringify(o.id)))]; guarda(); this.teclas(); },
  ajusta() { if (this.ws && P.palco.on) Blockly.svgResize(this.ws); },
  // ---------- visão ----------
  visao(forca) {
    const on = P.palco.on, era = this.on; this.on = on; document.body.classList.toggle('pco', on); $('vci').setAttribute('aria-pressed', !on); $('vpa').setAttribute('aria-pressed', on); $('palcoA').hidden = $('pper').hidden = $('pblk').hidden = !on; if (!on && document.body.classList.contains('pgr')) this.grande(false);
    if (on) { if (!this.pa) this.aba(innerWidth > 1040 ? 'pper' : 'pblk'); this.pinta(); this.paineis(); this.blocos(forca); this.teclas(); } if (era !== on) { Blockly_esconde(); requestAnimationFrame(() => { enquadra(); this.ajusta(); }); }
  },
  troca(on) { if (P.palco.on === on) return; if (sim) para(); if (this.tm) this.salva(); if (Blocos.tm) Blocos.salva(); this.solta(); P.palco.on = on; edF = null; this.visao(true); editor(true); guarda(); },
  aba(a) { this.pa = a; document.body.dataset.pa = a; for (const q of $('pab').children) q.setAttribute('aria-selected', q.dataset.p === a); if (a === 'desk') requestAnimationFrame(enquadra); if (a === 'pblk') this.ajusta(); },
  grande(v) { document.body.classList.toggle('pgr', v); $('pgra').textContent = v ? 'Reduzir' : 'Tela cheia'; },
  pistas() { const s = JSON.stringify(P.palco.per.map(c => c.b)), g = k => s.includes('"p_gesto"') && s.includes(`"G":"${k}"`); return s.replace(/"S":"/g, '"S":"input.') + (g('s') ? ' Shake' : '') + (g('e') || g('d') ? ' Dimension.X' : ''); }, // quais controles do ambiente mostrar
  usaPlaca() { const s = JSON.stringify(P.palco.per.map(c => c.b)); return [...PBL.Placa, ...PBL.Robotbit, 'p_bot', 'p_gesto'].some(t => s.includes(`"type":"${t}"`)); },
  teclas() { const s = JSON.stringify(P.palco.per.map(c => c.b)), u = TECP.slice(0, 5).filter(t => s.includes(`"K":"${t[1]}"`) && /"p_tec/.test(s)); $('ptec').innerHTML = u.map(([n, k]) => `<button type="button" data-tec="${k}" aria-label="${n}">${{ ' ': 'espaço', arrowup: '↑', arrowdown: '↓', arrowleft: '←', arrowright: '→' }[k]}</button>`).join(''); },
  paineis() {
    const c = eu(), pal = P.palco; this.sel = c.id;
    $('pl').innerHTML = pal.per.map(q => `<button type="button" data-per="${q.id}" aria-pressed="${q === c}"><img src="${figSrc(q.fa[q.fi].s)}" alt=""><span>${esc(q.n)}</span></button>`).join('') + '<button type="button" class="mais" data-mais="per"><b>+</b><span>Novo</span></button>';
    $('pfa').innerHTML = c.fa.map((f, i) => `<button type="button" data-fan="${i}" aria-pressed="${i === c.fi}" title="${esc(f.n)}"><img loading="lazy" src="${figSrc(f.s)}" alt="${esc(f.n)}"><i>${i + 1}</i></button>`).join('') + '<button type="button" class="mais" data-mais="fan" aria-label="Adicionar fantasia"><b>+</b></button>';
    $('pfu').innerHTML = pal.fu.map((f, i) => `<button type="button" data-fun="${i}" aria-pressed="${i === pal.fi}" title="${esc(f.n)}"><img src="${figSrc(f.s, true)}" alt="${esc(f.n)}"><i>${i + 1}</i></button>`).join('') + '<button type="button" class="mais" data-mais="fun" aria-label="Adicionar cenário"><b>+</b></button>';
    $('pnome').value = c.n; $('pcx').value = Math.round(c.x); $('pcy').value = Math.round(c.y); $('pct').value = Math.round(c.t); $('pcv_').checked = c.v; $('pdel').disabled = pal.per.length < 2; $('pfdel').disabled = c.fa.length < 2; $('pudel').disabled = pal.fu.length < 2;
  },
  chegou() { clearTimeout(this.tch); this.tch = setTimeout(() => { for (const m of document.querySelectorAll('img[data-f]')) if (m.dataset.v) m.src = figSrc(m.dataset.f, m.dataset.c === '1'); if (P.palco.on) { if (!document.activeElement?.matches?.('#pper input')) this.paineis(); this.pinta(); } }, 60); }, // um pacote de imagens terminou de baixar
  mudou(bl) { this.solta(); this.paineis(); this.pinta(); if (bl) this.blocos(true); guarda(); },
  escolheDe(q, gr = 'Todos') { // biblioteca de personagens, fantasias ou cenários
    this.quer = q; $('dbh').textContent = { per: 'Escolher personagem', fan: 'Adicionar fantasia', fun: 'Escolher cenário' }[q]; const im = (v, s, n, c) => `<button type="button" data-lib="${v}"><img src="${VAZIA}" data-f="${s}" data-c="${c ? 1 : 0}" alt=""><span>${n}</span></button>`;
    const GF = ['Todos', 'Matemática', 'Lugares', 'Jogos do Zippzy'], gc = (k, v) => v[2] || (k.startsWith('kc_') ? 'Jogos do Zippzy' : 'Lugares'); $('dbgrp').innerHTML = (q === 'fun' ? GF : GRUPOS).map(g => `<button type="button" data-g="${g}" aria-pressed="${g === gr}">${g}</button>`).join(''); const PE = Object.entries(PERS).filter(([, v]) => gr === 'Todos' || v.g === gr); $('dbl').className = q === 'fun' ? 'largo' : ''; $('dbl').innerHTML = q === 'fun' ? Object.entries(CENA).filter(([k, v]) => gr === 'Todos' || gc(k, v) === gr).map(([k, v]) => im(k, k, v[0], true)).join('') : q === 'per' ? PE.map(([k, v]) => im(k, k + '/' + (/^(nuvem|planta|lampada|robo|carro|foguete|led|alien)$/.test(k) ? 1 : 0), v.n)).join('') : PE.flatMap(([k, v]) => v.c.map((c, i) => im(k + '/' + i, k + '/' + i, v.n === 'Robô' || v.c.length > 1 ? `${v.n}: ${c[0]}` : v.n))).join(''); $('dbm').textContent = ''; if (!$('dbib').open) $('dbib').showModal(); $('dbib').scrollTop = 0;
    this.vig?.disconnect(); this.vig = new IntersectionObserver(l => { for (const e of l) if (e.isIntersecting) { const m = e.target; this.vig.unobserve(m); m.dataset.v = 1; m.src = figSrc(m.dataset.f, m.dataset.c === '1'); } }, { root: $('dbib'), rootMargin: '150px' }); for (const m of $('dbl').querySelectorAll('img')) this.vig.observe(m);
  },
  poe(s, n) {
    const q = this.quer; if (q === 'per' && P.palco.per.length >= PALMAX) { $('dbm').textContent = `O limite é de ${PALMAX} personagens.`; return; } antes(1); if (q === 'per') { const k = P.palco.per.length, nm = m => { let x = m, i = 2; while (P.palco.per.some(c => c.n === x)) x = m + ' ' + i++; return x; }; let c; if (s.startsWith('data:')) { c = novoPer('robo', 0, 0, nm(n)); c.fa = [{ n, s }]; } else c = novoPer(s, 0, 0, nm(PERS[s].n)); c.x = (k * 70 + 60) % 300 - 150 + 90 * (k % 2); c.y = (k * 50) % 160 - 80; P.palco.per.push(c); this.sel = c.id; }
    else if (q === 'fan') { const c = eu(); if (c.fa.length < FAMAX) { c.fa.push({ n, s }); c.fi = c.fa.length - 1; } } else if (P.palco.fu.length < FAMAX) { P.palco.fu.push({ n, s }); P.palco.fi = P.palco.fu.length - 1; }
    $('dbib').close(); this.mudou(q === 'per');
  },
  liga() {
    $('vci').onclick = () => this.troca(false); $('vpa').onclick = () => this.troca(true); $('ppg').onclick = () => { if (sim) para(); roda(); }; $('pps').onclick = () => { if (sim) para(); else this.solta(); }; $('pam').onclick = () => { $('pam').textContent = document.body.classList.toggle('pam') ? 'Ver o palco' : 'Ampliar'; this.ajusta(); }; $('pgra').onclick = () => this.grande(!document.body.classList.contains('pgr')); $('pab').onclick = e => { const q = e.target.closest('[data-p]'); if (q) this.aba(q.dataset.p); };
    $('pper').onclick = e => {
      const q = e.target.closest('button'), d = q?.dataset; if (!d) return; if (this.tm) this.salva(); const c = eu();
      if (d.mais) this.escolheDe(d.mais); else if (d.per) { this.sel = d.per; this.paineis(); this.pinta(); this.blocos(); } else if (d.fan) { antes(1); c.fi = +d.fan; this.mudou(); this.blocos(); } else if (d.fun) { antes(1); P.palco.fi = +d.fun; this.mudou(); }
      else if (q.id === 'pdup') { if (P.palco.per.length >= PALMAX) return; antes(1); const n = JSON.parse(JSON.stringify(c)); n.id = novoPer('robo').id; let k = 2; const base = c.n.replace(/ \d+$/, ''); while (P.palco.per.some(x => x.n === base + ' ' + k)) k++; n.n = base + ' ' + k; n.x += 40; P.palco.per.push(n); this.sel = n.id; this.mudou(true); }
      else if (q.id === 'pdel') { antes(1); const k = P.palco.per.indexOf(c); P.palco.per.splice(k, 1); this.sel = P.palco.per[Math.max(0, k - 1)].id; this.mudou(true); } else if (q.id === 'pfdel') { antes(1); c.fa.splice(c.fi, 1); c.fi = Math.max(0, c.fi - 1); this.mudou(true); } else if (q.id === 'pudel') { antes(1); P.palco.fu.splice(P.palco.fi, 1); P.palco.fi = Math.max(0, P.palco.fi - 1); this.mudou(true); }
    };
    $('pnome').onchange = e => { antes(1); eu().n = e.target.value.trim().slice(0, 24) || 'Personagem'; this.mudou(true); }; for (const [i, k, a, z] of [['pcx', 'x', -240, 240], ['pcy', 'y', -180, 180], ['pct', 't', 5, 500]]) $(i).onchange = e => { antes(1); eu()[k] = lim(num_(e.target.value), a, z); this.mudou(); }; $('pcv_').onchange = e => { antes(1); eu().v = e.target.checked; this.mudou(); };
    $('dbgrp').onclick = e => { const g = e.target.dataset.g; if (g) this.escolheDe(this.quer, g); };
    $('dbl').onclick = e => { const q = e.target.closest('[data-lib]'); if (!q) return; const s = q.dataset.lib; this.poe(s, this.quer === 'fun' ? CENA[s][0] : this.quer === 'fan' ? (([k, i]) => PERS[k].c[i][0])(s.split('/')) : PERS[s].n); };
    $('dbf').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; try { this.poe(await reduz(f, this.quer === 'fun' ? 960 : 360), f.name.replace(/\.\w+$/, '').slice(0, 24) || 'imagem'); } catch { $('dbm').textContent = 'Não consegui abrir esta imagem. Use PNG, JPG ou WebP.'; } };
    const cv_ = $('pcv'), pos = e => { const r = cv_.getBoundingClientRect(); return [lim((e.clientX - r.left) / r.width * 480 - LP, -LP, LP), lim(AP_ - (e.clientY - r.top) / r.height * 360, -AP_, AP_)]; }; let arr = null;
    cv_.onpointerdown = e => {
      const [x, y] = pos(e), L = this.lista(); cv_.setPointerCapture(e.pointerId); cv_.focus({ preventScroll: true }); const i = [...L].reverse().find(i => i.v && this.sobre(i, x, y));
      if (this.R?.vivo) { Object.assign(this.R, { mx: x, my: y, md: true }); if (i) this.dispara((b, k) => b.type === 'p_clique' && k === i, i); return; }
      if (i) { if (this.tm) this.salva(); const era = this.sel; this.sel = i.m.id; if (this.R) this.solta(); arr = { c: i.m, dx: i.m.x - x, dy: i.m.y - y, x, y }; if (era !== this.sel) { this.paineis(); this.blocos(); } this.pinta(); }
    };
    cv_.onpointermove = e => { const [x, y] = pos(e); $('pxy').textContent = `x ${Math.round(x)}  y ${Math.round(y)}`; if (this.R?.vivo) { this.R.mx = x; this.R.my = y; return; } if (!arr) return; if (!arr.foi) { if (Math.hypot(x - arr.x, y - arr.y) < 3) return; arr.foi = true; antes(1); } arr.c.x = Math.round(lim(x + arr.dx, -LP, LP)); arr.c.y = Math.round(lim(y + arr.dy, -AP_, AP_)); $('pcx').value = arr.c.x; $('pcy').value = arr.c.y; this.pinta(); };
    cv_.onpointerup = cv_.onpointercancel = () => { if (this.R) this.R.md = false; if (arr?.foi) guarda(); arr = null; };
    const tec = (k, on) => { const R = this.R; if (!R?.vivo) return; if (on) { const novo = !R.tec.has(k); R.tec.add(k); if (novo) this.dispara(b => b.type === 'p_tecla' && (fld(b, 'K') === k || fld(b, 'K') === '*')); } else R.tec.delete(k); };
    addEventListener('keydown', e => { if (!this.R?.vivo || e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('input,textarea,select,dialog')) return; const k = e.key.toLowerCase(); if (k === ' ' || k.startsWith('arrow') || k === 'enter') { e.preventDefault(); e.stopPropagation(); } tec(k, true); }, true); addEventListener('keyup', e => tec(e.key.toLowerCase(), false), true); addEventListener('blur', () => this.R?.tec.clear());
    for (const [ev, on] of [['pointerdown', true], ['pointerup', false], ['pointercancel', false], ['lostpointercapture', false]]) $('ptec').addEventListener(ev, e => { const q = e.target.closest('[data-tec]'); if (!q) return; if (on) { e.preventDefault(); q.setPointerCapture(e.pointerId); } tec(q.dataset.tec, on); });
    $('pperg').onsubmit = e => { e.preventDefault(); const f = this.cb, v = $('ppi').value; this.fecha(); f?.(v); }; new ResizeObserver(() => this.ajusta()).observe($('pblk')); document.fonts?.ready.then(() => this.pinta());
  }
});
const CORP = ['#ffffff', '#c9d6ea', '#7d879b', '#17181a', '#c8201c', '#ff6f91', '#ff9a1f', '#ffd23f', '#1f9d5a', '#7cc768', '#1456c4', '#2f7bff', '#8fc0ff', '#7df0ff', '#7b4bc4', '#b0408a', '#9a6538', '#f0c39c'];
const Blockly_esconde = () => { if (typeof Blockly !== 'undefined') Blockly.hideChaff?.(); };
