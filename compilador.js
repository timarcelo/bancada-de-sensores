// Compilador: transforma um subconjunto de C++/Arduino em JavaScript (funções geradoras).
// Os tipos são acompanhados para imitar a placa: int tem 16 bits, 5/2 vale 2 etc.
'use strict';
class ErroC extends Error { constructor(m, line) { super(m); this.line = line; } }

const TIPOS = { int: 'int', short: 'int', word: 'uint', long: 'long', float: 'float', double: 'float', bool: 'bool', boolean: 'bool', char: 'char', byte: 'byte', uint8_t: 'byte', int8_t: 'char', int16_t: 'int', uint16_t: 'uint', int32_t: 'long', uint32_t: 'ulong', size_t: 'uint', String: 'String', void: 'void', Servo: 'Servo', LiquidCrystal_I2C: 'LCD', LiquidCrystal: 'LCD4', DHT: 'DHT', RTC_DS3231: 'RTC', DateTime: 'DateTime', Keypad: 'Keypad', MFRC522: 'RC522', Adafruit_PN532: 'PN532', HX711: 'HX', OneWire: 'OW', DallasTemperature: 'DT', Adafruit_BMP280: 'BMP' };
const OBJ = new Set(['Servo', 'LCD', 'LCD4', 'DHT', 'RTC', 'Keypad', 'RC522', 'PN532', 'HX', 'OW', 'DT', 'BMP']); // objetos de biblioteca, criados por R.new…
const CONV = { int: 'I16', uint: 'U16', long: 'I32', ulong: 'U32', byte: 'U8', char: 'I8', bool: 'B1', float: 'F' };
const POSTO = { bool: 0, char: 0, byte: 0, int: 0, uint: 1, long: 2, ulong: 3, float: 4 };
const PROMO = ['int', 'uint', 'long', 'ulong', 'float'];
const ehNum = t => t in POSTO;
const conv = (t, js) => CONV[t] ? `${CONV[t]}(${js})` : js;

