// Blocos de programar: definição dos blocos (Blockly) e tradução dos blocos para Arduino ou MakeCode.
// A tradução lê o JSON salvo dos blocos, então funciona mesmo sem a biblioteca carregada.
'use strict';
const opt = a => a.map(x => Array.isArray(x) ? x : [String(x), String(x)]);
const PA = { d: opt(['2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13']), a: opt(['A0', 'A1', 'A2', 'A3', 'A4', 'A5']), w: opt(['3', '5', '6', '9', '10', '11']) };
const PM = { d: opt(['P0', 'P1', 'P2', 'P8', 'P12', 'P13', 'P14', 'P15']), a: opt(['P0', 'P1', 'P2']), w: opt(['P0', 'P1', 'P2', 'P8', 'P12', 'P13', 'P14', 'P15']) };
const pinosDe = f => f === 'mb' ? PM : PA;
const CORB = [['vermelho', 'Red'], ['laranja', 'Orange'], ['amarelo', 'Yellow'], ['verde', 'Green'], ['azul', 'Blue'], ['violeta', 'Violet'], ['branco', 'White'], ['apagado', 'Black']];
const CORG = [['vermelho', '100'], ['verde', '010'], ['azul', '001'], ['amarelo', '110'], ['ciano', '011'], ['magenta', '101'], ['branco', '111'], ['apagado', '000']];
const NOTAS = [['dó', '262'], ['ré', '294'], ['mi', '330'], ['fá', '349'], ['sol', '392'], ['lá', '440'], ['si', '494'], ['dó agudo', '523']];
const ICOB = [['coração', 'Heart'], ['coração pequeno', 'SmallHeart'], ['certo', 'Yes'], ['errado', 'No'], ['feliz', 'Happy'], ['triste', 'Sad'], ['bravo', 'Angry'], ['dormindo', 'Asleep'], ['surpreso', 'Surprised'], ['caveira', 'Skull'], ['casa', 'House'], ['quadrado', 'Square'], ['losango', 'Diamond'], ['alvo', 'Target'], ['pato', 'Duck'], ['fantasma', 'Ghost']];
const SETB = [['norte', 'North'], ['nordeste', 'NorthEast'], ['leste', 'East'], ['sudeste', 'SouthEast'], ['sul', 'South'], ['sudoeste', 'SouthWest'], ['oeste', 'West'], ['noroeste', 'NorthWest']];
const MOTB = opt(['M1A', 'M1B', 'M2A', 'M2B']);
const sensLin = () => { const l = [...meus, ...PRONTOS].filter(d => (d.out === 'analog' || d.out === 'dupla') && d.mode === 'lin').map(d => [`${d.name} (${d.unit})`, d.id]); return l.length ? l : [['nenhum', '-']]; };

