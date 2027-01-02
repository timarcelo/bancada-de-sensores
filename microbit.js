// micro:bit: compilador do JavaScript do MakeCode (subconjunto), funções da placa e Robotbit V2.
'use strict';
const FONTE = { ' ': '00000', 0: '69996', 1: '26227', 2: 'E168F', 3: 'E161E', 4: '99F11', 5: 'F8E1E', 6: '68E96', 7: 'F1244', 8: '69696', 9: '69716', A: '69F99', B: 'E9E9E', C: '78887', D: 'E999E', E: 'F8E8F', F: 'F8E88', G: '78B97', H: '99F99', I: 'E444E', J: '11196', K: '9ACA9', L: '8888F', O: '69996', P: 'E9E88', Q: '699A5', R: 'E9EA9', S: '7861E', T: 'E4444', U: '99996', Y: 'AA444', Z: 'F124F', '.': '00004', ',': '00048', ':': '04040', '-': '00E00', '+': '04E40', '!': '44404', '?': 'E2404', '/': '11248', '%': '91249', '=': '0E0E0', '(': '24442', ')': '42224', "'": '44000' };
const FONTE5 = { M: 'HRLHH', N: 'HPLJH', V: 'HHAA4', W: 'HHLRH', X: 'HA4AH' };
function glifo(ch) { const a = FONTE5[ch] ? [...FONTE5[ch]].map(c => parseInt(c, 32)) : [...(FONTE[ch] || 'EEEEE')].map(c => parseInt(c, 16) * 2); return [0, 1, 2, 3, 4].map(x => a.map(r => r >> (4 - x) & 1)); } // colunas
const ICO = { Heart: 'AVVE4', SmallHeart: '0AE40', Yes: '012K8', No: 'HA4AH', Happy: '0A0HE', Sad: '0A0EH', Confused: '0A0AL', Angry: 'HA0VL', Asleep: '0R0E0', Surprised: '0A4A4', Silly: 'H0V77', Fabulous: 'VR0AE', Meh: 'R0248', TShirt: 'RVEEE', Skull: 'ELRAE'.replace('RA', 'VE'), House: '4EVEA', Square: 'VHHHV', SmallSquare: '0EAE0', Diamond: '4AHA4', SmallDiamond: '04A40', Target: '4ERE4', Triangle: '04AV0', Chessboard: 'ALALA', Umbrella: 'EV4KC', Duck: 'CS F E0'.replace(/ /g, ''), Ghost: 'ELVVL' };
const SETA = { North: '4EL44', NorthEast: 'F359G', East: '42V24', SouthEast: 'G953F', South: '44LE4', SouthWest: '1IKOU', West: '48V84', NorthWest: 'UOKI1' };
const imagem = s => { const m = []; for (const c of s.padEnd(5, '0')) for (let x = 4; x >= 0; x--) m.push(parseInt(c, 32) >> x & 1 ? 255 : 0); return m; };

// ---- constantes do MakeCode ----
const EN = { 'Button.A': 1, 'Button.B': 2, 'Button.AB': 3, 'Dimension.X': 0, 'Dimension.Y': 1, 'Dimension.Z': 2, 'Dimension.Strength': 3, 'PulseValue.High': 1, 'PulseValue.Low': 0, 'PinPullMode.PullUp': 2, 'PinPullMode.PullDown': 3, 'PinPullMode.PullNone': 0, 'PingUnit.Centimeters': 1, 'PingUnit.MicroSeconds': 0, 'PingUnit.Inches': 2, 'NeoPixelMode.RGB': 0, 'NeoPixelMode.RGBW': 1, 'NeoPixelMode.RGB_RGB': 2, 'music.PlaybackMode.UntilDone': 0, 'music.PlaybackMode.InBackground': 1, 'music.PlaybackMode.LoopingInBackground': 2, 'TouchButtonEvent.Pressed': 1, 'TouchButtonEvent.Touched': 1, 'TouchButtonEvent.Released': 1, 'Math.PI': Math.PI, 'BaudRate.BaudRate115200': 115200, 'BaudRate.BaudRate9600': 9600, 'TemperatureUnit.Celsius': 0, 'BeatFraction.Whole': 1, 'BeatFraction.Half': 2, 'BeatFraction.Quarter': 4, 'BeatFraction.Eighth': 8, 'BeatFraction.Double': .5 };
for (const p of [0, 1, 2, 8, 12, 13, 14, 15, 16]) for (const k of ['DigitalPin', 'AnalogPin', 'AnalogReadWritePin', 'TouchPin']) { if (k !== 'DigitalPin' && k !== 'AnalogPin' && p > 2) continue; EN[`${k}.P${p}`] = p; }
['Shake', 'LogoUp', 'LogoDown', 'TiltLeft', 'TiltRight', 'ScreenUp', 'ScreenDown', 'FreeFall'].forEach((g, i) => EN['Gesture.' + g] = i);
for (let i = 1; i < 9; i++) EN['robotbit.Servos.S' + i] = i;
['M1A', 'M1B', 'M2A', 'M2B'].forEach((m, i) => EN['robotbit.Motors.' + m] = i + 1);
Object.entries({ Red: 0xff0000, Orange: 0xffa500, Yellow: 0xffff00, Green: 0x00ff00, Blue: 0x0000ff, Indigo: 0x4b0082, Violet: 0x8a2be2, Purple: 0xff00ff, White: 0xffffff, Black: 0 }).forEach(([k, v]) => EN['NeoPixelColors.' + k] = v);
{ const n = ['C', 'CSharp', 'D', 'Eb', 'E', 'F', 'FSharp', 'G', 'GSharp', 'A', 'Bb', 'B']; n.forEach((k, i) => { const f = 261.63 * 2 ** (i / 12); EN['Note.' + k] = Math.round(f); EN['Note.' + k + '3'] = Math.round(f / 2); EN['Note.' + k + '5'] = Math.round(f * 2); }); }
Object.keys(ICO).forEach(k => EN['IconNames.' + k] = k); Object.keys(SETA).forEach(k => EN['ArrowNames.' + k] = k);

