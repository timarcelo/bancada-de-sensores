// micro:bit: blocos de Plotagem (LED por LED) e de Jogos, iguais aos do MakeCode, e a simulação deles.
'use strict';
const V2 = (k, vn) => ({ k, va: 1, vn }), XYP = [E_('X', 0), E_('Y', 0)];
const PROPS = [['x', 'X'], ['y', 'Y'], ['direção', 'Direction'], ['brilho', 'Brightness'], ['piscar', 'Blink']];
const BLJ = {
  pl_liga: ['mb', 'Plotagem', 'ligar o LED x: %1 y: %2', XYP, 's'], pl_desl: ['mb', 'Plotagem', 'desligar o LED x: %1 y: %2', XYP, 's'], pl_troca: ['mb', 'Plotagem', 'inverter o LED x: %1 y: %2', XYP, 's'],
  pl_bri: ['mb', 'Plotagem', 'ligar o LED x: %1 y: %2 com brilho %3', [...XYP, E_('V', 128)], 's'], pl_ponto: ['mb', 'Plotagem', 'LED x: %1 y: %2 está ligado?', XYP, 'b'], pl_lbri: ['mb', 'Plotagem', 'brilho do LED x: %1 y: %2', XYP, 'n'], pl_tudo: ['mb', 'Plotagem', 'mudar o brilho da tela para %1', [E_('V', 255)], 's'],
  jg_cria: ['mb', 'Jogos', 'criar %1 em x: %2 y: %3', [V2('VAR', 'personagem'), E_('X', 2), E_('Y', 2)], 's'], jg_move: ['mb', 'Jogos', 'mover %1 em %2', [V2('VAR', 'personagem'), E_('N', 1)], 's'],
  jg_gira: ['mb', 'Jogos', 'girar %1 para a %2 em %3 °', [V2('VAR', 'personagem'), D('D', [['direita', 'Right'], ['esquerda', 'Left']]), E_('N', 45)], 's'], jg_borda: ['mb', 'Jogos', 'se %1 tocar na borda, voltar', [V2('VAR', 'personagem')], 's'],
  jg_soma: ['mb', 'Jogos', 'somar %3 em %2 de %1', [V2('VAR', 'personagem'), D('P', PROPS), E_('N', 1)], 's'], jg_muda: ['mb', 'Jogos', 'mudar %2 de %1 para %3', [V2('VAR', 'personagem'), D('P', PROPS), E_('N', 0)], 's'], jg_val: ['mb', 'Jogos', '%2 de %1', [V2('VAR', 'personagem'), D('P', PROPS)], 'n'],
  jg_toca: ['mb', 'Jogos', '%1 está tocando em %2 ?', [V2('VAR', 'personagem'), V2('OUT', 'inimigo')], 'b'], jg_tborda: ['mb', 'Jogos', '%1 está tocando na borda?', [V2('VAR', 'personagem')], 'b'], jg_apaga: ['mb', 'Jogos', 'apagar %1 do jogo', [V2('VAR', 'personagem')], 's'],
  jg_ponto: ['mb', 'Jogos', 'somar %1 à pontuação', [E_('N', 1)], 's'], jg_pset: ['mb', 'Jogos', 'mudar a pontuação para %1', [E_('N', 0)], 's'], jg_pts: ['mb', 'Jogos', 'pontuação', [], 'n'],
  jg_vida: ['mb', 'Jogos', 'começar com %1 vidas', [E_('N', 3)], 's'], jg_mais: ['mb', 'Jogos', 'ganhar %1 vida', [E_('N', 1)], 's'], jg_tira: ['mb', 'Jogos', 'perder %1 vida', [E_('N', 1)], 's'],
  jg_cont: ['mb', 'Jogos', 'começar contagem de %1 ms', [E_('T', 10000)], 's'], jg_fim: ['mb', 'Jogos', 'fim de jogo', [], 's'], jg_acab: ['mb', 'Jogos', 'o jogo acabou?', [], 'b'],
  np_c: ['rbit', 'NeoPixel', 'todos os LEDs na cor %1', [{ k: 'C', co: '#ff0000' }], 's'], np_px: ['rbit', 'NeoPixel', 'LED %1 na cor %2', [D('I', opt(['1', '2', '3', '4'])), { k: 'C', co: '#00ff00' }], 's'],
  np_rgb: ['rbit', 'NeoPixel', 'todos os LEDs com vermelho %1 verde %2 azul %3', [E_('R', 255), E_('G', 0), E_('B', 128)], 's'], np_prgb: ['rbit', 'NeoPixel', 'LED %1 com vermelho %2 verde %3 azul %4', [E_('I', 1), E_('R', 255), E_('G', 0), E_('B', 128)], 's'],
  np_arco: ['rbit', 'NeoPixel', 'arco-íris nos 4 LEDs', [], 's'], np_hsl: ['rbit', 'NeoPixel', 'todos os LEDs na cor %1 ° do arco-íris', [E_('H', 120)], 's'], np_gira: ['rbit', 'NeoPixel', 'girar as cores em %1 LED', [E_('N', 1)], 's'], np_desl: ['rbit', 'NeoPixel', 'empurrar as cores em %1 LED', [E_('N', 1)], 's'],
  np_bri: ['rbit', 'NeoPixel', 'brilho dos LEDs em %1 (0 a 255)', [E_('V', 100)], 's'], np_barra: ['rbit', 'NeoPixel', 'gráfico nos 4 LEDs de %1 até %2', [E_('V', 50), E_('M', 100)], 's'], np_apaga: ['rbit', 'NeoPixel', 'apagar os LEDs', [], 's']
};
const CORNP = ['#ff0000', '#ff7a00', '#ffd23f', '#00ff00', '#00ffff', '#0000ff', '#7b4bc4', '#ff00ff', '#ff6f91', '#ffffff', '#404040', '#000000'];
BL.rb_cor[1] = BL.rb_px[1] = 'NeoPixel'; // as cores prontas ficam junto com as outras
Object.assign(BL, BLJ); { const c = { ...CATC }; for (const k in CATC) delete CATC[k]; for (const k in c) { CATC[k] = c[k]; if (k === 'Tela de LEDs') Object.assign(CATC, { Plotagem: '#0c5f8f', Jogos: '#17794a' }); if (k === 'Robotbit') CATC.NeoPixel = '#a02c8c'; } }