const CONSTS = { HIGH: 1, LOW: 0, INPUT: 0, OUTPUT: 1, INPUT_PULLUP: 2, LED_BUILTIN: 13, true: 1, false: 0, A0: 14, A1: 15, A2: 16, A3: 17, A4: 18, A5: 19, DEC: 10, HEX: 16, BIN: 2, OCT: 8, DHT11: 11, DHT22: 22, NO_KEY: 0, PN532_MIFARE_ISO14443A: 0, ENABLE_LED_FEEDBACK: 1, DISABLE_LED_FEEDBACK: 0, IRDATA_FLAGS_IS_REPEAT: 1 };
// nome: [retorno, mín. args, máx. args, código]. Retorno '*' = maior tipo dos argumentos.
const FUNCS = {
  pinMode: ['void', 2, 2, 'R.pinMode'], digitalWrite: ['void', 2, 2, 'R.dw'], digitalRead: ['int', 1, 1, 'R.dr'],
  analogRead: ['int', 1, 1, 'R.ar'], analogWrite: ['void', 2, 2, 'R.aw'], tone: ['void', 2, 3, 'R.tone'], noTone: ['void', 1, 1, 'R.noTone'],
  delay: ['void', 1, 1, 'yield* R.delay'], delayMicroseconds: ['void', 1, 1, 'yield* R.delayUs'], pulseIn: ['ulong', 2, 3, 'yield* R.pulseIn'],
  millis: ['ulong', 0, 0, 'R.millis'], micros: ['ulong', 0, 0, 'R.micros'], random: ['long', 1, 2, 'R.random'], randomSeed: ['void', 1, 1, 'R.nop'],
  map: ['long', 5, 5, 'R.map'], constrain: ['*', 3, 3, 'R.constrain'], abs: ['*', 1, 1, 'Math.abs'], min: ['*', 2, 2, 'Math.min'], max: ['*', 2, 2, 'Math.max'],
  pow: ['float', 2, 2, 'Math.pow'], sqrt: ['float', 1, 1, 'Math.sqrt'], sq: ['*', 1, 1, 'R.sq'], sin: ['float', 1, 1, 'Math.sin'], cos: ['float', 1, 1, 'Math.cos'], tan: ['float', 1, 1, 'Math.tan'],
  atan: ['float', 1, 1, 'Math.atan'], exp: ['float', 1, 1, 'Math.exp'], log: ['float', 1, 1, 'Math.log'], log10: ['float', 1, 1, 'Math.log10'],
  round: ['long', 1, 1, 'Math.round'], floor: ['float', 1, 1, 'Math.floor'], ceil: ['float', 1, 1, 'Math.ceil'], isnan: ['bool', 1, 1, 'R.isnan'], fabs: ['float', 1, 1, 'Math.abs']
};
const MATE = new Set(['pow', 'sqrt', 'sin', 'cos', 'tan', 'atan', 'exp', 'log', 'log10', 'round', 'floor', 'ceil', 'abs', 'fabs', 'min', 'max', 'constrain', 'sq']);
const METODOS = {
  Serial: { begin: 'void', print: 'void', println: 'void', available: 'int', read: 'int', parseInt: 'long', readString: 'String', readStringUntil: 'String', flush: 'void', setTimeout: 'void' },
  Servo: { attach: 'void', write: 'void', read: 'int', detach: 'void' },
  LCD: { init: 'void', begin: 'void', backlight: 'void', noBacklight: 'void', clear: 'void', home: 'void', setCursor: 'void', print: 'void' },
  LCD4: { begin: 'void', clear: 'void', home: 'void', setCursor: 'void', print: 'void' },
  DHT: { begin: 'void', readTemperature: 'float', readHumidity: 'float' },
  SPI: { begin: 'void' }, Wire: { begin: 'void' },
  RC522: { PCD_Init: 'void', PICC_IsNewCardPresent: '*bool', PICC_ReadCardSerial: 'bool', PICC_HaltA: 'void', PCD_StopCrypto1: 'void' }, // * = gasta tempo de simulação
  PN532: { begin: 'void', SAMConfig: 'bool', getFirmwareVersion: 'ulong', readPassiveTargetID: '*bool' },
  Keypad: { getKey: 'char' },
  IR: { begin: 'void', decode: 'bool', resume: 'void' }, OW: {}, DT: { begin: 'void', requestTemperatures: '*void', getTempCByIndex: 'float', getTempFByIndex: 'float', getDeviceCount: 'int', setResolution: 'void' },
  BMP: { begin: 'bool', readTemperature: 'float', readPressure: 'float', readAltitude: 'float' },
  HX: { begin: 'void', is_ready: 'bool', wait_ready: '*void', read: '*long', read_average: '*long', get_value: '*float', get_units: '*float', tare: '*void', set_scale: 'void', get_scale: 'float', set_offset: 'void', get_offset: 'long', power_down: 'void', power_up: 'void' },
  RTC: { begin: 'bool', lostPower: 'bool', adjust: 'void', now: 'DateTime' },
  DateTime: { year: 'int', month: 'int', day: 'int', hour: 'int', minute: 'int', second: 'int', dayOfTheWeek: 'int' },
  String: { length: 'uint', toInt: 'long', toFloat: 'float', charAt: 'char', indexOf: 'int', substring: 'String', trim: 'void', equals: 'bool', toUpperCase: 'void', toLowerCase: 'void' }
};