// tipo: [famílias, categoria, texto (%1...), campos/entradas, forma, padrões]. Forma: s = comando, n = número, b = condição, t = texto, h = evento.
const D = (k, o) => ({ k, o }), E_ = (k, v) => ({ k, e: v });
const BL = {
  iniciar: ['*', 'Eventos', 'ao iniciar %1 %2', [0, { k: 'DO', s: 1 }], 'h'], sempre: ['*', 'Eventos', 'sempre %1 %2', [0, { k: 'DO', s: 1 }], 'h'],
  ao_botao: ['mb', 'Eventos', 'quando o botão %1 for pressionado %2 %3', [D('B', [['A', 'A'], ['B', 'B'], ['A+B', 'AB']]), 0, { k: 'DO', s: 1 }], 'h'],
  ao_gesto: ['mb', 'Eventos', 'quando a placa %1 %2 %3', [D('G', [['for agitada', 'Shake'], ['inclinar à esquerda', 'TiltLeft'], ['inclinar à direita', 'TiltRight']]), 0, { k: 'DO', s: 1 }], 'h'],
  esperar: ['*', 'Tempo', 'esperar %1 ms', [E_('T', 500)], 's'], tempo: ['*', 'Tempo', 'tempo desde o início (ms)', [], 'n'],
  led: ['*', 'LEDs', 'LED do pino %1 %2', [D('P', 'd'), D('V', [['aceso', '1'], ['apagado', '0']])], 's'], led_pisca: ['*', 'LEDs', 'piscar LED do pino %1 %2 vezes, a cada %3 ms', [D('P', 'd'), E_('N', 3), E_('T', 300)], 's'], led_brilho: ['*', 'LEDs', 'LED do pino %1 com brilho %2 %%', [D('P', 'w'), E_('V', 50)], 's'],
  led_rgb: ['*', 'LEDs', 'LED RGB nos pinos R %1 G %2 B %3 cor %4', [D('R', 'd'), D('G', 'd'), D('B', 'd'), D('C', CORG)], 's'],
  numero_t: ['mb', 'Tela de LEDs', 'mostrar número %1', [E_('V', 5)], 's'], texto_t: ['mb', 'Tela de LEDs', 'mostrar texto %1', [E_('V', 'Ola!')], 's'], icone: ['mb', 'Tela de LEDs', 'mostrar ícone %1', [D('I', ICOB)], 's'], seta: ['mb', 'Tela de LEDs', 'mostrar seta %1', [D('I', SETB)], 's'],
  desenho: ['mb', 'Tela de LEDs', 'mostrar LEDs %1' + [1, 2, 3, 4, 5].map(r => ' ' + [1, 2, 3, 4, 5].map(c => '%' + ((r - 1) * 6 + c + 1)).join('') + ' %' + (r * 6 + 1)).join(''), [0, ...[0, 1, 2, 3, 4].flatMap(r => [...[0, 1, 2, 3, 4].map(c => ({ k: 'L' + r + c, c: 1 })), 0])], 's'],
  barras: ['mb', 'Tela de LEDs', 'gráfico de barras de %1 até %2', [E_('V', 50), E_('M', 100)], 's'], limpa_t: ['mb', 'Tela de LEDs', 'limpar tela', [], 's'],
  botao: ['mb', 'Sensores', 'botão %1 está pressionado', [D('B', [['A', 'A'], ['B', 'B'], ['A+B', 'AB']])], 'b'],
  interno: ['mb', 'Sensores', '%1 da micro:bit', [D('S', [['temperatura (°C)', 'temperature()'], ['luz (0 a 255)', 'lightLevel()'], ['som (0 a 255)', 'soundLevel()'], ['bússola (°)', 'compassHeading()'], ['inclinação X', 'acceleration(Dimension.X)'], ['inclinação Y', 'acceleration(Dimension.Y)']])], 'n'],
  sensor: ['*', 'Sensores', 'sensor %1 no pino %2', [D('S', sensLin), D('P', 'a')], 'n'], dist: ['*', 'Sensores', 'distância (cm) TRIG %1 ECHO %2', [D('T', 'd'), D('E', 'd')], 'n'],
  dht: ['*', 'Sensores', 'DHT11 %1 no pino %2', [D('K', [['temperatura (°C)', 't'], ['umidade do ar (%)', 'u']]), D('P', 'd')], 'n'], rtc: ['*', 'Sensores', 'relógio RTC: %1', [D('K', [['hora', 'hour'], ['minuto', 'minute'], ['segundo', 'second'], ['dia', 'day'], ['mês', 'month'], ['ano', 'year']])], 'n'], rtc_h: ['*', 'Sensores', 'acertar o relógio RTC para %1 h %2 min', [E_('H', 12), E_('M', 0)], 's'], rtc_aj: ['ard', 'Sensores', 'acertar o relógio RTC com a hora do computador', [], 's'],
  ds18: ['*', 'Sensores', 'temperatura (°C) do DS18B20 no pino %1', [D('P', 'd')], 'n'], bmp: ['*', 'Sensores', 'BMP280: %1', [D('K', [['pressão (hPa)', 'p'], ['temperatura (°C)', 't'], ['altitude (m)', 'a']])], 'n'],
  ir_ini: ['*', 'Controle remoto', 'receptor infravermelho no pino %1', [D('P', 'd')], 's'], ir_tecla: ['*', 'Controle remoto', 'tecla apertada no controle', [], 't'], ir_cod: ['*', 'Controle remoto', 'código recebido do controle (0 se nada)', [], 'n'],
  bal_ini: ['*', 'Balança HX711', 'iniciar balança DT %1 SCK %2 fator %3', [D('T', 'd'), D('K', 'd'), E_('F', 429.5)], 's'], bal_peso: ['*', 'Balança HX711', 'peso na balança (g)', [], 'n'], bal_zera: ['*', 'Balança HX711', 'zerar balança (tara)', [], 's'], bal_bruto: ['*', 'Balança HX711', 'leitura bruta da balança', [], 'n'],
  tensao: ['*', 'Sensores', 'tensão (V) no pino %1', [D('P', 'a')], 'n'], ana_le: ['*', 'Sensores', 'leitura analógica do pino %1', [D('P', 'a')], 'n'], dig_le: ['*', 'Sensores', 'pino %1 está em HIGH %2', [D('P', 'd'), D('U', [['sem pull-up', '0'], ['com pull-up', '1']])], 'b'],
  dig_esc: ['*', 'Pinos', 'pino %1 em %2', [D('P', 'd'), D('V', [['HIGH (liga)', '1'], ['LOW (desliga)', '0']])], 's'], ana_esc: ['*', 'Pinos', 'PWM no pino %1 com %2 %%', [D('P', 'w'), E_('V', 50)], 's'], servo: ['*', 'Pinos', 'servo no pino %1 em %2 graus', [D('P', 'w'), E_('V', 90)], 's'],
  ponte: ['*', 'Motores', 'ponte H: motor nos pinos %1 e %2 velocidade %3 %%', [D('A', 'w'), D('B', 'w'), E_('V', 80)], 's'], ponte_p: ['*', 'Motores', 'ponte H: parar motor nos pinos %1 e %2', [D('A', 'w'), D('B', 'w')], 's'],
  rb_motor: ['rbit', 'Robotbit', 'motor %1 velocidade %2', [D('M', MOTB), E_('V', 200)], 's'], rb_dois: ['rbit', 'Robotbit', 'motores %1 em %2 e %3 em %4', [D('M', MOTB), E_('V', 200), D('N', [...MOTB.slice(1), MOTB[0]]), E_('W', 200)], 's'], rb_para: ['rbit', 'Robotbit', 'parar todos os motores', [], 's'],
  rb_servo: ['rbit', 'Robotbit', 'servo %1 em %2 graus', [D('S', opt(['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8'])), E_('V', 90)], 's'], rb_cor: ['rbit', 'Robotbit', 'todos os LEDs RGB em %1', [D('C', CORB)], 's'], rb_px: ['rbit', 'Robotbit', 'LED RGB %1 em %2', [D('I', opt(['1', '2', '3', '4'])), D('C', CORB)], 's'],
  nota: ['mb', 'Som', 'tocar %1 por %2 ms', [D('N', NOTAS), E_('T', 250)], 's'], nota_a: ['ard', 'Som', 'tocar %1 no pino %2 por %3 ms', [D('N', NOTAS), D('P', 'd'), E_('T', 250)], 's'],
  ser: ['*', 'Mostrar', 'escrever %1 no monitor serial', [E_('V', 'Ola!')], 's'], ser_v: ['*', 'Mostrar', 'escrever no serial %1 = %2', [{ k: 'N', t: 'valor' }, E_('V', 0)], 's'], lcd: ['*', 'Mostrar', 'LCD: escrever %1 na coluna %2 linha %3', [E_('V', 'Ola!'), E_('X', 0), D('Y', opt(['0', '1']))], 's'], tecla: ['*', 'Teclado 4x4', 'ler tecla pressionada', [], 't'], lcd_tipo: ['ard', 'Mostrar', 'usar LCD %1', [D('K', [['de 16 pinos (12, 11, 5, 4, 3, 2)', 'p'], ['com módulo I2C (A4, A5)', 'i']])], 's'], lcd_end: ['*', 'Mostrar', 'LCD I2C no endereço %1', [D('E', [['39 (0x27)', '39'], ['63 (0x3F)', '63']])], 's'], lcd_l: ['*', 'Mostrar', 'LCD: limpar', [], 's'],
  rf_init: ['*', 'RFID RC522', 'Iniciar módulo MFRC522', [], 's'], rf_id: ['mb', 'RFID RC522', 'Ler ID do cartão', [], 'n'], rf_ler: ['mb', 'RFID RC522', 'Ler dados do cartão', [], 't'], rf_esc: ['mb', 'RFID RC522', 'Escrever dados %1', [E_('V', 'Ana')], 's'], rf_off: ['mb', 'RFID RC522', 'Desligar antena', [], 's'],
  rfa_quando: ['ard', 'RFID RC522', 'quando cartão RFID for aproximado %1 %2', [0, { k: 'DO', s: 1 }], 'h'], rfa_cod: ['ard', 'RFID RC522', 'código recebido', [], 't'], rfa_uid: ['ard', 'RFID RC522', 'código do cartão RFID', [], 't'],
  nf_init: ['*', 'NFC PN532', 'iniciar NFC (PN532 I2C)', [], 's'], nf_ok: ['*', 'NFC PN532', 'módulo NFC conectado?', [], 'b'], nf_quando: ['*', 'NFC PN532', 'quando cartão NFC for detectado %1 %2', [0, { k: 'DO', s: 1 }], 'h'], nf_uidev: ['*', 'NFC PN532', 'código recebido', [], 't'], nf_pres: ['mb', 'NFC PN532', 'há um cartão NFC?', [], 'b'], nf_uid: ['*', 'NFC PN532', 'código do cartão NFC', [], 't'], nf_ler: ['mb', 'NFC PN532', 'ler texto do bloco %1', [E_('B', 4)], 't'], nf_esc: ['mb', 'NFC PN532', 'escrever texto %1 no bloco %2', [E_('V', 'Ana'), E_('B', 4)], 's'],
  kp_init: ['mb', 'Teclado 4x4', 'iniciar keypad linhas %1 %2 %3 %4 colunas %5 %6 %7 %8', ['R1', 'R2', 'R3', 'R4', 'C1', 'C2', 'C3', 'C4'].map(k => D(k, 'd')), 's'], kp_quando: ['mb', 'Teclado 4x4', 'quando tecla pressionada %1 %2', [0, { k: 'DO', s: 1 }], 'h'], kp_key: ['mb', 'Teclado 4x4', 'tecla recebida', [], 't'],
  kp_press: ['mb', 'Teclado 4x4', 'tecla foi pressionada?', [], 'b'], kp_ult: ['mb', 'Teclado 4x4', 'última tecla', [], 't'], kp_texto: ['mb', 'Teclado 4x4', 'quando o texto digitado mudar %1 %2', [0, { k: 'DO', s: 1 }], 'h'], kp_valor: ['mb', 'Teclado 4x4', 'valor digitado', [], 't'], kp_limpar: ['mb', 'Teclado 4x4', 'limpar o valor digitado', [], 's'],
  se: ['*', 'Lógica', 'se %1 então %2 %3', [{ k: 'C', b: 1 }, 0, { k: 'DO', s: 1 }], 's'], senao: ['*', 'Lógica', 'se %1 então %2 %3 senão %4 %5', [{ k: 'C', b: 1 }, 0, { k: 'DO', s: 1 }, 0, { k: 'EL', s: 1 }], 's'],
  comp: ['*', 'Lógica', '%1 %2 %3', [E_('A', 0), D('O', [['=', '=='], ['≠', '!='], ['<', '<'], ['>', '>'], ['≤', '<='], ['≥', '>=']]), E_('B', 0)], 'b'], eou: ['*', 'Lógica', '%1 %2 %3', [{ k: 'A', b: 1 }, D('O', [['e', '&&'], ['ou', '||']]), { k: 'B', b: 1 }], 'b'], nao: ['*', 'Lógica', 'não %1', [{ k: 'A', b: 1 }], 'b'],
  repetir: ['*', 'Laços', 'repetir %1 vezes %2 %3', [E_('N', 4), 0, { k: 'DO', s: 1 }], 's'], enquanto: ['*', 'Laços', 'enquanto %1 %2 %3', [{ k: 'C', b: 1 }, 0, { k: 'DO', s: 1 }], 's'],
  num: ['-', 'Matemática', '%1', [{ k: 'N', n: 0 }], 'n'], conta: ['*', 'Matemática', '%1 %2 %3', [E_('A', 0), D('O', [['+', '+'], ['−', '-'], ['×', '*'], ['÷', '/']]), E_('B', 0)], 'n'], sorteio: ['*', 'Matemática', 'sortear de %1 a %2', [E_('A', 1), E_('B', 6)], 'n'], arred: ['*', 'Matemática', 'arredondar %1', [E_('A', 0)], 'n'], mapear: ['*', 'Matemática', 'converter %1 de %2 a %3 para %4 a %5', [E_('A', 0), E_('B', 0), E_('C', 1023), E_('D', 0), E_('E', 100)], 'n'],
  txt: ['*', 'Texto', '“ %1 ”', [{ k: 'T', t: 'texto' }], 't'], juntar: ['*', 'Texto', 'juntar %1 %2', [E_('A', 'Valor: '), E_('B', 0)], 't']
};
const KPP = { R1: 'P15', R2: 'P14', R3: 'P13', R4: 'P12', C1: 'P8', C2: 'P2', C3: 'P1', C4: 'P0' }; // ligação L1 a L4 em P0, P1, P2, P8 e C1 a C4 em P12 a P15
const CATC = { Eventos: '#1d4ed8', LEDs: '#b3372a', 'Tela de LEDs': '#1673a8', Tempo: '#4a5a78', Sensores: '#0b7a75', Pinos: '#a83a34', Motores: '#a3570a', Robotbit: '#6d3fc0', Som: '#b0408a', 'Teclado 4x4': '#0f7a52', 'RFID RC522': '#9a3412', 'NFC PN532': '#b91c1c', 'Balança HX711': '#0b6b8a', 'Controle remoto': '#5a3fb0', Mostrar: '#2f6f3e', 'Lógica': '#0e7fb8', 'Laços': '#2a8a4a', 'Matemática': '#7b4bc4', Texto: '#b25a12' };