// ---------- tradução para o MakeCode ----------
const MBJ = {
  pl_liga: (b, e) => `led.plot(${e('X')}, ${e('Y')})`, pl_desl: (b, e) => `led.unplot(${e('X')}, ${e('Y')})`, pl_troca: (b, e) => `led.toggle(${e('X')}, ${e('Y')})`, pl_bri: (b, e) => `led.plotBrightness(${e('X')}, ${e('Y')}, ${e('V')})`, pl_ponto: (b, e) => `led.point(${e('X')}, ${e('Y')})`, pl_lbri: (b, e) => `led.pointBrightness(${e('X')}, ${e('Y')})`, pl_tudo: (b, e) => `led.setBrightness(${e('V')})`,
  jg_cria: (b, e, v) => `${v('VAR')} = game.createSprite(${e('X')}, ${e('Y')})`, jg_move: (b, e, v) => `${v('VAR')}.move(${e('N')})`, jg_gira: (b, e, v, f) => `${v('VAR')}.turn(Direction.${f('D')}, ${e('N')})`, jg_borda: (b, e, v) => `${v('VAR')}.ifOnEdgeBounce()`,
  jg_soma: (b, e, v, f) => `${v('VAR')}.change(LedSpriteProperty.${f('P')}, ${e('N')})`, jg_muda: (b, e, v, f) => `${v('VAR')}.set(LedSpriteProperty.${f('P')}, ${e('N')})`, jg_val: (b, e, v, f) => `${v('VAR')}.get(LedSpriteProperty.${f('P')})`, jg_toca: (b, e, v) => `${v('VAR')}.isTouching(${v('OUT')})`, jg_tborda: (b, e, v) => `${v('VAR')}.isTouchingEdge()`, jg_apaga: (b, e, v) => `${v('VAR')}.delete()`,
  jg_ponto: (b, e) => `game.addScore(${e('N')})`, jg_pset: (b, e) => `game.setScore(${e('N')})`, jg_pts: () => 'game.score()', jg_vida: (b, e) => `game.setLife(${e('N')})`, jg_mais: (b, e) => `game.addLife(${e('N')})`, jg_tira: (b, e) => `game.removeLife(${e('N')})`, jg_cont: (b, e) => `game.startCountdown(${e('T')})`, jg_fim: () => 'game.gameOver()', jg_acab: () => 'game.isGameOver()',
  np_c: (b, e, v, f) => `robotbit.rgb().showColor(${rgbMB(f('C'))})`, np_px: (b, e, v, f) => `robotbit.rgb().setPixelColor(${f('I') - 1}, ${rgbMB(f('C'))})\nrobotbit.rgb().show()`, np_rgb: (b, e) => `robotbit.rgb().showColor(neopixel.rgb(${e('R')}, ${e('G')}, ${e('B')}))`, np_prgb: (b, e) => `robotbit.rgb().setPixelColor(${e('I')} - 1, neopixel.rgb(${e('R')}, ${e('G')}, ${e('B')}))\nrobotbit.rgb().show()`,
  np_arco: () => 'robotbit.rgb().showRainbow(1, 360)', np_hsl: (b, e) => `robotbit.rgb().showColor(neopixel.hsl(${e('H')}, 99, 50))`, np_gira: (b, e) => `robotbit.rgb().rotate(${e('N')})\nrobotbit.rgb().show()`, np_desl: (b, e) => `robotbit.rgb().shift(${e('N')})\nrobotbit.rgb().show()`, np_bri: (b, e) => `robotbit.rgb().setBrightness(${e('V')})\nrobotbit.rgb().show()`, np_barra: (b, e) => `robotbit.rgb().showBarGraph(${e('V')}, ${e('M')})`, np_apaga: () => 'robotbit.rgb().clear()\nrobotbit.rgb().show()'
};
const rgbMB = c => { const n = parseInt(String(c || '#000000').slice(1), 16) || 0; return `neopixel.rgb(${n >> 16}, ${n >> 8 & 255}, ${n & 255})`; };
FITA.push('showBarGraph'); Fita.prototype.showBarGraph = function (v, h) { const n = this.n; if (h <= 0) { this.clear(); this.c[0] = 0xffff00; this.show(); return; } const k = Math.trunc(Math.abs(n_(v)) * n / h); for (let i = 0; i < n; i++) { const b = Math.trunc(i * 255 / (n - 1)); this.c[i] = k === 0 ? i ? 0 : 0x666600 : i <= k ? b << 16 | 255 - b : 0; } this.show(); };