function tokens(src) {
  const out = [], defs = {};
  const re = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|([ \t\r]+)|(\n)|(#[^\n]*)|(0[xX][\da-fA-F]+[uUlL]*|0b[01]+[uUlL]*|(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?[uUlLfF]*)|([A-Za-z_]\w*)|("(?:\\.|[^"\\\n])*")|('(?:\\.|[^'\\\n])')|(<<=|>>=|\+\+|--|&&|\|\||[-+*\/%&|^=!<>]=|<<|>>|::|->|[-+*\/%=<>!&|^~?:;,.(){}\[\]])/y;
  let line = 1, m;
  const push = (t, v, l) => {
    if (t === 'id' && Object.hasOwn(defs, v)) { for (const d of defs[v]) out.push({ ...d, line: l }); return; }
    out.push({ t, v, line: l });
  };
  while (re.lastIndex < src.length) {
    const at = re.lastIndex; m = re.exec(src);
    if (!m) throw new ErroC(src[at] === '"' || src[at] === "'" ? 'Faltou fechar as aspas.' : `Não reconheci o caractere “${src[at]}”.`, line);
    if (m[1]) line += m[1].split('\n').length - 1;
    else if (m[3]) line++;
    else if (m[4]) {
      const d = m[4].replace(/\/\/.*|\/\*.*?\*\//g, '').match(/^#\s*(\w+)\s*(.*)$/);
      if (d && d[1] === 'define') {
        const p = d[2].match(/^(\w+)(\(?)\s*(.*)$/);
        if (!p) throw new ErroC('#define incompleto.', line);
        if (p[2] && /^\w+\(/.test(d[2]) && !/^\w+\s+\(/.test(d[2])) throw new ErroC('#define com parâmetros ainda não funciona aqui. Use uma função.', line);
        defs[p[1]] = tokens(d[2].slice(p[1].length)).filter(k => k.t !== 'fim').flatMap(k => k.t === 'id' && Object.hasOwn(defs, k.v) ? defs[k.v] : [k]);
      } else if (!d || d[1] !== 'include') throw new ErroC('Esta diretiva # não funciona aqui.', line);
    }
    else if (m[5]) push('num', m[5], line);
    else if (m[6]) push('id', m[6], line);
    else if (m[7]) push('str', m[7], line);
    else if (m[8]) push('chr', m[8], line);
    else if (m[9]) push('op', m[9], line);
  }
  out.push({ t: 'fim', v: 'fim do programa', line });
  return out;
}
const ESC = { n: '\n', t: '\t', r: '\r', 0: '\0', '\\': '\\', '"': '"', "'": "'" };
const solta = s => s.slice(1, -1).replace(/\\(.)/g, (_, c) => ESC[c] ?? c);

class Parser {
  constructor(toks, sigs, strict, formula) { this.k = toks; this.i = 0; this.sigs = sigs; this.strict = strict; this.formula = formula; this.scopes = [new Map()]; this.n = 0; this.glob = []; this.out = []; this.loop = 0; }
  get p() { return this.k[this.i]; }
  is(v) { const p = this.p; return (p.t === 'op' || p.t === 'id') && p.v === v; }
  eat(v) { if (this.is(v)) { this.i++; return true; } return false; }
  fail(m, tk = this.p) { throw new ErroC(m, tk.line); }
  need(v, ctx = '') {
    if (this.eat(v)) return;
    const prev = this.k[this.i - 1] || this.p;
    if (v === ';') this.fail(`Faltou ponto e vírgula depois de “${prev.v}”.`, prev);
    this.fail(`Esperava “${v}”${ctx} e encontrei “${this.p.v}”.`);
  }
  id() { const p = this.p; if (p.t !== 'id') this.fail(`Esperava um nome e encontrei “${p.v}”.`); this.i++; return p.v; }
  look(n) { for (let s = this.scopes.length - 1; s >= 0; s--) if (this.scopes[s].has(n)) return this.scopes[s].get(n); }
  decl(n, type, extra) {
    const s = this.scopes.at(-1);
    if (s.has(n)) this.fail(`“${n}” já foi declarada neste bloco.`, this.k[this.i - 1]);
    const v = { js: `v${this.n++}_${n}`, type, ...extra }; s.set(n, v); return v;
  }
  isType() { const p = this.p; return p.t === 'id' && (['const', 'static', 'unsigned', 'signed', 'volatile'].includes(p.v) || Object.hasOwn(TIPOS, p.v)) && !(this.k[this.i + 1].v === '(' && p.v !== 'const'); }
  type() {
    const q = { const: false, static: false }; let uns = false, base = null;
    for (;;) {
      if (this.eat('const')) q.const = true; else if (this.eat('static')) q.static = true; else if (this.eat('volatile') || this.eat('signed')) { }
      else if (this.eat('unsigned')) uns = true;
      else if (this.p.t === 'id' && Object.hasOwn(TIPOS, this.p.v) && (!base || base === 'long' || (base === 'int' && this.p.v === 'int'))) { const b = TIPOS[this.p.v]; base = base === 'long' ? 'long' : b; this.i++; }
      else break;
    }
    if (!base) { if (!uns) this.fail(`Não conheço o tipo “${this.p.v}”.`); base = 'int'; }
    if (uns) base = { int: 'uint', long: 'ulong', char: 'byte' }[base] || base;
    if (base === 'char' && this.eat('*')) { base = 'String'; this.eat('const'); }
    if (this.is('&') || this.is('*')) this.fail('Ponteiros e referências ainda não funcionam aqui.');
    q.type = base; return q;
  }
  program() {
    let body = '';
    while (this.p.t !== 'fim') {
      if (this.eat(';')) continue;
      if (['struct', 'class', 'enum', 'typedef', 'template', 'using'].includes(this.p.v)) this.fail(`“${this.p.v}” ainda não funciona neste simulador.`);
      if (!this.isType()) this.fail(this.p.v === '}' ? 'Há uma chave “}” sobrando.' : `Não entendi “${this.p.v}” fora de uma função.`);
      const save = this.i, q = this.type(), n = this.id();
      if (this.is('(') && !OBJ.has(q.type)) this.func(q, n); else { this.i = save; body += this.vars(true); }
    }
    for (const f of ['setup', 'loop']) if (!Object.hasOwn(this.sigs, f)) this.fail(`Faltou a função void ${f}().`);
    return `function*(R,H){const{I16,U16,I32,U32,I8,U8,B1,F,S,dv,md,ix}=H;${this.glob.join('')}${this.out.join('\n')}\n${body}yield* f_setup();for(;;){yield* f_loop();if(R.tick(20))yield;}}`;
  }
  func(q, n) {
    const tk = this.k[this.i - 1];
    this.need('('); this.scopes.push(new Map()); const ps = [];
    if (this.is('void') && this.k[this.i + 1].v === ')') this.i++;
    while (!this.is(')')) {
      const t = this.type(); const pn = this.id(); let ty = t.type;
      while (this.eat('[')) { if (!this.is(']')) this.expr(); this.need(']'); ty += '[]'; }
      ps.push(this.decl(pn, ty)); if (!this.eat(',')) break;
    }
    this.need(')');
    const old = this.sigs[n];
    this.sigs[n] = { ret: q.type, ps: ps.map(p => p.type), def: old?.def };
    if (this.eat(';')) { this.scopes.pop(); return; }
    if (this.strict) { if (this.seen?.has(n)) this.fail(`A função “${n}” foi escrita duas vezes.`, tk); (this.seen ??= new Set()).add(n); }
    this.sigs[n].def = true; this.ret = q.type;
    const b = this.block(); this.scopes.pop();
    this.out.push(`function* f_${n}(${ps.map(p => p.js).join(',')}){${b}${q.type === 'void' ? '' : `return ${q.type === 'String' ? '""' : 0};`}}`);
  }
  block() {
    const open = this.p; this.need('{'); this.scopes.push(new Map()); let s = '';
    while (!this.is('}')) { if (this.p.t === 'fim') this.fail('Faltou fechar a chave “{” aberta nesta linha.', open); s += this.stmt(); }
    this.i++; this.scopes.pop(); return s;
  }
  init(type) {
    if (type.endsWith('[]') && this.eat('{')) { const a = []; while (!this.is('}')) { a.push(this.init(type.slice(0, -2))); if (!this.eat(',')) break; } this.need('}'); return `[${a.join(',')}]`; }
    return this.to(type, this.assign());
  }
  to(type, e, tk) {
    if (type === e.type) return e.js;
    if (type === 'String') return ehNum(e.type) ? `S(${e.js},"${e.type}")` : e.js;
    if (ehNum(type) && ehNum(e.type)) return conv(type, e.js);
    if (e.type === 'void') this.fail('Esta função não devolve nenhum valor.', tk);
    this.fail(`Não dá para usar ${this.nome(e.type)} onde se espera ${this.nome(type)}.`, tk || this.k[this.i - 1]);
  }
  nome(t) { return t.endsWith('[]') ? 'uma lista' : t === 'String' ? 'um texto' : ehNum(t) ? `um número (${t})` : `um ${t}`; }
  vars(global) {
    const q = this.type(); let s = '';
    if (q.type === 'void') this.fail('Uma variável não pode ser do tipo void.');
    do {
      const n = this.id(), dims = [];
      while (this.eat('[')) { dims.push(this.is(']') ? null : this.expr().js); this.need(']'); }
      const ty = q.type + '[]'.repeat(dims.length); let v;
      if (OBJ.has(q.type)) {
        if (dims.length) this.fail('Listas de objetos como Servo ou LCD ainda não funcionam aqui.');
        v = this.decl(n, q.type); let a = [];
        if (this.eat('=')) { const t = this.id(); if (TIPOS[t] !== q.type) this.fail(`Esperava “${q.type}(...)” depois do “=”.`); this.need('('); a = this.args(); } else if (this.eat('(')) a = this.args();
        if (q.type === 'Keypad' && a.length !== 5) this.fail('Keypad precisa de 5 valores: makeKeymap(teclas), linhas, colunas, 4, 4.');
        s += `let ${v.js}=R.new${q.type}(${a.map(x => x.js).join(',')});`; continue;
      }
      let init = null;
      const zero = q.type === 'String' ? '""' : q.type === 'DateTime' ? 'R.data()' : '0';
      const mk = d => d.length ? `Array.from({length:${d[0] ?? 0}},()=>${mk(d.slice(1))})` : zero;
      if (this.eat('=')) {
        if (dims.length && this.p.t === 'str' && q.type === 'char') { v = this.decl(n, 'String', { const: q.const }); init = JSON.stringify(solta(this.p.v)); this.i++; }
        else { init = this.init(ty); if (dims.length && dims[0]) init = `R.fill(${init},${mk(dims)})`; }
      } else if (q.const) this.fail(`A constante “${n}” precisa de um valor.`);
      v ??= this.decl(n, ty, { const: q.const });
      const code = `let ${v.js}=${init ?? mk(dims)};`;
      if (q.static && !global) this.glob.push(code); else s += code;
    } while (this.eat(','));
    this.need(';'); return s;
  }
  body() { this.scopes.push(new Map()); this.loop++; const s = this.stmt(); this.loop--; this.scopes.pop(); return `{if(R.tick(4))yield;${s}}`; }
  cond() { this.need('('); const tk = this.p; const e = this.expr(); this.need(')'); this.num(e, tk); return e.js; }
  num(e, tk) { if (!ehNum(e.type)) this.fail(`Esperava um número ou condição, mas aqui há ${this.nome(e.type)}.`, tk); }
  stmt() {
    const p = this.p;
    if (this.is('{')) return `{${this.block()}}`;
    if (this.eat(';')) return '';
    if (this.eat('if')) {
      const c = this.cond(); if (this.is(';')) this.fail('Há um “;” logo depois do if, então ele não faz nada.');
      let s = `if(${c}){${this.stmt()}}`; if (this.eat('else')) s += `else{${this.stmt()}}`; return s;
    }
    if (this.eat('while')) return `while(${this.cond()})${this.body()}`;
    if (this.eat('do')) { const b = this.body(); this.need('while'); const c = this.cond(); this.need(';'); return `do${b}while(${c});`; }
    if (this.eat('for')) {
      this.need('('); this.scopes.push(new Map());
      let a = ''; if (this.isType()) a = this.vars(); else if (!this.eat(';')) { a = this.expr().js + ';'; this.need(';'); }
      const c = this.is(';') ? '1' : this.expr().js; this.need(';'); const u = this.is(')') ? '' : this.expr().js; this.need(')');
      const b = this.body(); this.scopes.pop(); return `{${a}for(;${c};${u})${b}}`;
    }
    if (this.eat('switch')) {
      const c = this.cond(); this.need('{'); this.loop++; this.scopes.push(new Map()); let s = '';
      while (!this.eat('}')) {
        if (this.p.t === 'fim') this.fail('Faltou fechar a chave “{” do switch.', p);
        if (this.eat('case')) { s += `case ${this.tern().js}:`; this.need(':'); } else if (this.eat('default')) { this.need(':'); s += 'default:'; } else s += this.stmt();
      }
      this.scopes.pop(); this.loop--; return `switch(${c}){${s}}`;
    }
    if (this.is('break') || this.is('continue')) { if (!this.loop) this.fail(`“${p.v}” só funciona dentro de um laço.`); this.i++; this.need(';'); return p.v + ';'; }
    if (this.eat('return')) {
      if (this.eat(';')) return 'return 0;';
      if (this.ret === 'void') this.fail('Uma função void não devolve valor.');
      const e = this.to(this.ret, this.expr(), p); this.need(';'); return `return ${e};`;
    }
    if (this.is('else')) this.fail('Há um “else” sem “if”. Confira as chaves.');
    if (this.isType()) return this.vars();
    const e = this.expr(); this.need(';'); return e.js + ';';
  }
  expr() { let e = this.assign(); while (this.eat(',')) { const b = this.assign(); e = { js: `(${e.js},${b.js})`, type: b.type }; } return e; }
  assign() {
    const tk = this.p, l = this.tern(), o = this.p;
    if (o.t === 'op' && /^([-+*\/%&|^]|<<|>>)?=$/.test(o.v)) {
      this.i++; const r = this.assign();
      if (!l.lv) this.fail('Só dá para guardar um valor em uma variável. Para comparar, use “==”.', tk);
      if (l.const) this.fail(`“${tk.v}” é constante e não pode mudar.`, tk);
      const v = o.v === '=' ? r : this.bin(l, o.v.slice(0, -1), r, o);
      return { js: `(${l.js}=${this.to(l.type, v, o)})`, type: l.type };
    }
    return l;
  }
  tern() {
    const c = this.binp(0); if (!this.eat('?')) return c;
    const a = this.assign(); this.need(':'); const b = this.assign();
    const t = a.type === b.type ? a.type : ehNum(a.type) && ehNum(b.type) ? this.sup(a, b) : 'String';
    return { js: `(${c.js}?${this.to(t, a)}:${this.to(t, b)})`, type: t };
  }
  sup(a, b) { return PROMO[Math.max(POSTO[a.type], POSTO[b.type])]; }
  binp(lv) {
    const L = [['||'], ['&&'], ['|'], ['^'], ['&'], ['==', '!='], ['<', '>', '<=', '>='], ['<<', '>>'], ['+', '-'], ['*', '/', '%']];
    if (lv === L.length) return this.un();
    let a = this.binp(lv + 1);
    while (this.p.t === 'op' && L[lv].includes(this.p.v)) { const o = this.p; this.i++; a = this.bin(a, o.v, this.binp(lv + 1), o); }
    return a;
  }
  bin(a, o, b, tk) {
    if (a.type === 'String' || b.type === 'String') {
      const x = this.to('String', a, tk), y = this.to('String', b, tk);
      if (o === '+') return { js: `(${x}+${y})`, type: 'String' };
      if (['==', '!=', '<', '>'].includes(o)) return { js: `B1(${x}${o}${y})`, type: 'bool' };
      this.fail(`Não dá para usar “${o}” com texto.`, tk);
    }
    if (!ehNum(a.type) || !ehNum(b.type)) this.fail(`Não dá para usar “${o}” com ${this.nome(ehNum(a.type) ? b.type : a.type)}.`, tk);
    const { js: x } = a, { js: y } = b;
    if (o === '&&' || o === '||') return { js: `B1(${x}${o}${y})`, type: 'bool' };
    if (/^([=!]=|[<>]=?)$/.test(o)) return { js: `B1(${x}${o}${y})`, type: 'bool' };
    const t = o === '<<' || o === '>>' ? PROMO[POSTO[a.type]] : this.sup(a, b);
    if (t === 'float') {
      if (!'+-*/'.includes(o)) this.fail(`“${o}” só funciona com números inteiros.`, tk);
      return { js: `(${x}${o}${y})`, type: t };
    }
    if (o === '/') return { js: conv(t, `dv(${x},${y},${tk.line})`), type: t };
    if (o === '%') return { js: conv(t, `md(${x},${y},${tk.line})`), type: t };
    if (o === '*') return { js: conv(t, `Math.imul(${x},${y})`), type: t };
    return { js: conv(t, `(${x}${o}${y})`), type: t };
  }
  un() {
    const p = this.p;
    if (this.eat('++') || this.eat('--')) { const e = this.un(); if (!e.lv || e.const) this.fail(`“${p.v}” precisa de uma variável.`, p); return { js: `(${e.js}=${conv(e.type, `${e.js}${p.v[0]}1`)})`, type: e.type }; }
    if (this.eat('-')) { const e = this.un(); this.num(e, p); const t = PROMO[POSTO[e.type]]; return { js: conv(t, `-(${e.js})`), type: t }; }
    if (this.eat('&')) { const e = this.un(); if (!e.lv) this.fail('“&” precisa de uma variável.', p); return { js: `{get:()=>${e.js},set:q=>{${e.js}=q}}`, type: 'ref' }; }
    if (this.eat('+')) return this.un();
    if (this.eat('!')) { const e = this.un(); this.num(e, p); return { js: `B1(!${e.js})`, type: 'bool' }; }
    if (this.eat('~')) { const e = this.un(), t = PROMO[POSTO[e.type]]; return { js: conv(t, `~${e.js}`), type: t }; }
    if (this.is('(')) {
      const nx = this.k[this.i + 1];
      if (nx.t === 'id' && (Object.hasOwn(TIPOS, nx.v) || nx.v === 'unsigned') && this.k[this.i + 2].v !== '(') { this.i++; const t = this.type().type; this.need(')'); return { js: this.to(t, this.un(), nx), type: t }; }
    }
    return this.post(this.prim());
  }
  args() { const a = []; while (!this.is(')')) { a.push(this.assign()); if (!this.eat(',')) break; } this.need(')'); return a; }
  post(e) {
    for (;;) {
      const p = this.p;
      if (this.eat('[')) {
        const i = this.expr(); this.need(']');
        if (e.type === 'String') { e = { js: `(${e.js}.charCodeAt(${i.js})||0)`, type: 'char' }; continue; }
        if (!e.type.endsWith('[]')) this.fail('Só listas podem usar colchetes.', p);
        e = { js: `${e.js}[ix(${i.js},${e.js},${p.line})]`, type: e.type.slice(0, -2), lv: true, const: e.const };
      } else if (this.is('++') || this.is('--')) {
        this.i++; if (!e.lv || e.const) this.fail(`“${p.v}” precisa de uma variável.`, p);
        const o = p.v[0], r = o === '+' ? '-' : '+';
        e = { js: `(${e.js}=${conv(e.type, `${e.js}${o}1`)},${conv(e.type, `${e.js}${r}1`)})`, type: e.type };
      } else if (this.eat('.')) {
        const m = this.id();
        if (e.type === 'RC522' && m === 'uid') { this.need('.'); const q = this.id(); if (q === 'size') e = { js: `${e.js}.tam()`, type: 'byte' }; else if (q === 'uidByte') e = { js: `${e.js}.uid`, type: 'byte[]' }; else this.fail(`“uid.${q}” não funciona neste simulador.`, p); continue; }
        if (e.type === 'IR' && m === 'decodedIRData') { this.need('.'); const q = this.id(); if (!['command', 'flags', 'address'].includes(q)) this.fail(`“decodedIRData.${q}” não funciona neste simulador.`, p); e = { js: `${e.js}.dado.${q}`, type: 'uint' }; continue; }
        const ms = Object.hasOwn(METODOS, e.type) ? METODOS[e.type] : {};
        if (!Object.hasOwn(ms, m)) this.fail(`${e.type === 'Serial' ? 'Serial' : this.nome(e.type)} não tem “.${m}()” neste simulador.`, p);
        this.need('('); const a = this.args();
        if (e.type === 'String') {
          if (['trim', 'toUpperCase', 'toLowerCase'].includes(m)) { if (!e.lv) this.fail(`Use .${m}() em uma variável.`, p); e = { js: `(${e.js}=${e.js}.${m}())`, type: 'void' }; }
          else e = { js: `R.str.${m}(${[e.js, ...a.map(x => x.type === 'char' ? this.to('String', x) : x.js)].join(',')})`, type: ms[m] };
        } else if (/^print/.test(m)) {
          if (!a.length && m === 'print') this.fail('print() precisa de um valor.', p);
          if (a[0] && (a[0].type === 'void' || a[0].type.endsWith('[]'))) this.fail(`Não dá para imprimir ${a[0].type === 'void' ? 'uma função que não devolve valor' : 'uma lista inteira'}.`, p);
          e = { js: `${e.js}.${m}(${a.length ? `S(${a[0].js},"${a[0].type}"${a[1] ? ',' + a[1].js : ''})` : '""'})`, type: 'void' };
        } else { const g = ms[m][0] === '*', q = `${e.js}.${m}(${a.map(x => x.js).join(',')})`; e = { js: g ? `(yield* ${q})` : q, type: g ? ms[m].slice(1) : ms[m] }; }
      } else return e;
    }
  }
  prim() {
    const p = this.p; this.i++;
    if (p.t === 'num') {
      const b = p.v.replace(/^0x[\da-f]+/i, h => Number(h)).replace(/^0b[01]+/i, h => Number(h)), v = parseFloat(b);
      if (this.formula || /[.eEfF]/.test(b)) return { js: `(${v})`, type: 'float' };
      const u = /u/i.test(b), l = /l/i.test(b) || v > (u ? 65535 : 32767);
      return { js: String(v), type: u || v > 2147483647 ? l ? 'ulong' : 'uint' : l ? 'long' : 'int' };
    }
    if (p.t === 'str') { let s = solta(p.v); while (this.p.t === 'str') s += solta(this.k[this.i++].v); return { js: JSON.stringify(s), type: 'String' }; }
    if (p.t === 'chr') return { js: String(solta(p.v).charCodeAt(0)), type: 'char' };
    if (p.v === '(') { const e = this.expr(); this.need(')'); return { ...e, js: e.lv ? e.js : `(${e.js})` }; }
    if (p.t === 'id') {
      const v = this.look(p.v);
      if (v) return { js: v.js, type: v.type, lv: true, const: v.const };
      if (this.is('(')) {
        this.i++; const a = this.args();
        if (Object.hasOwn(this.sigs, p.v) && !this.formula) {
          const s = this.sigs[p.v];
          if (this.strict && !s.def) this.fail(`A função “${p.v}” foi anunciada, mas não foi escrita.`, p);
          if (a.length !== s.ps.length) this.fail(`“${p.v}” espera ${s.ps.length} valor(es) e recebeu ${a.length}.`, p);
          return { js: `(yield* f_${p.v}(${a.map((x, i) => this.to(s.ps[i], x, p)).join(',')}))`, type: s.ret };
        }
        if (p.v === 'makeKeymap' && a.length === 1) return a[0];
        if (p.v === 'DateTime') return { js: `R.data(${a.map(x => x.js).join(',')})`, type: 'DateTime' };
        if (p.v === 'F' || p.v === 'String') return { js: a.length ? a[1] && ehNum(a[0].type) ? `S(${a[0].js},"${a[0].type}",${a[1].js})` : this.to('String', a[0], p) : '""', type: 'String' };
        if (Object.hasOwn(TIPOS, p.v) && ehNum(TIPOS[p.v]) && a.length === 1) return { js: this.to(TIPOS[p.v], a[0], p), type: TIPOS[p.v] };
        if (Object.hasOwn(FUNCS, p.v) && (!this.formula || MATE.has(p.v))) {
          const [ret, mn, mx, js] = FUNCS[p.v];
          if (a.length < mn || a.length > mx) this.fail(`“${p.v}” espera ${mn === mx ? mn : `${mn} ou ${mx}`} valor(es) e recebeu ${a.length}.`, p);
          a.forEach(x => this.num(x, p));
          const t = ret === '*' ? a.reduce((q, x) => this.sup({ type: q }, x), 'int') : ret;
          return { js: `(${js}(${a.map(x => x.js).join(',')}))`, type: t };
        }
        if (!this.strict) return { js: '0', type: 'int' };
        const all = [...Object.keys(FUNCS), ...Object.keys(this.sigs)], c = all.find(f => f.toLowerCase() === p.v.toLowerCase());
        this.fail(`Não conheço a função “${p.v}”.${c ? ` Você quis dizer “${c}”?` : ''}`, p);
      }
      if (!this.formula && (p.v === 'SPI' || p.v === 'Wire')) return { js: 'R.barra', type: p.v };
      if (!this.formula && p.v === 'IrReceiver') return { js: 'R.IR', type: 'IR' };
      if (!this.formula && p.v === 'Serial') return { js: 'R.Serial', type: 'Serial' };
      if (!this.formula && Object.hasOwn(CONSTS, p.v)) return { js: String(CONSTS[p.v]), type: p.v === 'true' || p.v === 'false' ? 'bool' : 'int' };
      if (p.v === '__DATE__' || p.v === '__TIME__') return { js: '""', type: 'String' };
      if (p.v === 'PI') return { js: String(Math.PI), type: 'float' };
      if (Object.hasOwn(FUNCS, p.v)) this.fail(`Faltaram os parênteses depois de “${p.v}”.`, p);
      if (!this.strict && !this.formula) return { js: '0', type: 'int', lv: true };
      this.fail(this.formula ? `Na fórmula só existe a variável x. Não conheço “${p.v}”.` : p.v === 'uid' || p.v === 'codigo' ? 'O bloco “código recebido” só funciona dentro do bloco “quando cartão…”.' : `A variável “${p.v}” não foi declarada.`, p);
    }
    this.fail(p.t === 'fim' ? 'O programa terminou no meio de um comando. Confira parênteses e chaves.' : `Não esperava “${p.v}” aqui.`, p);
  }
}

// O código gerado só contém identificadores criados pelo compilador, então texto de projetos importados nunca vira JavaScript.
function carregaJS(src) {
  const s = document.createElement('script'); window.__m = null;
  s.textContent = 'window.__m=(' + src + ')'; document.head.append(s); s.remove();
  const f = window.__m; window.__m = null;
  if (!f) throw new ErroC('Não consegui montar o programa. Tente simplificar o último trecho escrito.', 1);
  return f;
}
function compila(src) {
  const t = tokens(src), sigs = {};
  new Parser(t, sigs, false).program();
  return carregaJS(new Parser(t, sigs, true).program());
}
function compilaFormula(src) {
  const t = tokens(String(src)); const p = new Parser(t, {}, true, true);
  p.scopes[0].set('x', { js: 'x', type: 'float', const: true });
  if (t[0].t === 'fim') throw new ErroC('Escreva a fórmula.', 1);
  const e = p.tern(); if (p.p.t !== 'fim') p.fail(p.is(',') ? 'Use ponto nos números decimais, não vírgula.' : `Não esperava “${p.p.v}” na fórmula.`);
  if (!ehNum(e.type)) p.fail('A fórmula precisa resultar em um número.');
  return carregaJS(`function(x,H,R){const{I16,U16,I32,U32,I8,U8,B1,F}=H;return ${e.js}}`);
}
const U32 = x => x >>> 0;
const H = {
  I16: x => (x << 16) >> 16, U16: x => x & 65535, I32: x => x | 0, U32, I8: x => (x << 24) >> 24, U8: x => x & 255, B1: x => x ? 1 : 0, F: x => +x,
  dv: (a, b, l) => { if (!b) throw new ErroC('Divisão por zero.', l); return Math.trunc(a / b); },
  md: (a, b, l) => { if (!b) throw new ErroC('Resto de divisão por zero.', l); return a % b; },
  ix: (i, a, l) => { if (i < 0 || i >= a.length) throw new ErroC(`A posição ${i} não existe: a lista vai de 0 a ${a.length - 1}.`, l); return i; },
  S: (v, t, f) => t === 'float' ? (isNaN(v) ? 'nan' : !isFinite(v) ? 'inf' : v.toFixed(Math.max(0, Math.min(10, f ?? 2)))) : t === 'char' && f === undefined ? String.fromCharCode(v & 255) : typeof v === 'number' && [2, 8, 16].includes(f) ? (v >>> 0).toString(f).toUpperCase() : String(v)
};