function geraCodigo(est, fam) {
  const mb = fam === 'mb', tops = est?.blocks?.blocks || [], vars = Object.fromEntries((est?.variables || []).map(v => [v.id, v.name]));
  const nomes = {}, usados = new Set(['x', 'balanca', 'HX711', 'piscarLED', 'oneWire', 'termometro', 'bmp', 'dstemp', 'BMP280', 'makerbit', 'IrReceiver', 'lerControle', 'lerCodigoIR', 'codigosIR', 'teclasIR', 'altitude', 'lerDS18B20', 'i', 'lcd', 'setup', 'loop', 'rtc', 'teclado', 'teclas', 'linhas', 'colunas', 'ultimaTecla', 'key', 'keypad4x4', 'MFRC522_SED', 'nfc', 'uid', 'rfid', 'codigo', 'ultimoNFC', 'lerRFID', 'lerNFC', 'lerTeclado', 'fita', 'cor', 'input', 'basic', 'pins', 'led', 'game', 'Direction', 'LedSpriteProperty', 'music', 'serial', ...Object.keys(TIPOS), ...Object.keys(FUNCS)]);
  const limpo = (s, f = 'v') => { let n = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\W+/g, '_').replace(/^_+|_+$/g, ''); if (!n || /^\d/.test(n)) n = f + '_' + n; return n; };
  for (const id in vars) { let n = limpo(vars[id]), k = n, q = 2; while (usados.has(k)) k = n + q++; usados.add(k); nomes[id] = k; }
  const F = (b, k) => { const v = b.fields?.[k]; return v && typeof v === 'object' ? v.id : v; }, I = (b, k) => b.inputs?.[k]?.block || b.inputs?.[k]?.shadow;
  // tipos das variáveis (só no Arduino)
  const tv = {}, tipo = b => { if (!b) return 'long'; switch (b.type) { case 'txt': case 'juntar': case 'tecla': case 'ir_tecla': case 'rfa_cod': case 'rfa_uid': case 'nf_uid': case 'nf_uidev': case 'nf_ler': case 'rf_ler': case 'kp_ult': case 'kp_valor': case 'kp_key': return 'String'; case 'num': case 'math_number': return Number.isInteger(+F(b, b.type === 'num' ? 'N' : 'NUM')) ? 'long' : 'float'; case 'variables_get': return tv[F(b, 'VAR')] || 'long'; case 'conta': return F(b, 'O') === '/' || tipo(I(b, 'A')) === 'float' || tipo(I(b, 'B')) === 'float' ? 'float' : 'long'; case 'sensor': case 'dist': case 'tensao': case 'dht': case 'bal_peso': case 'ds18': case 'bmp': return 'float'; default: return 'long'; } };
  const anda = (b, f) => { for (; b; b = b.next?.block) { f(b); for (const k in b.inputs || {}) anda(I(b, k), f); } };
  for (let r = 0; r < 4; r++) tops.forEach(t => anda(t, b => { const v = F(b, 'VAR'); if (b.type === 'variables_set') { const t = tipo(I(b, 'VALUE')); if (t === 'String' || !tv[v] || tv[v] === 'long') tv[v] = t; } if (b.type === 'math_change' && tipo(I(b, 'DELTA')) === 'float' && tv[v] !== 'String') tv[v] = 'float'; }));
  const spr = new Set(); tops.forEach(t => anda(t, b => { if (b.type === 'jg_cria') spr.add(F(b, 'VAR')); }));
  let kpp = KPP; tops.forEach(t => anda(t, b => { if (b.type === 'kp_init') kpp = Object.fromEntries(Object.keys(KPP).map(k => [k, F(b, k) || KPP[k]])); }));
  let ender = '39'; tops.forEach(t => anda(t, b => { if (b.type === 'lcd_end') ender = F(b, 'E'); }));
  let bal = mb ? { T: 'P1', K: 'P2' } : { T: '3', K: '2' }, balF = ''; tops.forEach(t => anda(t, b => { if (b.type === 'bal_ini') { bal = { T: F(b, 'T'), K: F(b, 'K') }; balF = I(b, 'F'); } }));
  let irP = mb ? 'P1' : '11'; tops.forEach(t => anda(t, b => { if (b.type === 'ir_ini') irP = F(b, 'P') || irP; }));
  let par = false; tops.forEach(t => anda(t, b => { if (b.type === 'lcd_tipo') par = F(b, 'K') === 'p'; }));
  const mode = new Map(), aux = new Map(), glob = new Map(), pre = new Map(); let ni = 0;
  const P = p => mb ? `DigitalPin.${p}` : p, AP = p => mb ? `AnalogPin.${p}` : p, saida_ = p => { if (!mb) mode.set(p, 'OUTPUT'); }, ent = (p, m = 'INPUT') => { if (!mb && !mode.has(p)) mode.set(p, m); };
  const e = (b, k) => { const x = I(b, k); return x ? ex(x) : '0'; }, str = s => JSON.stringify(String(s ?? '')), S = (b, k) => { const x = I(b, k); if (!x) return '""'; return mb || tipo(x) === 'String' ? ex(x) : `String(${ex(x)})`; };
  const volt = p => mb ? `pins.analogReadPin(${AP(p)}) * 3.3 / 1023` : `analogRead(${p}) * 5.0 / 1023`;
  const nomeV = (b, k) => nomes[F(b, k)] || 'personagem', jogoMB = b => MBJ[b.type](b, k => e(b, k), k => nomeV(b, k), k => F(b, k));
  const ex = b => { if (mb && MBJ[b.type]) return jogoMB(b);
    switch (b.type) {
      case 'num': return String(+F(b, 'N') || 0); case 'math_number': return String(+F(b, 'NUM') || 0); case 'txt': return str(F(b, 'T')); case 'variables_get': return nomes[F(b, 'VAR')] || '0';
      case 'conta': return `(${!mb && F(b, 'O') === '/' ? '(float)' : ''}${e(b, 'A')} ${F(b, 'O')} ${e(b, 'B')})`; case 'comp': case 'eou': return `(${e(b, 'A')} ${F(b, 'O')} ${e(b, 'B')})`; case 'nao': return `!${e(b, 'A')}`;
      case 'sorteio': return mb ? `randint(${e(b, 'A')}, ${e(b, 'B')})` : `random(${e(b, 'A')}, ${e(b, 'B')} + 1)`; case 'arred': return `${mb ? 'Math.round' : 'round'}(${e(b, 'A')})`; case 'mapear': return `${mb ? 'Math.map' : 'map'}(${['A', 'B', 'C', 'D', 'E'].map(k => e(b, k)).join(', ')})`;
      case 'juntar': return `(${mb ? '"" + ' : ''}${S(b, 'A')} + ${S(b, 'B')})`; case 'tempo': return mb ? 'input.runningTime()' : 'millis()';
      case 'botao': return `input.buttonIsPressed(Button.${F(b, 'B')})`; case 'interno': return `input.${F(b, 'S')}`;
      case 'dht': { const p = F(b, 'P'), u = F(b, 'K') === 'u'; if (mb) { aux.set('dht', 'function lerDHT(pino: DigitalPin, dado: dataType) {\n    dht11_dht22.queryData(DHTtype.DHT11, pino, true, false, false)\n    return dht11_dht22.readData(dado)\n}'); return `lerDHT(${P(p)}, dataType.${u ? 'humidity' : 'temperature'})`; } glob.set('d' + p, `#include <DHT.h>\nDHT dht${p}(${p}, DHT11);`); pre.set('d' + p, `dht${p}.begin();`); return `dht${p}.${u ? 'readHumidity' : 'readTemperature'}()`; }
      case 'nf_ok': nfA(); return mb ? 'nfc.isConnected()' : '(nfc.getFirmwareVersion() != 0)'; case 'rfa_uid': rfA(1); return 'lerRFID()'; case 'rfa_cod': return 'codigo'; case 'nf_pres': nfA(); return 'nfc.cardPresent()'; case 'nf_uid': nfA(1); return mb ? 'nfc.readUID()' : 'lerNFC()'; case 'nf_uidev': return 'uid'; case 'nf_ler': nfA(); return `nfc.readBlockText(${e(b, 'B')})`;
      case 'rf_id': rfA(); return 'MFRC522_SED.getID()'; case 'rf_ler': rfA(); return 'MFRC522_SED.read()';
      case 'kp_ult': kpA(); return 'keypad4x4.lastKeyPressed()'; case 'kp_press': kpA(); return 'keypad4x4.keyPressed()'; case 'kp_valor': kpA(); return 'keypad4x4.valor()'; case 'kp_key': return 'key';
      case 'tecla': if (mb) { kpA(); return 'keypad4x4.readKey()'; }
        glob.set('tecla', "char teclas[4][4] = {\n  {'1', '2', '3', 'A'},\n  {'4', '5', '6', 'B'},\n  {'7', '8', '9', 'C'},\n  {'*', '0', '#', 'D'}\n};\nbyte linhas[4] = {9, 8, 7, 6};\nbyte colunas[4] = {5, 4, 3, 2};\nchar ultimaTecla = 0;");
        pre.set('tecla', 'for (int i = 0; i < 4; i++) {\n  pinMode(linhas[i], OUTPUT);\n  digitalWrite(linhas[i], HIGH);\n  pinMode(colunas[i], INPUT_PULLUP);\n}');
        aux.set('tecla', '// devolve a tecla apertada, ou um texto vazio (sem biblioteca)\nString lerTeclado() {\n  char achou = 0;\n  for (int i = 0; i < 4; i++) {\n    digitalWrite(linhas[i], LOW);\n    for (int j = 0; j < 4; j++) {\n      if (digitalRead(colunas[j]) == LOW) {\n        achou = teclas[i][j];\n      }\n    }\n    digitalWrite(linhas[i], HIGH);\n  }\n  if (achou == ultimaTecla) {\n    return "";\n  }\n  ultimaTecla = achou;\n  if (achou == 0) {\n    return "";\n  }\n  return String(achou);\n}'); return 'lerTeclado()';
      case 'rtc': if (mb) return `DS3231.${{ hour: 'hours', minute: 'minutes', second: 'seconds' }[F(b, 'K')] || F(b, 'K')}()`; rtcA(); return `rtc.now().${F(b, 'K')}()`;
      case 'ir_tecla': irA(1); return 'lerControle()'; case 'ir_cod': irA(); return 'lerCodigoIR()';
      case 'ds18': { const p = F(b, 'P'); if (mb) return `dstemp.celsius(${P(p)})`; glob.set('ds', `#include <OneWire.h>\n#include <DallasTemperature.h>`); glob.set('ds' + p, `OneWire oneWire${p}(${p});\nDallasTemperature termometro${p}(&oneWire${p});`); pre.set('ds' + p, `termometro${p}.begin();`); aux.set('ds' + p, `float lerDS18B20_${p}() {\n  termometro${p}.requestTemperatures();\n  return termometro${p}.getTempCByIndex(0);\n}`); return `lerDS18B20_${p}()`; }
      case 'bmp': { const k = F(b, 'K'); if (mb) { if (k === 'a') aux.set('bmp', '// altitude em metros, pela pressão ao nível do mar\nfunction altitude() {\n    return 44330 * (1 - Math.pow(BMP280.pressure() / 101325, 0.1903))\n}'); return k === 'a' ? 'altitude()' : k === 't' ? 'BMP280.temperature()' : '(BMP280.pressure() / 100)'; } glob.set('bmp', '#include <Wire.h>\n#include <Adafruit_BMP280.h>\nAdafruit_BMP280 bmp;'); pre.set('bmp', 'bmp.begin(0x76);'); return k === 'a' ? 'bmp.readAltitude(1013.25)' : k === 't' ? 'bmp.readTemperature()' : '(bmp.readPressure() / 100.0)'; }
      case 'bal_peso': balA(); return mb ? 'HX711.get_units(3)' : 'balanca.get_units(3)'; case 'bal_bruto': balA(); return mb ? 'HX711.read()' : 'balanca.read()';
      case 'ana_le': return mb ? `pins.analogReadPin(${AP(F(b, 'P'))})` : `analogRead(${F(b, 'P')})`; case 'tensao': return `(${volt(F(b, 'P'))})`;
      case 'dig_le': { const p = F(b, 'P'), up = F(b, 'U') === '1'; if (mb) { if (up) pre.set(p, `pins.setPull(${P(p)}, PinPullMode.PullUp)`); return `(pins.digitalReadPin(${P(p)}) == 1)`; } ent(p, up ? 'INPUT_PULLUP' : 'INPUT'); return `(digitalRead(${p}) == HIGH)`; }
      case 'dist': { const t = F(b, 'T'), c = F(b, 'E'); if (mb) return `sonar.ping(${P(t)}, ${P(c)}, PingUnit.Centimeters)`; saida_(t); ent(c); aux.set('dist', 'float lerDistancia(int trig, int echo) {\n  digitalWrite(trig, LOW);\n  delayMicroseconds(2);\n  digitalWrite(trig, HIGH);\n  delayMicroseconds(10);\n  digitalWrite(trig, LOW);\n  return pulseIn(echo, HIGH, 30000) / 58.0;\n}'); return `lerDistancia(${t}, ${c})`; }
      case 'sensor': { const d = defs(F(b, 'S')); if (!d) return '0'; const n = limpo('ler_' + d.name), k = +((d.max - d.min) / ((d.y1 - d.y0) || 1)).toPrecision(6), c = +(d.min - d.y0 * k).toPrecision(6), sg = c < 0 ? `- ${-c}` : `+ ${c}`; aux.set(n, mb ? `// ${d.name} em ${d.unit}\nfunction ${n}(pino: number) {\n    return pins.analogReadPin(pino) * 3.3 / 1023 * ${k} ${sg}\n}` : `// ${d.name} em ${d.unit}\nfloat ${n}(int pino) {\n  float tensao = analogRead(pino) * 5.0 / 1023;\n  return tensao * ${k} ${sg};\n}`); return `${n}(${AP(F(b, 'P'))})`; }
    } return '0';
  };
  const T1 = mb ? '    ' : '  ', ind = s => s.split('\n').map(l => l && T1 + l).join('\n');
  const corpo = b => { let s = ''; for (; b; b = b.next?.block) { const c = st(b); if (c) s += c + '\n'; } return s; }, chave = (h, b, k) => { const c = corpo(I(b, k)); return `${h} {\n${ind(c)}}`; };
  const st = b => {
    const z = mb ? '' : ';', p = F(b, 'P'); if (mb && MBJ[b.type]) return jogoMB(b);
    switch (b.type) {
      case 'esperar': return mb ? `basic.pause(${e(b, 'T')})` : `delay(${e(b, 'T')});`; case 'variables_set': return `${nomes[F(b, 'VAR')]} = ${e(b, 'VALUE')}${z}`; case 'math_change': return `${nomes[F(b, 'VAR')]} += ${e(b, 'DELTA')}${z}`;
      case 'numero_t': return `basic.showNumber(${e(b, 'V')})`; case 'texto_t': return `basic.showString("" + ${e(b, 'V')})`.replace('("" + "', '("'); case 'icone': return `basic.showIcon(IconNames.${F(b, 'I')})`; case 'seta': return `basic.showArrow(ArrowNames.${F(b, 'I')})`; case 'limpa_t': return 'basic.clearScreen()';
      case 'desenho': return 'basic.showLeds(`\n' + [0, 1, 2, 3, 4].map(r => '    ' + [0, 1, 2, 3, 4].map(c => { const v = F(b, 'L' + r + c); return v === true || v === 'TRUE' ? '#' : '.'; }).join(' ')).join('\n') + '\n    `)'; case 'barras': return `led.plotBarGraph(${e(b, 'V')}, ${e(b, 'M')})`;
      case 'nf_init': nfA(); return ''; case 'nf_esc': nfA(); return `nfc.writeBlockText(${e(b, 'B')}, "" + ${e(b, 'V')})`.replace(', "" + "', ', "');
      case 'ir_ini': irA(); return ''; case 'bal_ini': balA(); return ''; case 'bal_zera': balA(); return mb ? 'HX711.tare(10)' : 'balanca.tare();';
      case 'rf_init': rfA(); return ''; case 'rf_off': rfA(); return 'MFRC522_SED.AntennaOff()'; case 'rf_esc': rfA(); return `MFRC522_SED.write("" + ${e(b, 'V')})`.replace('("" + "', '("');
      case 'kp_init': kpA(); return ''; case 'kp_limpar': kpA(); return 'keypad4x4.limpar()';
      case 'rtc_h': if (mb) return `DS3231.setTime(${e(b, 'H')}, ${e(b, 'M')}, 0)`; rtcA(); return `rtc.adjust(DateTime(rtc.now().year(), rtc.now().month(), rtc.now().day(), ${e(b, 'H')}, ${e(b, 'M')}, 0));`;
      case 'rtc_aj': rtcA(); return 'rtc.adjust(DateTime(F(__DATE__), F(__TIME__)));'; case 'lcd_end': if (mb) pre.set('lcd', `I2C_LCD1602.LcdInit(${ender})`); else lcdA(); return ''; case 'lcd_tipo': lcdA(); return '';
      case 'led': saida_(p); return mb ? `pins.digitalWritePin(${P(p)}, ${F(b, 'V')})` : `digitalWrite(${p}, ${F(b, 'V') === '1' ? 'HIGH' : 'LOW'});`; case 'led_brilho': saida_(p); return mb ? `pins.analogWritePin(${AP(p)}, ${e(b, 'V')} * 1023 / 100)` : `analogWrite(${p}, ${e(b, 'V')} * 255.0 / 100);`;
      case 'led_pisca': saida_(p); aux.set('pisca', mb ? 'function piscarLED(pino: DigitalPin, vezes: number, tempo: number) {\n    for (let i = 0; i < vezes; i++) {\n        pins.digitalWritePin(pino, 1)\n        basic.pause(tempo)\n        pins.digitalWritePin(pino, 0)\n        basic.pause(tempo)\n    }\n}' : 'void piscarLED(int pino, int vezes, int tempo) {\n  for (int i = 0; i < vezes; i++) {\n    digitalWrite(pino, HIGH);\n    delay(tempo);\n    digitalWrite(pino, LOW);\n    delay(tempo);\n  }\n}'); return `piscarLED(${P(p)}, ${e(b, 'N')}, ${e(b, 'T')})${z}`;
      case 'led_rgb': return ['R', 'G', 'B'].map((k, i) => { const q = F(b, k), v = F(b, 'C')[i]; saida_(q); return mb ? `pins.digitalWritePin(${P(q)}, ${v})` : `digitalWrite(${q}, ${v === '1' ? 'HIGH' : 'LOW'});`; }).join('\n');
      case 'dig_esc': saida_(p); return mb ? `pins.digitalWritePin(${P(p)}, ${F(b, 'V')})` : `digitalWrite(${p}, ${F(b, 'V') === '1' ? 'HIGH' : 'LOW'});`; case 'ana_esc': saida_(p); return mb ? `pins.analogWritePin(${AP(p)}, ${e(b, 'V')} * 1023 / 100)` : `analogWrite(${p}, ${e(b, 'V')} * 255.0 / 100);`;
      case 'servo': if (mb) return `pins.servoWritePin(${AP(p)}, ${e(b, 'V')})`; glob.set('s' + p, `#include <Servo.h>\nServo servo${p};`); pre.set('s' + p, `servo${p}.attach(${p});`); return `servo${p}.write(${e(b, 'V')});`;
      case 'ponte': case 'ponte_p': { const x = F(b, 'A'), y = F(b, 'B'), v = b.type === 'ponte' ? e(b, 'V') : '0'; saida_(x); saida_(y); aux.set('ponte', mb ? '// velocidade de -100 a 100\nfunction moverMotor(in1: number, in2: number, vel: number) {\n    if (vel > 0) {\n        pins.analogWritePin(in1, vel * 1023 / 100)\n        pins.analogWritePin(in2, 0)\n    } else {\n        pins.analogWritePin(in1, 0)\n        pins.analogWritePin(in2, 0 - vel * 1023 / 100)\n    }\n}' : '// velocidade de -100 a 100\nvoid moverMotor(int in1, int in2, int vel) {\n  vel = constrain(vel, -100, 100);\n  if (vel > 0) {\n    analogWrite(in1, vel * 255L / 100);\n    analogWrite(in2, 0);\n  } else {\n    analogWrite(in1, 0);\n    analogWrite(in2, -vel * 255L / 100);\n  }\n}'); return `moverMotor(${AP(x)}, ${AP(y)}, ${v})${z}`; }
      case 'rb_motor': return `robotbit.MotorRun(robotbit.Motors.${F(b, 'M')}, ${e(b, 'V')})`; case 'rb_dois': return `robotbit.MotorRunDual(\nrobotbit.Motors.${F(b, 'M')}, ${e(b, 'V')},\nrobotbit.Motors.${F(b, 'N')}, ${e(b, 'W')}\n)`; case 'rb_para': return 'robotbit.MotorStopAll()'; case 'rb_servo': return `robotbit.Servo(robotbit.Servos.${F(b, 'S')}, ${e(b, 'V')})`;
      case 'rb_cor': return `robotbit.rgb().showColor(neopixel.colors(NeoPixelColors.${F(b, 'C')}))`; case 'rb_px': return `robotbit.rgb().setPixelColor(${F(b, 'I') - 1}, neopixel.colors(NeoPixelColors.${F(b, 'C')}))\nrobotbit.rgb().show()`;
      case 'nota': return `music.playTone(${F(b, 'N')}, ${e(b, 'T')})`; case 'nota_a': saida_(p); return `tone(${p}, ${F(b, 'N')});\ndelay(${e(b, 'T')});\nnoTone(${p});`;
      case 'ser': return mb ? `serial.writeLine("" + ${e(b, 'V')})`.replace('("" + "', '("') : (glob.set('ser', ''), `Serial.println(${e(b, 'V')});`); case 'ser_v': return mb ? `serial.writeValue(${str(F(b, 'N'))}, ${e(b, 'V')})` : (glob.set('ser', ''), `Serial.print(${str(F(b, 'N') + ':')});\nSerial.println(${e(b, 'V')});`);
      case 'lcd': if (mb) { pre.set('lcd', `I2C_LCD1602.LcdInit(${ender})`); return `I2C_LCD1602.ShowString("" + ${e(b, 'V')}, ${e(b, 'X')}, ${F(b, 'Y')})`.replace('("" + "', '("'); } lcdA(); return `lcd.setCursor(${e(b, 'X')}, ${F(b, 'Y')});\nlcd.print(${e(b, 'V')});`; case 'lcd_l': if (mb) { pre.set('lcd', `I2C_LCD1602.LcdInit(${ender})`); return 'I2C_LCD1602.clear()'; } lcdA(); return 'lcd.clear();';
      case 'se': return chave(`if ${cd(b)}`, b, 'DO'); case 'senao': return chave(`if ${cd(b)}`, b, 'DO') + chave(' else', b, 'EL'); case 'enquanto': return chave(`while ${cd(b)}`, b, 'DO');
      case 'repetir': { const v = 'i' + (ni++ || ''); return chave(`for (${mb ? 'let' : 'int'} ${v} = 0; ${v} < ${e(b, 'N')}; ${v}++)`, b, 'DO'); }
    } return '';
  };
  const nfA = f => { if (mb) { pre.set('nf', 'nfc.init()'); return; } glob.set('nf', '#include <Wire.h>\n#include <Adafruit_PN532.h>\nAdafruit_PN532 nfc(2, 3);'); pre.set('nf', 'nfc.begin();\nnfc.SAMConfig();'); if (f) aux.set('nf', '// devolve o código do cartão NFC, ou um texto vazio\nString lerNFC() {\n  uint8_t numero[7];\n  uint8_t tamanho = 0;\n  if (!nfc.readPassiveTargetID(PN532_MIFARE_ISO14443A, numero, &tamanho, 100)) {\n    return "";\n  }\n  String codigo = "";\n  for (byte i = 0; i < tamanho; i++) {\n    if (numero[i] < 16) {\n      codigo += "0";\n    }\n    codigo += String(numero[i], HEX);\n  }\n  codigo.toUpperCase();\n  return codigo;\n}'); };
  const rfA = f => { if (mb) { pre.set('rf', 'MFRC522_SED.Init()'); return; } glob.set('rf', '#include <SPI.h>\n#include <MFRC522.h>\nMFRC522 rfid(10, 9);'); pre.set('rf', 'SPI.begin();\nrfid.PCD_Init();'); if (f) aux.set('rf', '// devolve o código do cartão, ou um texto vazio\nString lerRFID() {\n  if (!rfid.PICC_IsNewCardPresent() || !rfid.PICC_ReadCardSerial()) {\n    return "";\n  }\n  String codigo = "";\n  for (byte i = 0; i < rfid.uid.size; i++) {\n    if (rfid.uid.uidByte[i] < 16) {\n      codigo += "0";\n    }\n    codigo += String(rfid.uid.uidByte[i], HEX);\n  }\n  codigo.toUpperCase();\n  rfid.PICC_HaltA();\n  return codigo;\n}'); };
  const kpA = () => { pre.set('kp', `keypad4x4.init(\n${Object.values(kpp).map(p => 'DigitalPin.' + p).join(',\n')}\n)`); };
  const irA = f => {
    if (mb) { pre.set('ir', `makerbit.connectIrReceiver(DigitalPin.${irP}, IrProtocol.Keyestudio)`); aux.set('ir', '// devolve o código da tecla, ou 0 se nada chegou\nfunction lerCodigoIR() {\n    if (makerbit.wasIrDataReceived()) {\n        return makerbit.irButton()\n    }\n    return 0\n}');
      if (f) aux.set('ir2', `let codigosIR = [${TECIR.map(t => '0x' + inverte8(t[1]).toString(16)).join(', ')}]\nlet teclasIR = [${TECIR.map(t => `"${t[0]}"`).join(', ')}]\n// devolve o nome da tecla, ou um texto vazio\nfunction lerControle() {\n    let recebido = lerCodigoIR()\n    for (let i = 0; i < codigosIR.length; i++) {\n        if (recebido == codigosIR[i]) {\n            return teclasIR[i]\n        }\n    }\n    return ""\n}`); return; }
    glob.set('ir', '#include <IRremote.hpp>'); pre.set('ir', `IrReceiver.begin(${irP}, ENABLE_LED_FEEDBACK);`); aux.set('ir', '// devolve o código da tecla, ou 0 se nada chegou\nint lerCodigoIR() {\n  if (!IrReceiver.decode()) {\n    return 0;\n  }\n  int recebido = IrReceiver.decodedIRData.command;\n  if (IrReceiver.decodedIRData.flags & IRDATA_FLAGS_IS_REPEAT) {\n    recebido = 0; // tecla segurada\n  }\n  IrReceiver.resume();\n  return recebido;\n}');
    if (f) aux.set('ir2', `int codigosIR[17] = {${TECIR.map(t => '0x' + t[1].toString(16).toUpperCase().padStart(2, '0')).join(', ')}};\nString teclasIR[17] = {${TECIR.map(t => `"${t[0]}"`).join(', ')}};\n\n// devolve o nome da tecla, ou um texto vazio\nString lerControle() {\n  int recebido = lerCodigoIR();\n  for (int i = 0; i < 17; i++) {\n    if (recebido == codigosIR[i]) {\n      return teclasIR[i];\n    }\n  }\n  return "";\n}`);
  };
  const balA = () => { const f = balF ? ex(balF) : '429.5'; if (mb) { pre.set('bal', `HX711.SetPIN_DOUT(DigitalPin.${bal.T})\nHX711.SetPIN_SCK(DigitalPin.${bal.K})\nHX711.begin()\nHX711.set_scale(${f})\nHX711.tare(10)`); return; } glob.set('bal', '#include <HX711.h>\nHX711 balanca;'); pre.set('bal', `balanca.begin(${bal.T}, ${bal.K});\nbalanca.set_scale(${f});\nbalanca.tare();`); };
  const rtcA = () => { glob.set('rtc', '#include <RTClib.h>\nRTC_DS3231 rtc;'); pre.set('rtc', 'rtc.begin();'); };
  const lcdA = () => { if (par) { glob.set('lcd', '#include <LiquidCrystal.h>\nLiquidCrystal lcd(12, 11, 5, 4, 3, 2);'); pre.set('lcd', 'lcd.begin(16, 2);'); return; } glob.set('lcd', `#include <LiquidCrystal_I2C.h>\nLiquidCrystal_I2C lcd(${ender === '63' ? '0x3F' : '0x27'}, 16, 2);`); pre.set('lcd', 'lcd.init();\nlcd.backlight();'); };
  const cd = b => { const x = I(b, 'C') ? e(b, 'C') : 'false'; return /^\(.*\)$/.test(x) ? x : `(${x})`; };
  const pega = t => tops.filter(b => b.type === t).map(b => corpo(I(b, 'DO')));
  const ini = pega('iniciar').join(''), sem = pega('sempre');
  const dv = Object.entries(nomes).map(([id, n]) => mb ? spr.has(id) ? `let ${n}: game.LedSprite = null` : `let ${n} = ${tv[id] === 'String' ? '""' : 0}` : `${tv[id] || 'long'} ${n} = ${tv[id] === 'String' ? '""' : 0};`).join('\n');
  if (mb) {
    const ev = tops.map(b => b.type === 'ao_botao' ? `input.onButtonPressed(Button.${F(b, 'B')}, function () {\n${ind(corpo(I(b, 'DO')))}})` : b.type === 'nf_quando' ? (nfA(), `nfc.onCardDetected(function (uid: string) {\n${ind(corpo(I(b, 'DO')))}})`) : b.type === 'kp_quando' || b.type === 'kp_texto' ? (kpA(), `keypad4x4.${b.type === 'kp_texto' ? 'iniciar(function (texto: string)' : 'onKeyPressed(function (key: string)'} {\n${ind(corpo(I(b, 'DO')))}})`) : b.type === 'ao_gesto' ? `input.onGesture(Gesture.${F(b, 'G')}, function () {\n${ind(corpo(I(b, 'DO')))}})` : '').filter(Boolean);
    return [...aux.values(), dv, [...pre.values()].join('\n'), ...ev, ini.trimEnd(), ...sem.map(c => `basic.forever(function () {\n${ind(c)}})`)].filter(Boolean).join('\n') + '\n';
  }
  const evA = tops.map(b => b.type === 'nf_quando' ? (nfA(1), glob.set('nfu', 'String ultimoNFC = "";'), `String uid = lerNFC();\nif (uid != "" && uid != ultimoNFC) {\n${ind(corpo(I(b, 'DO')))}}\nultimoNFC = uid;\n`) : b.type === 'rfa_quando' ? (rfA(1), `String codigo = lerRFID();\nif (codigo != "") {\n${ind(corpo(I(b, 'DO')))}}\n`) : '').join('');
  const inis = [...[...mode].map(([p, m]) => `pinMode(${p}, ${m});`), glob.has('ser') ? 'Serial.begin(9600);' : '', ...pre.values(), ini.trimEnd()].filter(Boolean).join('\n');
  return [[...glob.values()].filter(Boolean).join('\n'), dv, ...aux.values(), `void setup() {\n${ind(inis)}\n}`, `void loop() {\n${ind(evA + sem.join('')).trimEnd()}\n}`].filter(Boolean).join('\n\n') + '\n';
}