// ---------- simulação ----------
class LedSprite {
  constructor(R, x, y) { this.R = R; this.x = lim(Math.trunc(n_(x)), 0, 4); this.y = lim(Math.trunc(n_(y)), 0, 4); this.d = 90; this.b = 255; this.k = 0; this.on = true; }
  dir(g) { let d = Math.floor(n_(g) / 45) % 8 * 45; if (d <= -180) d += 360; else if (d > 180) d -= 360; this.d = d; }
  move(n = 1) { n = Math.trunc(n_(n)); const a = this.d * Math.PI / 180; this.x = lim(this.x + Math.sign(Math.round(Math.sin(a) * 9)) * n, 0, 4); this.y = lim(this.y - Math.sign(Math.round(Math.cos(a) * 9)) * n, 0, 4); pintaJg(this.R); }
  turn(d, g) { this.dir(this.d + (d === 1 ? -g : +g)); } turnRight(g) { this.turn(0, g); } turnLeft(g) { this.turn(1, g); }
  get(p) { return [this.x, this.y, this.d, this.b, this.k][p]; } set(p, v) { v = Math.trunc(n_(v)); if (p === 0) this.x = lim(v, 0, 4); else if (p === 1) this.y = lim(v, 0, 4); else if (p === 2) this.dir(v); else if (p === 3) this.b = lim(v, 0, 255); else this.k = Math.max(0, v); pintaJg(this.R); } change(p, v) { this.set(p, this.get(p) + n_(v)); }
  isTouching(o) { return o instanceof LedSprite && this.on && o.on && this.x === o.x && this.y === o.y; } isTouchingEdge() { return this.x === 0 || this.x === 4 || this.y === 0 || this.y === 4; }
  ifOnEdgeBounce() { const a = this.d * Math.PI / 180; let dx = Math.sign(Math.round(Math.sin(a) * 9)), dy = -Math.sign(Math.round(Math.cos(a) * 9)), m = false; if (this.x === 4 && dx > 0 || this.x === 0 && dx < 0) { dx = -dx; m = true; } if (this.y === 4 && dy > 0 || this.y === 0 && dy < 0) { dy = -dy; m = true; } if (m) this.dir(Math.round(Math.atan2(dx, -dy) * 180 / Math.PI)); }
  delete() { this.on = false; this.R.jg.sp = this.R.jg.sp.filter(s => s !== this); pintaJg(this.R); } isDeleted() { return !this.on; } x_() { return this.x; }
}
const SPR = ['move', 'turn', 'turnRight', 'turnLeft', 'get', 'set', 'change', 'isTouching', 'isTouchingEdge', 'ifOnEdgeBounce', 'delete', 'isDeleted'];
const jogo = R => R.jg ??= { sp: [], s: 0, v: 3, fim: false }, telaJg = R => { const j = jogo(R); if (!j.tela) { j.tela = true; R.fibra(function* () { for (;;) { yield* R.pausa(30); if (j.fim) return; pintaJg(R); } }); } return j; };
const pintaJg = R => { const j = jogo(R); if (j.fim || !j.tela) return; const m = Array(25).fill(0); for (const s of j.sp) if (!s.k || Math.floor(R.now / 1000 / s.k) % 2 === 0) m[s.y * 5 + s.x] = Math.max(m[s.y * 5 + s.x], s.b); R.mx = m; };
const fimJg = function* (R) { const j = jogo(R); if (j.fim) { for (;;) yield* R.pausa(200); } j.fim = true; for (;;) { for (let k = 0; k < 4; k++) { R.mx = Array(25).fill(255); yield* R.pausa(250); R.mx = Array(25).fill(0); yield* R.pausa(150); } yield* R.escreve('GAME OVER  SCORE ' + j.s + ' ', 110); } };
const vidasJg = function* (R, n) { const j = jogo(R); j.v = Math.max(0, n); if (j.v <= 0) yield* fimJg(R); };
Object.assign(EN, { 'Direction.Right': 0, 'Direction.Left': 1, 'LedSpriteProperty.X': 0, 'LedSpriteProperty.Y': 1, 'LedSpriteProperty.Direction': 2, 'LedSpriteProperty.Brightness': 3, 'LedSpriteProperty.Blink': 4 });
Object.assign(M, {
  'led.pointBrightness': [2, 2, (R, x, y) => R.mx[(y | 0) * 5 + (x | 0)] || 0], 'game.createSprite': [2, 2, (R, x, y) => { const s = new LedSprite(R, x, y); telaJg(R).sp.push(s); pintaJg(R); return s; }],
  'game.addScore': [1, 1, (R, n) => { jogo(R).s += n_(n); }], 'game.setScore': [1, 1, (R, n) => { jogo(R).s = Math.max(0, n_(n)); }], 'game.score': [0, 0, R => jogo(R).s], 'game.life': [0, 0, R => jogo(R).v],
  'game.setLife': [1, 1, function* (R, n) { yield* vidasJg(R, n_(n)); }], 'game.addLife': [1, 1, function* (R, n) { yield* vidasJg(R, jogo(R).v + n_(n)); }], 'game.removeLife': [1, 1, function* (R, n) { yield* vidasJg(R, jogo(R).v - n_(n)); }],
  'game.startCountdown': [1, 1, (R, t) => { const ms = Math.max(500, n_(t)); telaJg(R); R.fibra(function* () { yield* R.pausa(ms); yield* fimJg(R); }); }], 'game.gameOver': [0, 0, function* (R) { yield* fimJg(R); }], 'game.isGameOver': [0, 0, R => jogo(R).fim], 'game.isRunning': [0, 0, R => !jogo(R).fim]
});
for (const k of ['game', 'Direction', 'LedSpriteProperty']) MESP.add(k);
{ const mt0 = HM.mt; HM.mt = function (o, m, a, l) { if (o instanceof LedSprite) { if (!SPR.includes(m)) throw new ErroC(`“.${m}()” não funciona em personagens do jogo.`, l); return o[m](...a) ?? null; } if (o == null || o === 0) if (SPR.includes(m) && m !== 'get' && m !== 'set') throw new ErroC('Este personagem ainda não existe. Use antes o bloco “criar” (game.createSprite).', l); return mt0.call(this, o, m, a, l); }; }