// ---- funções: nome -> [mín., máx., função(R, ...args)]. Funções geradoras gastam tempo de simulação. ----
const n_ = v => { if (typeof v !== 'number' || isNaN(v)) throw new ErroC('Um comando recebeu algo que não é número.', 0); return v; };
const hsl = h => { const f = n => { const k = (n + h / 30) % 12; return Math.round(255 * (.5 - .5 * Math.max(-1, Math.min(k - 3, 9 - k, 1)))); }; return f(0) << 16 | f(8) << 8 | f(4); };
class Fita {
  constructor(R, p, n) { this.R = R; this.p = p; this.n = lim(n | 0, 0, 64); this.c = Array(this.n).fill(0); this.b = 128; }
  show() { if (this.p === 16) this.R.px = this.c.slice(0, 4).map(c => [c, this.b]); else this.R.avisa('px', 'Neste simulador, só a fita da própria Robotbit (P16) acende.'); }
  showColor(c) { this.c.fill(n_(c)); this.show(); } setPixelColor(i, c) { if (i >= 0 && i < this.n) this.c[i | 0] = n_(c); } clear() { this.c.fill(0); } setBrightness(b) { this.b = lim(n_(b), 0, 255); }
  showRainbow(a = 1, b = 360) { this.c = this.c.map((_, i) => hsl(a + (b - a) * i / Math.max(1, this.n - 1))); this.show(); } rotate(k = 1) { for (let i = 0; i < Math.abs(k); i++) k > 0 ? this.c.unshift(this.c.pop()) : this.c.push(this.c.shift()); } shift(k = 1) { this.rotate(k); if (k > 0) this.c[0] = 0; } length() { return this.n; }
}
const FITA = ['show', 'showColor', 'setPixelColor', 'clear', 'setBrightness', 'showRainbow', 'rotate', 'shift', 'length'];
const M = {
  'basic.pause': [1, 1, function* (R, t) { yield* R.pausa(n_(t)); }],
  'basic.forever': [1, 1, (R, f) => R.fibra(function* () { for (;;) { yield* f(); yield* R.pausa(20); } })],
  'basic.clearScreen': [0, 0, R => R.mx.fill(0)],
  'basic.showIcon': [1, 2, function* (R, i, t = 600) { R.mx = imagem(ICO[i] || '0'); yield* R.pausa(t); }],
  'basic.showArrow': [1, 2, function* (R, i, t = 600) { R.mx = imagem(SETA[i] || '0'); yield* R.pausa(t); }],
  'basic.showLeds': [1, 2, function* (R, s, t = 400) { const k = String(s).replace(/[^.#01]/g, ''); R.mx = Array.from({ length: 25 }, (_, i) => k[i] === '#' || k[i] === '1' ? 255 : 0); yield* R.pausa(t); }],
  'basic.showNumber': [1, 2, function* (R, v, t = 150) { yield* R.escreve(String(Math.round(n_(v) * 100) / 100), t); }],
  'basic.showString': [1, 2, function* (R, v, t = 150) { yield* R.escreve(String(v), t); }],
  'input.onButtonPressed': [2, 2, (R, b, f) => { R.ev['b' + b] = f; }], 'input.onGesture': [2, 2, (R, g, f) => { R.ev['g' + g] = f; }], 'input.onLogoEvent': [2, 2, (R, e, f) => { R.ev.logo = f; }],
  'input.buttonIsPressed': [1, 1, (R, b) => (R.tick(5), b === 3 ? !!(R.bt.A && R.bt.B) : !!R.bt[b === 1 ? 'A' : 'B'])], 'input.logoIsPressed': [0, 0, R => !!R.bt.logo],
  'input.isGesture': [1, 1, (R, g) => { const { x, y } = R.amb; return [R.now < (R.agita || 0), false, y > 700, x < -400, x > 400, false, false, false][g] || false; }],
  'input.temperature': [0, 1, R => Math.round(R.amb.t)], 'input.lightLevel': [0, 0, R => Math.round(R.amb.l)], 'input.soundLevel': [0, 0, R => Math.round(R.amb.s)], 'input.compassHeading': [0, 0, R => Math.round(R.amb.b)],
  'input.acceleration': [1, 1, (R, d) => { const { x, y } = R.amb, z = -Math.sqrt(Math.max(0, 1024 ** 2 - x * x - y * y)); return Math.round([x, y, z, Math.hypot(x, y, z)][d]); }],
  'input.runningTime': [0, 0, R => R.millis()], 'input.runningTimeMicros': [0, 0, R => R.micros()], 'control.millis': [0, 0, R => R.millis()],
  'control.waitMicros': [1, 1, function* (R, u) { yield* R.delayUs(n_(u)); }], 'control.inBackground': [1, 1, (R, f) => R.fibra(f)],
  'led.plot': [2, 2, (R, x, y) => R.ponto(x, y, 255)], 'led.unplot': [2, 2, (R, x, y) => R.ponto(x, y, 0)], 'led.plotBrightness': [3, 3, (R, x, y, b) => R.ponto(x, y, lim(b, 0, 255))],
  'led.toggle': [2, 2, (R, x, y) => R.ponto(x, y, R.mx[(y | 0) * 5 + (x | 0)] ? 0 : 255)], 'led.point': [2, 2, (R, x, y) => R.mx[(y | 0) * 5 + (x | 0)] > 0], 'led.stopAnimation': [0, 0, R => R.mx.fill(0)], 'led.setBrightness': [1, 1, (R, b) => { R.brilho = lim(b, 0, 255); }],
  'led.plotBarGraph': [2, 3, (R, v, h) => { const k = Math.round(lim(n_(v) / (n_(h) || 1), 0, 1) * 15), o = [22, 21, 23, 20, 24]; R.mx = Array.from({ length: 25 }, (_, i) => { const y = 4 - (i / 5 | 0), x = [3, 1, 0, 2, 4][i % 5]; return y * 3 + Math.min(2, Math.ceil(x / 2)) < k ? 255 : 0; }); }],
  'music.playTone': [2, 2, function* (R, f, d) { yield* R.toca(f, d); }], 'music.ringTone': [1, 1, (R, f) => R.nota(f)], 'music.rest': [1, 1, function* (R, d) { R.nota(0); yield* R.pausa(d); }], 'music.stopAllSounds': [0, 0, R => R.nota(0)],
  'music.beat': [0, 1, (R, b = 1) => 60000 / (R.bpm || 120) / b], 'music.setTempo': [1, 1, (R, b) => { R.bpm = lim(b, 10, 400); }], 'music.tempo': [0, 0, R => R.bpm || 120], 'music.setVolume': [1, 1, () => { }], 'music.setBuiltInSpeakerEnabled': [1, 1, () => { }],
  'music.tonePlayable': [2, 2, (R, f, d) => [f, d]], 'music.play': [2, 2, function* (R, a, m) { if (!Array.isArray(a)) throw new ErroC('music.play só aceita music.tonePlayable(...) neste simulador.', 0); if (m) R.fibra(function* () { yield* R.toca(a[0], a[1]); }); else yield* R.toca(a[0], a[1]); }],
  'pins.digitalReadPin': [1, 1, (R, p) => { R.P_(p); if (R.pin[p].m === 0 || R.pin[p].m === 1) R.pinMode(p, 3); return R.dr(p); }],
  'pins.digitalWritePin': [2, 2, (R, p, v) => { R.pinMode(p, 1); R.dw(p, v); }], 'pins.analogReadPin': [1, 1, (R, p) => R.ar(p)],
  'pins.analogWritePin': [2, 2, (R, p, v) => { R.pinMode(p, 1); R.now += 6; R.poe(R.P_(p), lim(n_(v), 0, 1023) / 1023); }], 'pins.analogSetPeriod': [2, 2, () => { }],
  'pins.servoWritePin': [2, 2, (R, p, a) => { let s = R.servos.find(s => s.pin === p); if (!s) { s = R.newServo(); s.attach(p); } s.write(n_(a)); }],
  'pins.setPull': [2, 2, (R, p, m) => R.pinMode(p, m)], 'pins.map': [5, 5, (R, x, a, b, c, d) => (x - a) * (d - c) / (b - a) + c], 'pins.pulseIn': [2, 3, function* (R, p, v, m) { return yield* R.pulseIn(p, v, m); }],
  'serial.writeLine': [1, 1, (R, s) => R.sai(s + '\n')], 'serial.writeString': [1, 1, (R, s) => R.sai(String(s))], 'serial.writeNumber': [1, 1, (R, s) => R.sai(String(s))], 'serial.writeValue': [2, 2, (R, k, v) => R.sai(`${k}:${v}\n`)], 'serial.redirectToUSB': [0, 0, () => { }], 'serial.setBaudRate': [1, 1, () => { }],
  'serial.readString': [0, 0, R => R.Serial.readString()], 'serial.readLine': [0, 0, function* (R) { while (!R.rx.includes('\n')) yield* R.pausa(20); return R.Serial.readStringUntil(10); }],
  'robotbit.rgb': [0, 0, R => (R.rb(), R.fita ??= new Fita(R, 16, 4))], 'robotbit.Servo': [2, 2, (R, s, a) => { R.rb(); R.sv[s] = lim(n_(a), 0, 180); }],
  'robotbit.MotorRun': [2, 2, (R, m, v) => R.mot(m, v)], 'robotbit.MotorRunDual': [4, 4, (R, a, v, b, w) => { R.mot(a, v); R.mot(b, w); }], 'robotbit.MotorRunDelay': [3, 3, function* (R, m, v, s) { R.mot(m, v); yield* R.pausa(s * 1000); R.mot(m, 0); }], 'robotbit.MotorStop': [1, 1, (R, m) => R.mot(m, 0)], 'robotbit.MotorStopAll': [0, 0, R => [1, 2, 3, 4].forEach(m => R.mot(m, 0))],
  'neopixel.create': [3, 3, (R, p, n) => new Fita(R, p, n)], 'neopixel.rgb': [3, 3, (R, r, g, b) => lim(r | 0, 0, 255) << 16 | lim(g | 0, 0, 255) << 8 | lim(b | 0, 0, 255)], 'neopixel.colors': [1, 1, (R, c) => c], 'neopixel.hsl': [3, 3, (R, h) => hsl(h)],
  'sonar.ping': [3, 4, function* (R, t, e, u) { R.pinMode(t, 1); R.dw(t, 0); yield* R.delayUs(2); R.dw(t, 1); yield* R.delayUs(10); R.dw(t, 0); const us = yield* R.pulseIn(e, 1, 30000); return u === 1 ? Math.trunc(us / 58) : u === 2 ? Math.trunc(us / 148) : us; }],
  'I2C_LCD1602.LcdInit': [1, 1, (R, a) => { R.L1 = R.newLCD(n_(a)); R.L1.init(); R.L1.backlight(); }], 'I2C_LCD1602.ShowString': [3, 3, (R, s, x, y) => R.lcdp(String(s), x, y)], 'I2C_LCD1602.ShowNumber': [3, 3, (R, s, x, y) => R.lcdp(String(s), x, y)], 'I2C_LCD1602.clear': [0, 0, R => R.L1?.clear()], 'I2C_LCD1602.BacklightOn': [0, 0, R => R.L1?.backlight()], 'I2C_LCD1602.BacklightOff': [0, 0, R => R.L1?.noBacklight()], 'I2C_LCD1602.on': [0, 0, () => { }], 'I2C_LCD1602.off': [0, 0, () => { }],
  randint: [2, 2, (R, a, b) => a + Math.floor(Math.random() * (b - a + 1))], convertToText: [1, 1, (R, x) => String(x)], parseFloat: [1, 1, (R, s) => parseFloat(s)], parseInt: [1, 1, (R, s) => parseInt(s)],
  'Math.randomRange': [2, 2, (R, a, b) => a + Math.floor(Math.random() * (b - a + 1))], 'Math.map': [5, 5, (R, x, a, b, c, d) => (x - a) * (d - c) / (b - a) + c], 'Math.constrain': [3, 3, (R, v, a, b) => lim(v, a, b)], 'Math.idiv': [2, 2, (R, a, b) => Math.trunc(a / b)], 'Math.roundWithPrecision': [2, 2, (R, v, d) => Math.round(v * 10 ** d) / 10 ** d]
};
for (const k of ['abs', 'min', 'max', 'round', 'floor', 'ceil', 'trunc', 'sqrt', 'pow', 'sin', 'cos', 'tan', 'atan2', 'random', 'log', 'exp', 'sign']) M['Math.' + k] = [0, 9, (R, ...a) => Math[k](...a)];
const MESP = new Set([...Object.keys(M), ...Object.keys(EN)].filter(k => k.includes('.')).map(k => k.split('.')[0]));
const HM = {
  M, ch: (R, k, a) => { const r = M[k][2](R, ...a); return r === undefined ? null : r; },
  mt(o, m, a, l) {
    if (o instanceof Fita && FITA.includes(m)) return o[m](...a) ?? null;
    if (Array.isArray(o) && ['push', 'pop', 'shift', 'unshift', 'indexOf', 'removeAt', 'insertAt', 'join', 'reverse', 'slice', 'get', 'set'].includes(m)) return m === 'removeAt' ? o.splice(a[0], 1)[0] : m === 'insertAt' ? (o.splice(a[0], 0, a[1]), null) : m === 'get' ? o[a[0] | 0] : m === 'set' ? (o[a[0] | 0] = a[1]) : o[m](...a);
    if (typeof o === 'string' && ['substr', 'charAt', 'charCodeAt', 'indexOf', 'includes', 'compare', 'split', 'toUpperCase', 'toLowerCase', 'trim', 'slice'].includes(m)) return m === 'compare' ? (o < a[0] ? -1 : +(o > a[0])) : o[m](...a);
    if (m === 'toString' && ['number', 'string', 'boolean'].includes(typeof o)) return String(o);
    throw new ErroC(o == null ? `A variável ainda está vazia, então “.${m}()” não funciona.` : `“.${m}()” não funciona neste simulador para esse valor.`, l);
  },
  len: (o, l) => { if (typeof o === 'string' || Array.isArray(o)) return o.length; throw new ErroC('“.length” só funciona em listas e textos.', l); },
  ar: (o, l) => { if (!Array.isArray(o)) throw new ErroC('Só listas podem usar colchetes.', l); return o; },
  ge: (o, i, l) => { if (!Array.isArray(o) && typeof o !== 'string') throw new ErroC('Só listas e textos podem usar colchetes.', l); return o[i | 0] ?? null; }
};

function tokMC(src) {
  const out = [], re = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|([ \t\r]+)|(\n)|(0[xX][\da-fA-F]+|(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)|([A-Za-z_$\u00c0-\u024f][\w$\u00c0-\u024f]*)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|(===|!==|\*\*|=>|<<|>>|\+\+|--|&&|\|\||[-+*\/%&|^=!<>]=|[-+*\/%=<>!&|^~?:;,.(){}\[\]])/y;
  let line = 1, nl = true, m;
  while (re.lastIndex < src.length) {
    const at = re.lastIndex; m = re.exec(src);
    if (!m) throw new ErroC(/["'`]/.test(src[at]) ? 'Faltou fechar as aspas.' : `Não reconheci o caractere “${src[at]}”.`, line);
    if (m[1]) { line += m[1].split('\n').length - 1; continue; } if (m[2]) continue; if (m[3]) { line++; nl = true; continue; }
    const t = m[4] ? 'num' : m[5] ? 'id' : m[6] ? 'str' : 'op'; out.push({ t, v: m[0], line, nl }); nl = false; line += m[0].split('\n').length - 1;
  }
  out.push({ t: 'fim', v: 'fim do programa', line, nl: true }); return out;
}
class ParserMC {
  constructor(t) { this.k = t; this.i = 0; this.n = 0; this.sc = [new Map()]; this.loop = 0; this.fn = 0; }
  get p() { return this.k[this.i]; }
  is(v) { return (this.p.t === 'op' || this.p.t === 'id') && this.p.v === v; }
  eat(v) { if (this.is(v)) { this.i++; return true; } return false; }
  fail(m, t = this.p) { throw new ErroC(m, t.line); }
  need(v) { if (!this.eat(v)) this.fail(`Esperava “${v}” e encontrei “${this.p.v}”.`, this.p.nl ? this.k[this.i - 1] || this.p : this.p); }
  id() { if (this.p.t !== 'id') this.fail(`Esperava um nome e encontrei “${this.p.v}”.`); return this.k[this.i++].v; }
  look(n) { for (let s = this.sc.length - 1; s >= 0; s--) if (this.sc[s].has(n)) return this.sc[s].get(n); }
  decl(n, x = {}) { if (this.sc.at(-1).has(n) && !x.f) this.fail(`“${n}” já foi declarada neste bloco.`, this.k[this.i - 1]); const v = { js: 'v' + this.n++, ...x }; this.sc.at(-1).set(n, v); return v; }
  fim() { if (this.eat(';') || this.is('}') || this.p.nl) return; this.fail(`Não esperava “${this.p.v}” aqui.`); }
  tipo() { if (!this.eat(':')) return; do { this.id(); while (this.eat('.')) this.id(); while (this.eat('[')) this.need(']'); } while (this.eat('|')); }
  hoist() { let d = 0; for (let j = this.i; j < this.k.length; j++) { const t = this.k[j]; if (t.t === 'op') { if (t.v === '{') d++; if (t.v === '}' && --d < 0) return; } else if (d === 0 && t.v === 'function' && t.t === 'id' && this.k[j + 1].t === 'id' && !this.sc.at(-1).has(this.k[j + 1].v)) this.sc.at(-1).set(this.k[j + 1].v, { js: 'f' + this.n++, f: true }); } }
  program() { this.hoist(); let s = ''; while (this.p.t !== 'fim') s += this.stmt(); return `function*(R,H){const{M,ch,mt,len,ar,ge}=H;${s}}`; }
  bloco() { const o = this.p; this.need('{'); this.sc.push(new Map()); this.hoist(); let s = ''; while (!this.is('}')) { if (this.p.t === 'fim') this.fail('Faltou fechar a chave “{” aberta nesta linha.', o); s += this.stmt(); } this.i++; this.sc.pop(); return s; }
  corpo() { this.loop++; this.sc.push(new Map()); const s = this.stmt(); this.sc.pop(); this.loop--; return `{if(R.tick(6))yield;${s}}`; }
  func() { // depois de "function nome?" : (args) { }
    this.need('('); this.sc.push(new Map()); const a = []; while (!this.is(')')) { a.push(this.decl(this.id()).js); this.tipo(); if (!this.eat(',')) break; } this.need(')'); this.tipo();
    const l = this.loop; this.loop = 0; this.fn++; const b = this.bloco(); this.fn--; this.loop = l; this.sc.pop(); return `(${a.join()}){${b}return null}`;
  }
  vars() { let s = ''; do { const n = this.id(); this.tipo(); let e = 'null'; if (this.eat('=')) e = this.expr(); s += `let ${this.decl(n).js}=${e};`; } while (this.eat(',')); return s; }
  par() { this.need('('); const e = this.expr(); this.need(')'); return e; }
  stmt() {
    const p = this.p;
    if (this.is('{')) return `{${this.bloco()}}`; if (this.eat(';')) return '';
    if (this.is('let') || this.is('const') || this.is('var')) { this.i++; const s = this.vars(); this.fim(); return s; }
    if (this.is('function')) { this.i++; const n = this.id(), v = this.look(n); return `function* ${v.js}${this.func()}`; }
    if (this.eat('if')) { let s = `if(${this.par()}){${this.stmt()}}`; if (this.eat('else')) s += `else{${this.stmt()}}`; return s; }
    if (this.eat('while')) return `while(${this.par()})${this.corpo()}`;
    if (this.eat('for')) {
      this.need('('); this.sc.push(new Map()); let s;
      if ((this.is('let') || this.is('const')) && this.k[this.i + 2].v === 'of') { this.i++; const v = this.decl(this.id()); this.i++; const e = this.expr(); this.need(')'); s = `for(const ${v.js} of ar(${e},${p.line}))${this.corpo()}`; }
      else { let a = ''; if (this.eat('let') || this.eat('var')) a = this.vars(); else if (!this.is(';')) a = this.expr() + ';'; this.need(';'); const c = this.is(';') ? '1' : this.expr(); this.need(';'); const u = this.is(')') ? '' : this.expr(); this.need(')'); s = `{${a}for(;${c};${u})${this.corpo()}}`; }
      this.sc.pop(); return s;
    }
    if (this.is('break') || this.is('continue')) { if (!this.loop) this.fail(`“${p.v}” só funciona dentro de um laço.`); this.i++; this.fim(); return p.v + ';'; }
    if (this.eat('return')) { if (!this.fn) this.fail('“return” só funciona dentro de uma função.', p); const e = this.is(';') || this.is('}') || this.p.nl ? 'null' : this.expr(); this.fim(); return `return ${e};`; }
    if (p.t === 'id' && ['class', 'enum', 'namespace', 'import', 'switch', 'do', 'try', 'interface', 'type'].includes(p.v)) this.fail(`“${p.v}” ainda não funciona neste simulador.`);
    const e = this.expr(); this.fim(); return e + ';';
  }
  expr() {
    const tk = this.p; this.lv = null; const a = this.tern(), l = this.lv, o = this.p;
    if (o.t === 'op' && /^[-+*\/%&|^]?=$/.test(o.v)) { if (!l) this.fail('Só dá para guardar um valor em uma variável. Para comparar, use “==”.', tk); this.i++; const r = this.expr(); this.lv = null; return `(${l}${o.v}${r})`; }
    return a;
  }
  tern() { const c = this.bin(0); if (!this.is('?')) return c; this.i++; const a = this.expr(); this.need(':'); const b = this.expr(); this.lv = null; return `(${c}?${a}:${b})`; }
  bin(n) {
    const L = [['||'], ['&&'], ['|'], ['^'], ['&'], ['==', '!=', '===', '!=='], ['<', '>', '<=', '>='], ['<<', '>>'], ['+', '-'], ['*', '/', '%'], ['**']]; if (n === L.length) return this.un();
    let a = this.bin(n + 1); while (this.p.t === 'op' && L[n].includes(this.p.v)) { let o = this.k[this.i++].v; if (o === '==' || o === '!=') o += '='; const b = this.bin(n + 1); this.lv = null; a = `(${a}${o}${b})`; } return a;
  }
  un() {
    const p = this.p;
    if (p.t === 'op' && ['-', '+', '!', '~'].includes(p.v)) { this.i++; const e = this.un(); this.lv = null; return `(${p.v} ${e})`; }
    if (this.is('++') || this.is('--')) { this.i++; this.un(); const l = this.lv; if (!l) this.fail(`“${p.v}” precisa de uma variável.`, p); this.lv = null; return `(${p.v}${l})`; }
    return this.post();
  }
  arrow() { let j = this.i, d = 0; if (this.k[j].v !== '(') return false; for (; j < this.k.length; j++) { if (this.k[j].v === '(') d++; if (this.k[j].v === ')' && --d === 0) return this.k[j + 1].v === '=>'; } return false; }
  args() { const a = []; while (!this.is(')')) { a.push(this.expr()); if (!this.eat(',')) break; } this.need(')'); return a; }
  post() {
    let e = this.prim();
    for (;;) {
      const p = this.p; if (p.nl && p.v !== '.') return e;
      if (this.eat('.')) { const m = this.id(); this.lv = null; if (m === 'length' && !this.is('(')) e = `len(${e},${p.line})`; else { this.need('('); const a = this.args(); this.lv = null; e = `mt(${e},"${m.replace(/[^\w]/g, '')}",[${a.join()}],${p.line})`; } }
      else if (this.eat('[')) { const i = this.expr(); this.need(']'); this.lv = `ar(${e},${p.line})[(${i})|0]`; e = `ge(${e},${i},${p.line})`; }
      else if (this.is('++') || this.is('--')) { if (!this.lv) this.fail(`“${p.v}” precisa de uma variável.`, p); this.i++; e = `(${this.lv}${p.v})`; this.lv = null; }
      else return e;
    }
  }
  prim() {
    const p = this.p; this.lv = null;
    if (this.arrow()) { this.sc.push(new Map()); this.i++; const a = []; while (!this.is(')')) { a.push(this.decl(this.id()).js); this.tipo(); if (!this.eat(',')) break; } this.need(')'); this.need('=>'); const l = this.loop; this.loop = 0; this.fn++; const b = this.is('{') ? this.bloco() : this.expr() + ';'; this.fn--; this.loop = l; this.sc.pop(); this.lv = null; return `(function*(${a.join()}){${b}return null})`; }
    this.i++;
    if (p.t === 'num') return `(${Number(p.v)})`;
    if (p.t === 'str') { if (p.v[0] === '`' && p.v.includes('${')) this.fail('Textos com ${ } ainda não funcionam. Junte com “+”.', p); return JSON.stringify(solta(p.v)); }
    if (p.v === '(') { const e = this.expr(); this.need(')'); return `(${e})`; }
    if (p.v === '[') { const a = []; while (!this.is(']')) { a.push(this.expr()); if (!this.eat(',')) break; } this.need(']'); this.lv = null; return `[${a.join()}]`; }
    if (p.t === 'id') {
      if (p.v === 'function') { const f = `(function*${this.func()})`; this.lv = null; return f; }
      if (p.v === 'true' || p.v === 'false') return p.v; if (p.v === 'null' || p.v === 'undefined') return 'null';
      const v = this.look(p.v);
      if (v?.f) { if (this.eat('(')) { const a = this.args(); this.lv = null; return `(yield* ${v.js}(${a.join()}))`; } return v.js; }
      if (v) { if (this.is('(') && !this.p.nl) this.fail(`“${p.v}” é uma variável, não uma função.`, p); this.lv = v.js; return v.js; }
      let k = p.v; if (MESP.has(k)) while (this.is('.')) { const q = k + '.' + this.k[this.i + 1].v; this.i += 2; k = q; if (Object.hasOwn(M, k) || Object.hasOwn(EN, k)) break; }
      if (Object.hasOwn(EN, k)) return `(${JSON.stringify(EN[k])})`;
      if (Object.hasOwn(M, k)) {
        if (!this.eat('(')) this.fail(`Faltaram os parênteses depois de “${k}”.`, p); const a = this.args(), [mn, mx, f] = M[k]; this.lv = null;
        if (a.length < mn || a.length > mx) this.fail(`“${k}” espera ${mn === mx ? mn : `de ${mn} a ${mx}`} valor(es) e recebeu ${a.length}.`, p);
        return f.constructor.name === 'GeneratorFunction' ? `(yield* M["${k}"][2](${['R', ...a].join()}))` : `ch(R,"${k}",[${a.join()}])`;
      }
      if (k.includes('.')) { const c = [...Object.keys(M), ...Object.keys(EN)].find(x => x.toLowerCase() === k.toLowerCase()); this.fail(`“${k}” não existe neste simulador.${c ? ` Você quis dizer “${c}”?` : ''}`, p); }
      this.fail(k === 'uid' ? 'O bloco “código recebido” só funciona dentro de “quando cartão NFC for detectado”.' : k === 'key' ? 'O bloco “tecla recebida” só funciona dentro de “quando tecla pressionada”.' : k === 'radio' ? 'O rádio ainda não funciona aqui, porque só há uma placa por projeto.' : /^(void|setup|int)$/.test(k) ? 'Este código é de Arduino. A micro:bit usa o JavaScript do MakeCode.' : this.is('(') ? `Não conheço a função “${k}”.` : this.is('.') ? `Não conheço “${k}” neste simulador.` : `A variável “${k}” não foi declarada.`, p);
    }
    this.fail(p.t === 'fim' ? 'O programa terminou no meio de um comando. Confira parênteses e chaves.' : `Não esperava “${p.v}” aqui.`, p);
  }
}
const compilaMC = src => carregaJS(new ParserMC(tokMC(src)).program());

// ---- comportamento da placa dentro do simulador ----
Object.assign(Sim.prototype, {
  iniciaMB(code) {
    this.mx = Array(25).fill(0); this.jg = null; this.ev = {}; this.bt = {}; this.sv = {}; this.mv = [0, 0, 0, 0]; this.px = null; this.fb = []; this.brilho = 255; this.serOn = true; this.amb = this.uno.p.amb;
    this.fibra(() => compilaMC(code)(this, HM)); this.gen = this.escalona();
  },
  fibra(f) { const o = { g: f(), wake: this.now }; this.fb.push(o); return o; },
  *escalona() {
    let j = 0;
    for (;;) {
      const N = this.fb.length; let f = null; for (let q = 0; q < N; q++) { const o = this.fb[(j + q) % N]; if (o.wake <= this.now) { f = o; j = (j + q + 1) % N; break; } }
      if (!f) { this.now = Math.max(this.now, Math.min(this.target, ...this.fb.map(o => o.wake))); if (this.now >= this.target) yield; continue; }
      this.fa = f; if (f.g.next().done) { this.fb.splice(this.fb.indexOf(f), 1); f.fim = true; } this.now += 1;
      if (this.now >= this.target || performance.now() > this.prazo) yield;
    }
  },
  *pausa(ms) { this.fa.wake = this.now + Math.max(0, ms) * 1000; yield; },
  evento(k) { const f = this.ev?.[k]; if (f && !(this.ev['$' + k] && !this.ev['$' + k].fim)) this.ev['$' + k] = this.fibra(f); },
  aperta(k, on) { const era = { ...this.bt }; if (k === 'AB') this.bt.A = this.bt.B = on; else this.bt[k] = on; if (!on) this.evento(k === 'logo' ? 'logo' : k === 'AB' || (era.A && era.B) ? 'b3' : k === 'A' ? 'b1' : 'b2'); },
  sacode() { this.agita = this.now + 5e5; this.evento('g0'); },
  inclina() { if (!this.ev) return; const { x, y } = this.amb, g = x < -400 ? 3 : x > 400 ? 4 : y < -700 ? 2 : y > 700 ? 1 : -1; if (g !== this.gA) { this.gA = g; if (g >= 0) this.evento('g' + g); } },
  ponto(x, y, b) { x |= 0; y |= 0; if (x >= 0 && x < 5 && y >= 0 && y < 5) this.mx[y * 5 + x] = b; },
  *escreve(s, t) {
    s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase(); const mostra = c => { for (let i = 0; i < 25; i++) this.mx[i] = (c[i % 5]?.[i / 5 | 0]) ? 255 : 0; };
    if (s.length === 1) { mostra(glifo(s)); yield* this.pausa(t * 4); return; }
    const cols = Array(5).fill([0, 0, 0, 0, 0]); for (const ch of s) { const g = glifo(ch); while (g.length > 2 && !g.at(-1).some(Boolean)) g.pop(); cols.push(...g, [0, 0, 0, 0, 0]); }
    for (let i = 1; i <= cols.length; i++) { mostra(cols.slice(i, i + 5)); yield* this.pausa(t); }
  },
  nota(f) { this.mus = n_(f) > 0 ? f : 0; if (this.pn[0] !== undefined) { this.pinMode(0, 1); this.poe(0, f > 0 ? .5 : 0, f); } },
  *toca(f, d) { this.nota(f); yield* this.pausa(d); this.nota(0); yield* this.pausa(5); },
  rb() { if (this.uno.t !== 'rbit') throw new ErroC('Os comandos robotbit precisam da placa “micro:bit + Robotbit V2” na bancada.', 0); },
  mot(m, v) { this.rb(); this.sinc(); this.mv[m - 1] = lim(n_(v), -255, 255) / 255; this.sujo = true; },
  lcdp(s, x, y) { if (!this.L1) { this.avisa('li', 'Use I2C_LCD1602.LcdInit(39) antes de escrever no LCD.'); return; } this.L1.setCursor(x, y); this.L1.print(s); }
});

// ---- desenho das placas ----
const rostoMB = (L, x, y, e = 1) => { // frente da micro:bit V2, 150 × 121: botões, 25 LEDs, logo de toque e conector dourado
  const m = L?.mx, ouro = L?.bt.logo ? '#7db4ff' : '#e0bd66', dentes = Array.from({ length: 41 }, (_, i) => 3 + i * 3.6).filter(a => a < 147 && ![15, 45, 75, 105, 135].some(p => Math.abs(a - p) < 11.5));
  let s = `<g transform="translate(${x} ${y}) scale(${e})"><path d="M0 14a14 14 0 0114 -14H136a14 14 0 0114 14V117a4 4 0 01-4 4H4a4 4 0 01-4 -4z" fill="#171b22"/><path d="M14 .8H136a13.200 13.200 0 0113.200 13.200" fill="none" stroke="#3d4757" stroke-width="1.600"/><path d="M0 26V14a14 14 0 0114 -14H26z" fill="#2f7bff"/><path d="M0 34v-5L29 0h5z" fill="#8fc0ff"/><path d="M150 26V14a14 14 0 00-14 -14H124z" fill="#2f7bff"/><path d="M150 34v-5L121 0h-5z" fill="#8fc0ff"/><rect y="101" width="150" height="20" rx="4" fill="#0c0f14"/>
<path d="${dentes.map(a => `M${a.toFixed(1)} 104V121`).join('')}" stroke="#cfa648" stroke-width="2.100"/>${[['0', 15], ['1', 45], ['2', 75], ['3V', 105], ['GND', 135]].map(([t, a]) => `<path d="M${a - 9.500} 121V107a9.500 9.500 0 0119 0V121z" fill="#e0bd66"/><path d="M${a - 7.500} 119V107a7.500 7.500 0 014 -6.600" fill="none" stroke="#f6e3a8" stroke-width="1.600"/><circle cx="${a}" cy="110" r="5.200" fill="var(--desk)" stroke="#9a7726" stroke-width="1.200"/><text x="${a}" y="95" font-size="${t === 'GND' ? 8.5 : 10}" font-weight="600" fill="#fff" text-anchor="middle">${t}</text>`).join('')}
<ellipse cx="75" cy="13" rx="11" ry="6.500" fill="none" stroke="${ouro}" stroke-width="4"/>`;
  for (let i = 0; i < 25; i++) { const b = m ? m[i] / 255 * (L.br / 255) : 0, X = 53 + i % 5 * 11, Y = 31 + (i / 5 | 0) * 11; s += `${b > .1 ? `<circle cx="${X}" cy="${Y}" r="7.500" fill="#ff3b30" opacity="${(.3 * b).toFixed(2)}"/>` : ''}<rect x="${X - 2.300}" y="${Y - 3.800}" width="4.600" height="7.600" rx="1.200" fill="${b > .02 ? '#ff4438' : '#4a5361'}" opacity="${b > .02 ? (.4 + .6 * b).toFixed(2) : .8}"/>${b > .5 ? `<rect x="${X - 1}" y="${Y - 2.400}" width="2" height="4.800" rx="1" fill="#ffc9c2"/>` : ''}`; }
  for (const [k, X] of [['A', 20], ['B', 130]]) s += `<text x="${X}" y="37" font-size="10.500" font-weight="700" fill="#fff" text-anchor="middle">${k}</text><rect x="${X - 11.500}" y="41.500" width="23" height="23" rx="3" fill="#aeb6c1"/><path d="M${X - 11.500} 58.500h23v3a3 3 0 01-3 3h-17a3 3 0 01-3 -3z" fill="#7e8896"/>${[-8.5, 8.5].map(a => [-8.5, 8.5].map(b => `<circle cx="${X + a}" cy="${53 + b}" r="1.300" fill="#5b6472"/>`).join('')).join('')}<circle cx="${X}" cy="53" r="8" fill="${L?.bt[k] ? '#2f7bff' : '#12151b'}"/><path d="M${X - 5} 50a6 6 0 014 -3.500" fill="none" stroke="#fff" stroke-width="1.400" stroke-linecap="round" opacity=".45"/>`;
  return s + `<rect x="114" y="68.500" width="32" height="13" rx="6.500" fill="${L?.bt.AB ? '#2f7bff' : '#2c3543'}"/><text x="130" y="78" font-size="8.500" font-weight="600" fill="#fff" text-anchor="middle">A+B</text></g>`;
};
const quente = (x, y, e = 1) => [['A', 20, 53, 13], ['B', 130, 53, 13], ['AB', 130, 75, 9], ['logo', 75, 13, 12]].map(([k, a, b, r]) => ({ k, x: x + a * e, y: y + b * e, r: r * e }));
const AMB = () => ({ t: 24, l: 120, x: 0, y: 0, s: 40, b: 0 });
T.micro = {
  n: 'micro:bit', w: 160, h: 130, solo: true, mb: true, p: {}, box: [5, 0, 150, 121], hot: quente(5, 0),
  pins: () => ['P0', 'P1', 'P2', '3V', 'GND.1'].map((n, i) => ({ n, x: 20 + i * 30, y: 110 })),
  draw: (c, L) => rostoMB(L, 5, 0)
};
const IOP = [0, 1, 2, 8, 12, 13, 14, 15];
T.rbit = { // disposição conferida na foto da placa: M1 à esquerda, P0 a P15, 5V/GND, S1 a S8, I2C, M2 à direita, LEDs 0 a 3 embaixo
  n: 'micro:bit + Robotbit V2', w: 520, h: 380, solo: true, mb: true, p: { jb: true }, f: [['jb', 'Jumper do buzzer em P0', 'chk']], hot: [{ k: 'A', x: 150, y: 272, r: 13 }, { k: 'B', x: 370, y: 272, r: 13 }],
  pins() {
    if (this._p) return this._p; const a = [];
    ['VM.M1', 'M1B−', 'M1B+', 'M1A−', 'M1A+'].forEach((n, i) => a.push({ n, x: 20, y: 60 + i * 20 }));
    IOP.forEach((p, i) => { const x = 60 + i * 20, X = 300 + i * 20, k = i + 1; a.push({ n: 'GND.' + k, x, y: 90 }, { n: '3V.' + k, x, y: 110 }, { n: 'P' + p, x, y: 130 }, { n: 'GND.S' + k, x: X, y: 90 }, { n: 'VM.' + k, x: X, y: 110 }, { n: 'S' + k, x: X, y: 130 }); });
    [0, 1, 2].forEach(i => a.push({ n: '5V.' + (i + 1), x: 220, y: 90 + i * 20 }, { n: 'GND.E' + (i + 1), x: 240, y: 90 + i * 20 }));
    [['GND.I'], ['P20', 'SDA (P20)'], ['P19', 'SCL (P19)'], ['3V.I']].forEach(([n, l], i) => a.push({ n, l, x: 470, y: 70 + i * 20 }));
    ['VM.M2', 'M2A+', 'M2A−', 'M2B+', 'M2B−'].forEach((n, i) => a.push({ n, x: 500, y: 60 + i * 20 }));
    return this._p = a;
  },
  draw(c, L) {
    const tx = (x, y, t, a = 'middle', z = 9) => `<text x="${x}" y="${y}" font-size="${z}" fill="#fff" text-anchor="${a}">${t}</text>`, vt = (x, y, t) => `<text transform="translate(${x} ${y}) rotate(-90)" font-size="9" fill="#fff" text-anchor="end">${t}</text>`;
    const q = p => { const k = /^(3V|5V|VM\.\d)/.test(p.n) ? '#e0333f' : /^(P\d|S\d)/.test(p.n) && p.x !== 470 ? '#f5b80a' : '#1e2126'; return `<rect x="${p.x - 9}" y="${p.y - 9}" width="18" height="18" rx="4" fill="${p.x === 470 || p.x === 20 || p.x === 500 ? '#1e2126' : k}" stroke="#0008"/><circle cx="${p.x}" cy="${p.y}" r="3" fill="#f1e2b8" stroke="#6b5a2a" stroke-width=".8"/>`; };
    const furo = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--desk)" stroke="#cfd4dc" stroke-width="2.5"/>`, led = [0, 1, 2, 3].map(i => { const [k, b] = L?.px?.[i] || [0, 0], on = k && b, h = '#' + (k & 0xffffff).toString(16).padStart(6, '0'), x = 150 + i * 72; return `${on ? `<circle cx="${x}" cy="346" r="24" fill="${h}" opacity="${.2 + b / 640}"/>` : ''}<rect x="${x - 10}" y="336" width="20" height="20" rx="2" fill="#f2f4f7"/><circle cx="${x}" cy="346" r="7.500" fill="${on ? h : '#c9c3a8'}"/>${tx(x + 24, 352, i, 'middle', 17)}`; }).join('');
    return `<path d="M14 0H506L520 14V366L506 380H14L0 366V14Z" fill="#111317"/><path d="M0 360V366L14 380H506L520 366V360L506 374H14Z" fill="#000"/>${furo(20, 20, 11)}${furo(56, 20, 8)}${furo(500, 20, 11)}${furo(464, 20, 8)}${furo(20, 360, 11)}${furo(56, 360, 8)}${furo(500, 360, 11)}${furo(464, 360, 8)}
<rect x="92" y="8" width="56" height="44" rx="2" fill="#27b35a"/><rect x="92" y="42" width="56" height="10" fill="#1b8743"/><circle cx="107" cy="25" r="9" fill="#d5d9de"/><circle cx="133" cy="25" r="9" fill="#d5d9de"/><path d="M101 25h12M127 25h12" stroke="#5b6270" stroke-width="2.5"/>${tx(120, 63, 'Vext 3 a 5 V')}
<rect x="176" y="14" width="62" height="28" rx="2" fill="#c3c8ce"/><rect x="186" y="20" width="42" height="16" fill="#22252a"/><rect x="207" y="17" width="19" height="22" rx="1" fill="#4b5160"/>${tx(207, 54, 'liga')}
<path d="M266 -5h42v28h-42z" fill="#c3c8ce"/><path d="M272 1h30v14h-30z" fill="#8c939d"/>${tx(287, 35, 'USB')}<rect x="330" y="16" width="24" height="16" rx="2" fill="#2b2f36"/><rect x="364" y="18" width="12" height="12" rx="1" fill="#8d8f93"/><circle cx="392" cy="22" r="4" fill="${L ? '#ff3b30' : '#5a2320'}"/>${tx(392, 38, 'ON')}
${this.pins().map(q).join('')}${IOP.map((p, i) => vt(63 + i * 20, 143, 'P' + p) + vt(303 + i * 20, 143, 'S' + (i + 1))).join('')}${tx(42, 80, 'GND')}${vt(48, 100, '3V3')}${tx(220, 154, '5V')}${tx(243, 154, 'GND')}${tx(446, 80, 'GND')}${vt(456, 103, 'VM')}
${tx(20, 46, 'M1')}${tx(500, 46, 'M2')}${['VM', 'B−', 'B+', 'A−', 'A+'].map((t, i) => tx(9, 63 + i * 20, t, 'middle', 7.5)).join('')}${['VM', 'A+', 'A−', 'B+', 'B−'].map((t, i) => tx(512, 63 + i * 20, t, 'middle', 7.5)).join('')}${['GND', 'SDA', 'SCL', '3V'].map((t, i) => tx(485, 72.500 + i * 20, t, 'middle', 6.5)).join('')}${tx(470, 154, 'I2C')}
<rect x="254" y="94" width="32" height="32" rx="2" fill="#2a2d33"/><circle cx="270" cy="110" r="15" fill="#17191d"/><circle cx="270" cy="110" r="3.500" fill="#4a4f59"/>${tx(270, 86, 'buzzer')}<rect x="14" y="156" width="26" height="10" rx="2" fill="${c.p.jb ? '#3b4250' : 'none'}" stroke="#8a93a3"/><circle cx="21" cy="161" r="2" fill="#f1e2b8"/><circle cx="33" cy="161" r="2" fill="#f1e2b8"/>
<rect x="8" y="172" width="504" height="110" rx="3" fill="#1b1e24"/><rect x="8" y="172" width="20" height="110" rx="3" fill="#2f343e"/><rect x="492" y="172" width="20" height="110" rx="3" fill="#2f343e"/><rect x="32" y="182" width="456" height="80" rx="12" fill="#3a56b8"/><path d="M32 244h456v6a12 12 0 01-12 12H44a12 12 0 01-12-12z" fill="#26397f"/><rect x="32" y="194" width="456" height="14" fill="#6680dc"/><path d="M28 204h14v36H28zM478 204h14v36h-14z" fill="#d5d9de"/>${tx(120, 232, 'bateria 18650', 'middle', 13)}${tx(400, 232, '3,7 V', 'middle', 13)}${tx(20, 304, '−', 'middle', 18)}${tx(500, 304, '+', 'middle', 18)}
${this.emPe(L)}<path d="M96 290H424V311H96Z" fill="#16181d"/><path d="M96 290H424V295H96Z" fill="#5d6573"/><path d="M104 316h312" stroke="#c9ced6" stroke-width="4" stroke-dasharray="2.500 5"/><path d="M96 311H424L412 372H108Z" fill="#000" opacity=".6"/>${led}<path d="M96 311H424L412 372H108Z" fill="#05070c" opacity="${L?.px?.some(([k, b]) => k && b) ? .12 : .36}"/>${tx(466, 326, 'Robotbit V2', 'middle', 11)}`;
  },
  // micro:bit em pé, vista de cima: aparecem a borda de cima, o USB e a frente bem achatada
  emPe(L) {
    const m = L?.mx, b = (k, x) => `<rect x="${x - 12}" y="264" width="24" height="15" rx="2" fill="#8b95a5"/><rect x="${x - 12}" y="264" width="24" height="4" rx="2" fill="#c3cbd8"/><ellipse cx="${x}" cy="273" rx="7" ry="4.500" fill="${L?.bt[k] ? '#2f7bff' : '#0b0e13'}"/>`; let p = '';
    for (let i = 0; i < 25; i++) { const v = m ? m[i] / 255 * (L.br / 255) : 0; p += `<rect x="${222 + i % 5 * 18}" y="${262.500 + (i / 5 | 0) * 5}" width="5" height="3" rx="1" fill="${v > .02 ? '#ff3b30' : '#3a414d'}" opacity="${v > .02 ? .4 + .6 * v : 1}"/>`; }
    return `<rect x="240" y="240" width="40" height="12" rx="2" fill="#aeb4bd"/><rect x="244" y="243" width="32" height="5" rx="1" fill="#6d747f"/><path d="M118 250H402L408 260V292H112V260Z" fill="#14181f"/><path d="M118 249H402L408 259H112Z" fill="#7d8ba5"/><path d="M118 249H402L403.500 251.500H116.500Z" fill="#b9c5da"/>${b('A', 150)}${b('B', 370)}${p}`;
  },
  st(s, c, n) { if (c.p.jb) s.R(n[this.pins().findIndex(q => q.n === 'P0')], 0, 5000); }
};
// ---- tela ao lado: a frente da micro:bit encaixada na Robotbit ----
const telaMB = L => `<rect x="3" y="-3" width="130" height="104" rx="12" fill="#66728a"/><rect x="54" y="-7" width="22" height="8" rx="1.500" fill="#c3c8ce"/>${rostoMB(L, 0, 0, 130 / 150)}`;
