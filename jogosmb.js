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
  jg_cont: ['mb', 'Jogos', 'começar contagem de %1 ms', [E_('T', 10000)], 's'], jg_fim: ['mb', 'Jogos', 'fim de jogo', [], 's'], jg_acab: ['mb', 'Jogos', 'o jogo acabou?', [], 'b']
};
Object.assign(BL, BLJ); { const c = { ...CATC }; for (const k in CATC) delete CATC[k]; for (const k in c) { CATC[k] = c[k]; if (k === 'Tela de LEDs') Object.assign(CATC, { Plotagem: '#0c5f8f', Jogos: '#17794a' }); } }

// ---------- tradução para o MakeCode ----------
const MBJ = {
  pl_liga: (b, e) => `led.plot(${e('X')}, ${e('Y')})`, pl_desl: (b, e) => `led.unplot(${e('X')}, ${e('Y')})`, pl_troca: (b, e) => `led.toggle(${e('X')}, ${e('Y')})`, pl_bri: (b, e) => `led.plotBrightness(${e('X')}, ${e('Y')}, ${e('V')})`, pl_ponto: (b, e) => `led.point(${e('X')}, ${e('Y')})`, pl_lbri: (b, e) => `led.pointBrightness(${e('X')}, ${e('Y')})`, pl_tudo: (b, e) => `led.setBrightness(${e('V')})`,
  jg_cria: (b, e, v) => `${v('VAR')} = game.createSprite(${e('X')}, ${e('Y')})`, jg_move: (b, e, v) => `${v('VAR')}.move(${e('N')})`, jg_gira: (b, e, v, f) => `${v('VAR')}.turn(Direction.${f('D')}, ${e('N')})`, jg_borda: (b, e, v) => `${v('VAR')}.ifOnEdgeBounce()`,
  jg_soma: (b, e, v, f) => `${v('VAR')}.change(LedSpriteProperty.${f('P')}, ${e('N')})`, jg_muda: (b, e, v, f) => `${v('VAR')}.set(LedSpriteProperty.${f('P')}, ${e('N')})`, jg_val: (b, e, v, f) => `${v('VAR')}.get(LedSpriteProperty.${f('P')})`, jg_toca: (b, e, v) => `${v('VAR')}.isTouching(${v('OUT')})`, jg_tborda: (b, e, v) => `${v('VAR')}.isTouchingEdge()`, jg_apaga: (b, e, v) => `${v('VAR')}.delete()`,
  jg_ponto: (b, e) => `game.addScore(${e('N')})`, jg_pset: (b, e) => `game.setScore(${e('N')})`, jg_pts: () => 'game.score()', jg_vida: (b, e) => `game.setLife(${e('N')})`, jg_mais: (b, e) => `game.addLife(${e('N')})`, jg_tira: (b, e) => `game.removeLife(${e('N')})`, jg_cont: (b, e) => `game.startCountdown(${e('T')})`, jg_fim: () => 'game.gameOver()', jg_acab: () => 'game.isGameOver()'
};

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