// ---------- bloco “mostrar LEDs”: uma matriz quadrada, o LED clicado fica vermelho ----------
const mtzDe = b => { const m = b.fields?.M; if (/^[01]{25}$/.test(m)) return m; let s = ''; for (let k = 0; k < 25; k++) { const v = b.fields?.['L' + (k / 5 | 0) + k % 5]; s += v === true || v === 'TRUE' ? '1' : '0'; } return s; };
function mtzNova(o) { // projetos antigos guardavam uma caixinha para cada LED
  if (!o || typeof o !== 'object') return o; if (Array.isArray(o)) return o.map(mtzNova); const r = {}; for (const k in o) r[k] = mtzNova(o[k]); if (o.type === 'desenho') r.fields = { M: mtzDe(o) }; return r;
}
function campoMtz(B) {
  const T = 26, V = 5, M_ = 8, L_ = M_ * 2 + T * 5 + V * 4, S = B.utils.Svg, cria = (t, a, p) => B.utils.dom.createSvgElement(t, a, p);
  class CampoMtz extends B.Field {
    constructor(v) { super(B.Field.SKIP_SETUP); this.SERIALIZABLE = true; this.CURSOR = 'pointer'; this.q = []; this.setValue(/^[01]{25}$/.test(v) ? v : '0'.repeat(25)); }
    static fromJson(o) { return new CampoMtz(o.value); }
    initView() { const g = this.fieldGroup_; this.q = []; cria(S.RECT, { x: 0, y: 0, width: L_, height: L_, rx: 9, fill: '#ffffff' }, g); for (let k = 0; k < 25; k++) this.q.push(cria(S.RECT, { x: M_ + k % 5 * (T + V), y: M_ + (k / 5 | 0) * (T + V), width: T, height: T, rx: 5, 'stroke-width': 1.5 }, g)); this.q.forEach((r, k) => { r.style.cursor = 'pointer'; r.style.touchAction = 'none'; r.addEventListener('pointerdown', e => this.aperta(e, k)); }); this.pinta(); }
    pinta() { const v = this.getValue() || ''; this.q.forEach((r, k) => { const on = v[k] === '1'; r.style.fill = on ? '#ff2a2a' : '#e3eaf6'; r.style.stroke = on ? '#b00d0d' : '#b4c3dc'; }); }
    updateSize_() { this.size_ = new B.utils.Size(L_, L_); } getSize() { this.updateSize_(); return this.size_; } render_() { this.pinta(); this.updateSize_(); }
    doClassValidation_(v) { return /^[01]{25}$/.test(v) ? v : null; }
    doValueUpdate_(v) { super.doValueUpdate_(v); if (this.q) this.pinta(); }
    getText_() { return '▦'; } applyColour() { } isClickable() { return false; }
    showEditor_() { }
    liga(k, v) { const a = this.getValue(); if (a[k] !== v) this.setValue(a.slice(0, k) + v + a.slice(k + 1)); }
    aperta(e, k) { // cada quadradinho responde direto: clicar acende ou apaga, e passar segurando pinta vários
      if (e.button) return; const menu = this.getSourceBlock()?.isInFlyout, v = this.getValue()[k] === '1' ? '0' : '1', x0 = e.clientX, y0 = e.clientY, id = e.pointerId;
      if (!menu) { e.stopPropagation(); e.preventDefault(); B.hideChaff(); B.common.setSelected(this.getSourceBlock()); this.liga(k, v); }
      const move = ev => { if (menu || ev.pointerId !== id) return; const n = this.q.indexOf(document.elementFromPoint(ev.clientX, ev.clientY)); if (n >= 0) this.liga(n, v); };
      const solta = ev => { if (ev.pointerId !== id) return; for (const [n, f] of [['pointermove', move], ['pointerup', solta], ['pointercancel', solta]]) document.removeEventListener(n, f, true); if (menu && ev.type === 'pointerup' && Math.hypot(ev.clientX - x0, ev.clientY - y0) < 6) this.liga(k, v); };
      for (const [n, f] of [['pointermove', move], ['pointerup', solta], ['pointercancel', solta]]) document.addEventListener(n, f, true);
    }
  }
  B.fieldRegistry.register('field_mtz', CampoMtz);
}
