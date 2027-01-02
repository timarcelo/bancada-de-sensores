// Conversa do Palco com a placa de verdade: USB (Web Serial), Bluetooth da micro:bit (BLE) e HC-05 (porta serial Bluetooth).
'use strict';
const UART = '6e400001-b5a3-f393-e0a9-e50e24dcca9e';
const Elo = {
  pronta: false, tipo: '', via: '', val: {}, cache: {}, fila: new Map(), buf: '', gesto: '', ult: 0, quedas: 0,
  tem: () => ({ usb: 'serial' in navigator, ble: !!navigator.bluetooth }),
  async abreSerial(hc) { // hc = porta do módulo HC-05
    const usb = [0x2341, 0x2a03, 0x1a86, 0x0403, 0x10c4, 0x0d28].map(usbVendorId => ({ usbVendorId })), p = await navigator.serial.requestPort(hc ? {} : { filters: usb }), mb = p.getInfo().usbVendorId === 0x0d28;
    await this.fecha(); this.estado('Abrindo a porta…'); await p.open({ baudRate: mb ? 115200 : 9600, bufferSize: 4096 }); this.porta = p; this.via = hc ? 'hc' : 'usb'; this.limite = mb ? 120 : 34; this.w = p.writable.getWriter(); const enc = new TextEncoder(); this.manda_ = s => this.w.write(enc.encode(s));
    this.lendo = (async () => { const dec = new TextDecoder(); try { while (p.readable && this.porta === p) { this.r = p.readable.getReader(); try { for (;;) { const { value, done } = await this.r.read(); if (done) break; this.chega(dec.decode(value, { stream: true })); } } finally { this.r.releaseLock(); } if (this.fechando) break; } } catch (e) { if (this.porta === p && !this.fechando) this.caiu(); } })();
    return this.saudacao(mb ? 4000 : hc ? 6000 : 7000);
  },
  async abreBLE() {
    const d = await navigator.bluetooth.requestDevice({ filters: [{ namePrefix: 'BBC micro:bit' }], optionalServices: [UART] }); await this.fecha(); this.estado('Conectando com a micro:bit…'); this.via = 'ble'; this.limite = 40; this.disp = d; d.ongattserverdisconnected = () => { if (this.disp === d && !this.fechando) this.caiu(); };
    const s = await (await d.gatt.connect()).getPrimaryService(UART), cs = await s.getCharacteristics(), tx = cs.find(c => c.properties.notify || c.properties.indicate), rx = cs.find(c => c.properties.write || c.properties.writeWithoutResponse), dec = new TextDecoder(), enc = new TextEncoder();
    await tx.startNotifications(); tx.oncharacteristicvaluechanged = e => this.chega(dec.decode(e.target.value, { stream: true })); this.manda_ = async t => { const b = enc.encode(t); for (let i = 0; i < b.length; i += 20) { const q = b.slice(i, i + 20); await (rx.writeValueWithResponse && rx.properties.write ? rx.writeValueWithResponse(q) : rx.writeValueWithoutResponse ? rx.writeValueWithoutResponse(q) : rx.writeValue(q)); } };
    return this.saudacao(6000);
  },
  saudacao(ms) { // a placa se apresenta; o Uno reinicia quando a porta abre
    this.estado('Procurando o programa de conexão na placa…'); this.pronta = false; this.buf = ''; const t0 = performance.now(); clearInterval(this.bate);
    return new Promise((ok, ko) => { const tenta = () => { if (this.pronta) return ok(this.tipo); if (!this.manda_) return ko(Error('fechou')); if (performance.now() - t0 > ms) return this.fecha().then(() => ko(Error('mudo'))); Promise.resolve(this.manda_('\nV\n')).catch(() => { }); setTimeout(tenta, 450); }; setTimeout(tenta, 300); });
  },
  chega(t) { this.buf += t; if (this.buf.length > 2000) this.buf = this.buf.slice(-500); let i; while ((i = this.buf.indexOf('\n')) >= 0) { const l = this.buf.slice(0, i).trim(); this.buf = this.buf.slice(i + 1); if (l) this.linha(l); } },
  linha(l) {
    this.ult = performance.now(); this.ultL = l; const v = l.match(/^V (uno|mb) (\d+)/); if (v) { if (!this.pronta) { this.tipo = v[1] === 'mb' ? 'mb' : 'ard'; this.pronta = true; this.val = {}; this.cache = {}; this.fila.clear(); this.bate = setInterval(() => this.escoa(), 40); this.estado(); } return; }
    for (const q of l.split(' ')) { const m = q.match(/^([a-z]\d*):(-?\d+|s)$/); if (!m) continue; if (m[1] === 'g') this.gesto = m[2]; else this.val[m[1]] = +m[2]; }
  },
  poe(k, l, forca) { if (!forca && this.cache[k] === l) return; this.cache[k] = l; this.fila.delete(k); this.fila.set(k, l); }, // só o último valor de cada pino importa
  async escoa() {
    if (this.ocupado || !this.manda_ || !this.pronta) return; let s = ''; for (const [k, l] of this.fila) { if (s && s.length + l.length + 1 > this.limite) break; s += l + '\n'; this.fila.delete(k); } const a = performance.now(); if (!s) { if (a - (this.tk || 0) < 900) return; s = 'K\n'; }
    this.tk = a; this.ocupado = true; try { await this.manda_(s); } catch (e) { if (!this.fechando) this.caiu(); } this.ocupado = false;
  },
  limpa() { this.fila.clear(); this.cache = {}; this.val = {}; this.gesto = ''; this.fila.set('x', 'X'); },
  async caiu() { if (this.caindo) return; this.caindo = true; if (sim && P.palco.on) para(); await this.fecha(); this.caindo = false; $('pav').textContent = 'A conexão com a placa caiu.'; this.estado('A conexão com a placa caiu. Confira o cabo ou o Bluetooth e conecte de novo.', 1); },
  async fecha() {
    if (!this.porta && !this.disp) { this.pronta = false; return; } this.fechando = true; clearInterval(this.bate); try { if (this.pronta) await Promise.race([this.manda_('X\n'), new Promise(r => setTimeout(r, 300))]); } catch { } this.pronta = false; this.manda_ = null; const p = this.porta, d = this.disp; this.porta = this.disp = null;
    try { if (p) { await this.r?.cancel().catch(() => { }); await this.lendo; this.w.releaseLock(); await p.close(); } d?.gatt?.disconnect(); } catch { } this.ocupado = false; this.fechando = false; this.estado();
  },
  estado(m, erro) { const o = this.pronta, n = this.tipo === 'mb' ? 'micro:bit' : 'Arduino', v = { usb: 'USB', ble: 'Bluetooth', hc: 'Bluetooth HC-05' }[this.via]; $('pcon').classList.toggle('on', o); $('pcon').textContent = o ? 'Placa ligada' : 'Placa'; $('coe').textContent = m || (o ? `${n} conectado por ${v}. Os blocos da placa agora comandam a placa de verdade.` : ''); $('coe').style.color = erro ? 'var(--red)' : ''; $('cod').hidden = $('cot').hidden = !o; if (o) this.confereFam(); },
  confereFam() { if (!placa()) { if (P.fam !== this.tipo) { P.fam = this.tipo; Palco.blocos(true); guarda(); } } else if (familia() !== this.tipo) $('coe').textContent += ` Atenção: no circuito está ${familia() === 'mb' ? 'uma micro:bit' : 'um Arduino'}. Troque a placa do circuito para os pinos dos blocos combinarem.`; }
};
// os mesmos comandos de PlacaV, para a placa de verdade; o circuito desenhado acompanha
const PlacaR = (() => {
  const mb = () => Elo.tipo === 'mb', n = p => mb() ? +String(p).slice(1) : p[0] === 'A' ? 14 + +p.slice(1) : +p, copia = (f, a) => { if (sim?.uno && !sim.uno.burnt && !!sim.mb === mb()) try { PlacaV[f](...a); } catch { } }, sem = k => { sim?.avisa('sl' + k, k); return 0; };
  const le = (k, m) => { const v = Elo.val[k]; return v === undefined ? sem(m) : v; }, num = v => Math.round(num_(v)), M_ = { ...PlacaV };
  const esc = { // comandos que escrevem
    liga(p, v) { Elo.poe('p' + n(p), `D ${n(p)} ${v ? 1 : 0}`); }, pwm(p, v) { Elo.poe('p' + n(p), `W ${n(p)} ${Math.round(lim(num_(v), 0, 100) * (mb() ? 10.23 : 2.55))}`); }, servo(p, a) { Elo.poe('p' + n(p), `S ${n(p)} ${lim(num(a), 0, 180)}`); },
    tom(p, f) { Elo.poe('p' + n(p), `T ${n(p)} ${Math.round(f || 0)}`); }, nota(f) { Elo.poe('som', `T 0 ${Math.round(f || 0)}`); }, tela(m) { Palco.mt = m ? [...m] : null; Elo.poe('tela', 'I ' + (m || Array(25).fill(0)).reduce((s, v, i) => s + (v ? 2 ** i : 0), 0)); },
    escreve(s) { Elo.poe('tela', 'E ' + s.normalize('NFD').replace(/[^\x20-\x7e]/g, '').slice(0, 38)); }, barras(v, h) { const q = { mx: [] }; M['led.plotBarGraph'][2](q, v, h); this.tela(q.mx); },
    lcdEsc(x, y, t) { Elo.poe(`l${y}_${x}`, `L ${lim(num(x), 0, 15)} ${y ? 1 : 0} ${t.normalize('NFD').replace(/[^\x20-\x7e]/g, '').slice(0, 16)}`); }, lcdLimpa() { for (const k of Object.keys(Elo.cache)) if (/^l\d/.test(k)) { delete Elo.cache[k]; Elo.fila.delete(k); } Elo.poe('lc', 'C', true); },
    motor(m, v) { Elo.poe('m' + m, `R ${m} ${lim(num(v), -255, 255)}`); }, motores0() { for (let k = 1; k < 5; k++) Elo.poe('m' + k, `R ${k} 0`); }, servoR(s, a) { Elo.poe('g' + s, `G ${s} ${lim(num(a), 0, 180)}`); }, rgb(i, c) { if (i < 0) for (let k = 0; k < 4; k++) delete Elo.cache['c' + k]; Elo.poe('c' + i, `P ${i} ${c}`); }
  };
  for (const k in esc) M_[k] = (...a) => { copia(k, a); return esc[k].apply(esc, a); };
  return Object.assign(M_, {
    le(p) { const k = n(p) - (mb() ? 0 : 14); return le('a' + k, `A placa ainda não mandou a leitura de ${p}.`); }, volt(p) { return this.le(p) / 1023 * (mb() ? 3.3 : 5); }, leD(p) { return !!le('d' + n(p), `A placa ainda não mandou a leitura do pino ${p}.`); },
    dist(t, e) { return le('u' + n(e), `A placa ainda não mandou a distância (TRIG ${t}, ECHO ${e}).`) / 10; }, dht(p, k) { return mb() ? sem('Com a micro:bit de verdade, o DHT11 ainda não funciona no Palco.') : le((k === 'u' ? 'h' : 't') + n(p), `O DHT11 do pino ${p} ainda não respondeu. Ele leva uns 2 segundos.`); },
    ds: () => sem('O DS18B20 só funciona no circuito simulado por enquanto.'), bmp: () => sem('O BMP280 só funciona no circuito simulado por enquanto.'),
    botoes() { const b = Elo.val.b || 0; return { A: !!(b & 1), B: !!(b & 2) }; }, interno(k) { return Elo.val[{ temp: 't', luz: 'l', som: 's', bus: 'c', x: 'x', y: 'y' }[k]] ?? 0; }, gestoAgora() { const g = Elo.gesto; Elo.gesto = ''; return g === 's' ? 's' : (Elo.val.x ?? 0) < -400 ? 'e' : (Elo.val.x ?? 0) > 400 ? 'd' : ''; },
    // descobre nos blocos tudo o que precisa ser lido e pede antes de o programa começar
    pede() {
      Elo.limpa(); const q = new Map(), s = P.palco.per.map(c => c.b), anda = o => { if (!o || typeof o !== 'object') return; if (o.type && o.fields !== undefined || o.type) { const f = k => fld(o, k); switch (o.type) { case 'ana_le': case 'tensao': case 'sensor': { const k = n(f('P')) - (mb() ? 0 : 14); q.set('a' + k, 'A ' + k); break; } case 'dig_le': q.set('d' + n(f('P')), `M ${n(f('P'))} ${f('U') === '1' ? 1 : 0}`); break; case 'dist': q.set('u' + n(f('E')), `U ${n(f('T'))} ${n(f('E'))}`); break; case 'dht': if (!mb()) q.set((f('K') === 'u' ? 'h' : 't') + n(f('P')), 'H ' + n(f('P'))); break; case 'botao': case 'p_bot': if (mb()) q.set('b', 'Q b'); break; case 'p_gesto': if (mb()) q.set('x', 'Q x'); break; case 'interno': if (mb()) { const k = interno_(f('S')), z = { temp: 't', luz: 'l', som: 's', bus: 'c', x: 'x', y: 'y' }[k]; q.set(z, 'Q ' + (z === 'y' ? 'x' : z)); } } } for (const k in o) anda(o[k]); };
      s.forEach(anda); for (const [k, l] of q) Elo.poe('q' + l, l, true); return [...q.keys()];
    }, para() { if (Elo.pronta) Elo.limpa(); }
  });
})();
const interno_ = k => (k = k || '', k.startsWith('temp') ? 'temp' : k.startsWith('light') ? 'luz' : k.startsWith('sound') ? 'som' : k.startsWith('comp') ? 'bus' : k.includes('.X') ? 'x' : 'y');
const Conexao = {
  liga() {
    const t = Elo.tem(), dentro = (() => { try { return self !== top; } catch { return true; } })(), q = tp => { this.tp = tp; for (const b of $('coa').children) b.setAttribute('aria-pressed', b.dataset.c === tp); $('coard').hidden = tp !== 'ard'; $('comb').hidden = tp !== 'mb'; };
    $('pcon').onclick = () => { q(Elo.pronta ? Elo.tipo : placa() ? familia() : this.tp || familia()); $('cono').hidden = (t.usb || t.ble) && !dentro; $('cono').textContent = dentro ? 'Aqui dentro o navegador pode bloquear a conexão com placas. Use o endereço do site: timarcelo.github.io/bancada-de-sensores' : 'Este navegador não conversa com placas. Use o Chrome ou o Edge no computador, ou o Chrome no Android.'; $('dcon').showModal(); };
    $('coa').onclick = e => e.target.dataset.c && q(e.target.dataset.c);
    const vai = f => async () => { try { await f(); } catch (e) { const m = e.name === 'NotFoundError' ? 'Nenhuma placa foi escolhida.' : e.message === 'mudo' ? 'Abri a porta, mas a placa não respondeu. Ela já está com o programa de conexão gravado (passo 1)? Se sim, desligue e ligue a placa e tente de novo.' : e.name === 'NetworkError' || e.name === 'InvalidStateError' ? 'A porta está ocupada ou fora de alcance. Feche a IDE do Arduino, o monitor serial, o MakeCode e o PictoBlox e tente de novo.' : e.name === 'SecurityError' ? 'O navegador bloqueou a conexão nesta página. Use o site no GitHub.' : 'Não consegui conectar: ' + e.message; if (!Elo.pronta) await Elo.fecha(); Elo.estado(m, 1); } };
    for (const [i, ok, f] of [['cou1', t.usb, () => Elo.abreSerial()], ['cou2', t.usb, () => Elo.abreSerial()], ['cohc', t.usb, () => Elo.abreSerial(true)], ['coble', t.ble, () => Elo.abreBLE()]]) { $(i).disabled = !ok; $(i).onclick = vai(f); }
    $('cod').onclick = () => { if (sim) para(); Elo.fecha(); };
    $('cot').onclick = async () => { const mb = Elo.tipo === 'mb', p = l => Elo.poe('tst', l, true), z = ms => new Promise(r => setTimeout(r, ms)); $('coe').textContent = mb ? 'Testando: um coração deve aparecer na placa.' : 'Testando: o LED “L” da placa deve piscar 3 vezes.'; if (mb) { PlacaR.tela(imagem(ICO.Heart)); Elo.poe('qb', 'Q b', true); await z(1500); } else { Elo.poe('qa', 'A 0', true); for (let k = 0; k < 6; k++) { p(`D 13 ${k % 2 ? 0 : 1}`); await z(350); } } $('coe').textContent = `Teste enviado. Última resposta da placa: “${Elo.ultL || 'nenhuma'}”.`; Elo.limpa(); };
    $('coc').onclick = async () => { try { await navigator.clipboard.writeText(INO); $('coe').textContent = 'Programa copiado. Cole na IDE do Arduino e clique em Carregar.'; } catch { $('coe').textContent = 'Não consegui copiar. Use o botão de baixar.'; } };
    $('cob').onclick = () => { const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([INO], { type: 'text/plain' })), download: 'zippzy_conexao.ino' }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
    addEventListener('pagehide', () => { if (Elo.pronta) Elo.manda_('X\n'); });
  }
};
// programa de conexão do Arduino (cópia de arduino/zippzy_conexao)
const INO = "// Conexão do Palco com o Arduino Uno - Simulador de Projetos de Robótica\n\
// Grave este programa uma vez. Depois o Palco comanda a placa pelo USB\n\
// ou pelo módulo Bluetooth HC-05 (RX e TX da placa, 9600).\n\
// Usa só bibliotecas que já vêm com a IDE: Servo e Wire.\n\
#include <Servo.h>\n\
#include <Wire.h>\n\
\n\
const byte MAXSERVO = 6;\n\
Servo servos[MAXSERVO];\n\
byte pinoServo[MAXSERVO];          // 0 = livre\n\
bool lerDigital[20];\n\
int ultDigital[20];\n\
bool lerAnalogico[6];\n\
int ultAnalogico[6];\n\
byte trig[2], echo_[2];            // dois sensores de distância\n\
byte pinoDht[2];                   // dois DHT11\n\
unsigned long tempoDht[2];\n\
char linha[56];\n\
byte tam = 0;\n\
byte lcd = 0;                      // endereço do LCD, 0 = não iniciado\n\
unsigned long ultimoComando = 0, ultimoEnvio = 0, ultimoTudo = 0, ultimaDistancia = 0;\n\
bool ativo = false, comecou = false;\n\
\n\
bool pinoOk(int p) { return p >= 2 && p <= 19; }   // 0 e 1 são da conversa com o computador\n\
\n\
void soltaServo(int p) {\n\
  for (byte i = 0; i < MAXSERVO; i++) if (pinoServo[i] == p) { servos[i].detach(); pinoServo[i] = 0; }\n\
}\n\
\n\
void paraTudo() {\n\
  for (byte i = 0; i < MAXSERVO; i++) if (pinoServo[i]) { servos[i].detach(); pinoServo[i] = 0; }\n\
  for (byte p = 2; p < 20; p++) { noTone(p); digitalWrite(p, LOW); pinMode(p, INPUT); lerDigital[p] = false; }\n\
  for (byte i = 0; i < 6; i++) lerAnalogico[i] = false;\n\
  for (byte i = 0; i < 2; i++) { trig[i] = 0; echo_[i] = 0; pinoDht[i] = 0; }\n\
  ativo = false;\n\
}\n\
\n\
// ---------- envio ----------\n\
void comeca() { if (comecou) Serial.write(' '); comecou = true; }\n\
void envia(char tipo, int n, long v) { comeca(); Serial.print(tipo); Serial.print(n); Serial.print(':'); Serial.print(v); }\n\
\n\
// ---------- LCD I2C (PCF8574) ----------\n\
bool lcdByte(byte v) { Wire.beginTransmission(lcd); Wire.write(v); return Wire.endTransmission() == 0; }\n\
void lcdMeio(byte v, byte rs) { byte b = (v & 0xF0) | 0x08 | rs; lcdByte(b | 0x04); delayMicroseconds(2); lcdByte(b); delayMicroseconds(50); }\n\
void lcdEnvia(byte v, byte rs) { lcdMeio(v, rs); lcdMeio(v << 4, rs); }\n\
bool lcdInicia() {\n\
  if (lcd) return true;\n\
  Wire.begin();\n\
#if defined(WIRE_HAS_TIMEOUT)\n\
  Wire.setWireTimeout(3000, true);\n\
#endif\n\
  const byte ends[2] = {0x27, 0x3F};\n\
  for (byte i = 0; i < 2; i++) { lcd = ends[i]; if (lcdByte(0x08)) break; lcd = 0; }\n\
  if (!lcd) return false;\n\
  delay(50);\n\
  lcdMeio(0x30, 0); delay(5); lcdMeio(0x30, 0); delay(1); lcdMeio(0x30, 0); lcdMeio(0x20, 0);\n\
  lcdEnvia(0x28, 0); lcdEnvia(0x0C, 0); lcdEnvia(0x06, 0); lcdEnvia(0x01, 0); delay(2);\n\
  return true;\n\
}\n\
\n\
// ---------- sensores ----------\n\
long distancia(byte t, byte e) {   // décimos de centímetro, 0 = nada por perto\n\
  digitalWrite(t, LOW); delayMicroseconds(3); digitalWrite(t, HIGH); delayMicroseconds(10); digitalWrite(t, LOW);\n\
  unsigned long us = pulseIn(e, HIGH, 25000UL);\n\
  return us * 10 / 58;\n\
}\n\
\n\
int nivel(byte p, byte v, unsigned int limite) {   // espera o pino sair do nível v e devolve os microssegundos\n\
  unsigned long t = micros();\n\
  while (digitalRead(p) == v) if (micros() - t > limite) return -1;\n\
  return micros() - t;\n\
}\n\
bool dht(byte p, int &temp, int &umid) {\n\
  byte d[5] = {0, 0, 0, 0, 0};\n\
  pinMode(p, OUTPUT); digitalWrite(p, LOW); delay(20); pinMode(p, INPUT_PULLUP); delayMicroseconds(30);\n\
  if (nivel(p, LOW, 120) < 0 || nivel(p, HIGH, 120) < 0) return false;\n\
  for (byte i = 0; i < 40; i++) {\n\
    int baixo = nivel(p, LOW, 100), alto = nivel(p, HIGH, 120);\n\
    if (baixo < 0 || alto < 0) return false;\n\
    d[i / 8] = (d[i / 8] << 1) | (alto > baixo);\n\
  }\n\
  if ((byte)(d[0] + d[1] + d[2] + d[3]) != d[4]) return false;\n\
  umid = d[0]; temp = (d[3] & 0x80) ? -(int)d[2] : d[2];\n\
  return true;\n\
}\n\
\n\
// ---------- comandos ----------\n\
int proximo(char *&s) { while (*s == ' ') s++; int v = atoi(s); while (*s && *s != ' ') s++; return v; }\n\
\n\
void executa(char *s) {\n\
  char c = *s++;\n\
  ultimoComando = millis();\n\
  if (c == 'V') { Serial.println(F(\"V uno 1\")); comecou = false; return; }\n\
  if (c == 'X') { paraTudo(); return; }\n\
  if (c == 'K') return;\n\
  ativo = true;\n\
  if (c == 'C') { if (lcdInicia()) { lcdEnvia(0x01, 0); delay(2); } return; }\n\
  int a = proximo(s), b = proximo(s);\n\
  switch (c) {\n\
    case 'D': if (pinoOk(a)) { soltaServo(a); noTone(a); pinMode(a, OUTPUT); digitalWrite(a, b ? HIGH : LOW); } break;\n\
    case 'W': if (pinoOk(a)) { soltaServo(a); pinMode(a, OUTPUT); analogWrite(a, constrain(b, 0, 255)); } break;\n\
    case 'T': if (pinoOk(a)) { if (b > 30) tone(a, b); else { noTone(a); digitalWrite(a, LOW); } } break;\n\
    case 'S':\n\
      if (pinoOk(a)) {\n\
        int k = -1;\n\
        for (byte i = 0; i < MAXSERVO; i++) if (pinoServo[i] == a) k = i;\n\
        if (k < 0) for (byte i = 0; i < MAXSERVO; i++) if (!pinoServo[i]) { k = i; break; }\n\
        if (k >= 0) { if (pinoServo[k] != a) { pinoServo[k] = a; servos[k].attach(a); } servos[k].write(constrain(b, 0, 180)); }\n\
      }\n\
      break;\n\
    case 'M': if (pinoOk(a)) { pinMode(a, b ? INPUT_PULLUP : INPUT); lerDigital[a] = true; ultDigital[a] = -1; } break;\n\
    case 'A': if (a >= 0 && a < 6) { lerAnalogico[a] = true; ultAnalogico[a] = -100; } break;\n\
    case 'U':\n\
      if (pinoOk(a) && pinoOk(b)) {\n\
        byte i = echo_[0] && echo_[0] != b ? 1 : 0;\n\
        trig[i] = a; echo_[i] = b; pinMode(a, OUTPUT); pinMode(b, INPUT);\n\
      }\n\
      break;\n\
    case 'H': if (pinoOk(a)) { byte i = pinoDht[0] && pinoDht[0] != a ? 1 : 0; pinoDht[i] = a; tempoDht[i] = millis() - 1500; pinMode(a, INPUT_PULLUP); } break;\n\
    case 'L':                       // L coluna linha texto\n\
      if (lcdInicia()) {\n\
        if (*s == ' ') s++;\n\
        lcdEnvia(0x80 | ((b ? 0x40 : 0) + constrain(a, 0, 15)), 0);\n\
        for (byte i = a; *s && i < 16; i++) lcdEnvia(*s++, 1);\n\
      }\n\
      break;\n\
  }\n\
}\n\
\n\
void setup() { Serial.begin(9600); }\n\
\n\
void loop() {\n\
  while (Serial.available()) {\n\
    char c = Serial.read();\n\
    if (c == '\\n\
') { linha[tam] = 0; if (tam) executa(linha); tam = 0; }\n\
    else if (c != '\\r' && tam < sizeof(linha) - 1) linha[tam++] = c;\n\
  }\n\
  unsigned long agora = millis();\n\
  if (ativo && agora - ultimoComando > 4000) paraTudo();   // a conversa caiu: desliga motores e LEDs\n\
  if (!ativo || agora - ultimoEnvio < 50) return;\n\
  ultimoEnvio = agora;\n\
  bool tudo = agora - ultimoTudo > 1000;\n\
  if (tudo) ultimoTudo = agora;\n\
  for (byte p = 2; p < 20; p++) if (lerDigital[p]) { int v = digitalRead(p); if (tudo || v != ultDigital[p]) { ultDigital[p] = v; envia('d', p, v); } }\n\
  for (byte i = 0; i < 6; i++) if (lerAnalogico[i]) { int v = analogRead(A0 + i); if (tudo || abs(v - ultAnalogico[i]) > 2) { ultAnalogico[i] = v; envia('a', i, v); } }\n\
  if (echo_[0] && agora - ultimaDistancia > 90) {\n\
    static byte vez = 0;\n\
    ultimaDistancia = agora;\n\
    vez = echo_[1] ? !vez : 0;\n\
    envia('u', echo_[vez], distancia(trig[vez], echo_[vez]));\n\
  }\n\
  for (byte i = 0; i < 2; i++) if (pinoDht[i] && agora - tempoDht[i] > 2100) {\n\
    int t, u;\n\
    tempoDht[i] = agora;\n\
    if (dht(pinoDht[i], t, u)) { envia('t', pinoDht[i], t); envia('h', pinoDht[i], u); }\n\
    break;\n\
  }\n\
  if (comecou) { Serial.println(); comecou = false; }\n\
}\n\
";