// ---------- editor visual ----------
const Blocos = {
  ok: () => typeof Blockly !== 'undefined',
  define() {
    if (this.feito) return; this.feito = true;
    const B = Blockly;
    for (const [tp, [fm, cat, msg, args, forma]] of Object.entries(BL)) for (const f of ['ard', 'mb']) {
      if (fm === 'ard' && f === 'mb' || (fm === 'mb' || fm === 'rbit') && f === 'ard') continue;
      if (B.Blocks[tp] && f === 'mb') continue;
      B.Blocks[tp] = {
        init() {
          const j = { message0: msg, args0: args.map(a => !a ? { type: 'input_dummy' } : a.o ? typeof a.o === 'function' ? { type: 'field_input', name: '_', text: '' } : { type: 'field_dropdown', name: a.k, options: typeof a.o === 'string' ? pinosDe(Blocos.fam)[a.o] : a.o } : a.co ? { type: 'field_colour', name: a.k, colour: a.co, colourOptions: CORNP, columns: 6 } : a.va ? { type: 'field_variable', name: a.k, variable: a.vn } : a.s ? { type: 'input_statement', name: a.k } : a.b ? { type: 'input_value', name: a.k, check: 'Boolean' } : a.c ? { type: 'field_checkbox', name: a.k, checked: false } : 'n' in a ? { type: 'field_number', name: a.k, value: 0 } : 't' in a ? { type: 'field_input', name: a.k, text: a.t } : { type: 'input_value', name: a.k }), colour: CATC[cat], inputsInline: tp !== 'desenho' };
          if (tp === 'sensor') { this.appendDummyInput().appendField('sensor').appendField(new B.FieldDropdown(sensLin), 'S').appendField('no pino').appendField(new B.FieldDropdown(pinosDe(Blocos.fam).a), 'P'); this.setColour(j.colour); this.setOutput(true, null); return; }
          if (forma === 's') { j.previousStatement = null; j.nextStatement = null; } else if (forma !== 'h') j.output = forma === 'b' ? 'Boolean' : forma === 'n' ? 'Number' : 'String';
          this.jsonInit(j); if (forma === 'h') this.hat = 'cap';
        }
      };
    }
    B.dialog.setPrompt((m, d, cb) => pergunta('Nome da variável', d || '', cb)); B.dialog.setAlert((m, cb) => { avisoApp(m); cb?.(); }); B.dialog.setConfirm((m, cb) => cb(true));
    Object.assign(B.Msg, { NEW_VARIABLE: 'Criar variável…', NEW_VARIABLE_TITLE: 'Nome da variável:', VARIABLES_SET: 'definir %1 como %2', MATH_CHANGE_TITLE: 'somar %2 a %1', DELETE_BLOCK: 'Excluir bloco', DELETE_X_BLOCKS: 'Excluir %1 blocos', DUPLICATE_BLOCK: 'Duplicar', RENAME_VARIABLE: 'Renomear variável…', DELETE_VARIABLE: 'Excluir a variável “%1”', UNDO: 'Desfazer', REDO: 'Refazer', CLEAN_UP: 'Organizar blocos' });
  },
  campos(tp, fam) { const mb = fam === 'mb'; return tp === 'led' || tp === 'led_pisca' ? { P: mb ? 'P1' : '13' } : tp === 'led_brilho' ? { P: mb ? 'P1' : '9' } : tp === 'led_rgb' ? mb ? { R: 'P0', G: 'P1', B: 'P2' } : { R: '9', G: '10', B: '11' } : tp === 'kp_init' ? KPP : tp === 'ir_ini' ? { P: fam === 'mb' ? 'P1' : '11' } : tp === 'bal_ini' ? { T: pinosDe(fam).d[1][1], K: pinosDe(fam).d[fam === 'mb' ? 2 : 0][1] } : tp === 'dist' ? { E: pinosDe(fam).d[1][1] } : /^ponte/.test(tp) ? { A: pinosDe(fam).w[1][1], B: pinosDe(fam).w[2][1] } : undefined; }, // pinos que fazem sentido ao tirar o bloco da lista
  caixa(fam, rb) {
    const cats = {}; for (const [tp, [fm, cat, , args]] of Object.entries(BL)) {
      if (fm === '-' || (fm === 'ard' && fam !== 'ard') || (fm === 'mb' && fam !== 'mb') || (fm === 'rbit' && !rb)) continue;
      const inputs = {}; for (const a of args) if (a && 'e' in a) inputs[a.k] = { shadow: typeof a.e === 'string' ? { type: 'txt', fields: { T: a.e } } : { type: 'num', fields: { N: a.e } } };
      const fields = this.campos(tp, fam);
      (cats[cat] ??= []).push({ kind: 'block', type: tp, inputs, ...(fields && { fields }) });
    }
    const todos = Object.values(cats).flat(); cats.Eventos.push({ kind: 'label', text: 'LEDs' }, ...['desenho', 'icone', 'limpa_t', 'led', 'led_pisca', 'led_brilho'].map(t => todos.find(q => q.type === t)).filter(Boolean)); // os mais usados também ficam em Eventos
    return { kind: 'categoryToolbox', contents: [...Object.keys(CATC).filter(c => cats[c]).map(c => ({ kind: 'category', name: c, colour: CATC[c], contents: cats[c] })), { kind: 'category', name: 'Variáveis', colour: '#c0392b', custom: 'VARIABLE' }] };
  },
  opcoes() {
    const escuro = false; // a área dos blocos fica sempre clara, mesmo com o computador no modo escuro
    const tema = Blockly.Theme.defineTheme('azul' + (escuro ? 'n' : 'd'), { name: 'azul' + (escuro ? 'n' : 'd'), base: Blockly.Themes.Zelos || Blockly.Themes.Classic, fontStyle: { family: 'Barlow, sans-serif', size: 12 }, startHats: true, componentStyles: escuro ? { workspaceBackgroundColour: '#0a1426', toolboxBackgroundColour: '#16253f', toolboxForegroundColour: '#eef4ff', flyoutBackgroundColour: '#1d3154', flyoutForegroundColour: '#eef4ff', scrollbarColour: '#4b6594' } : { workspaceBackgroundColour: '#ffffff', toolboxBackgroundColour: '#e3edfc', toolboxForegroundColour: '#0c1f42', flyoutBackgroundColour: '#d3e2fa', flyoutForegroundColour: '#0c1f42', scrollbarColour: '#9db9e6' } });
    return { renderer: 'zelos', theme: tema, sounds: false, trashcan: false, media: './', zoom: { controls: false, wheel: true, pinch: true, startScale: .72, minScale: .35, maxScale: 1.6 }, move: { scrollbars: true, drag: true, wheel: false }, grid: { spacing: 24, length: 2, colour: escuro ? '#22365a' : '#d5e2f6', snap: false } };
  },
  abre(el, est, fam, rb, muda) {
    this.define(); const chaveT = fam + rb;
    this.muda = muda;
    if (this.ws && this.ch === chaveT) { this.carrega(est); return; }
    if (this.ws) { this.ws.dispose(); this.ws = null; } this.fam = fam; this.ch = chaveT;
    this.ws = Blockly.inject(el, { toolbox: this.caixa(fam, rb), ...this.opcoes() });
    this.ws.addChangeListener(ev => { if (ev.isUiEvent || this.mudo || ev.type === 'finished_loading') return; clearTimeout(this.tm); this.tm = setTimeout(() => this.salva(), 120); });
    this.carrega(est);
  },
  salva() { clearTimeout(this.tm); this.tm = 0; if (this.ws && !this.mudo) this.muda(Blockly.serialization.workspaces.save(this.ws)); },
  carrega(est) { this.mudo = true; try { this.ws.clear(); if (est) Blockly.serialization.workspaces.load(est, this.ws); } catch (e) { console.error(e); avisoApp('Alguns blocos não puderam ser abertos.'); } setTimeout(() => { this.mudo = false; this.ws.clearUndo?.(); this.ajusta(); }, 150); },
  ajusta() { if (this.ws) Blockly.svgResize(this.ws); }
};
