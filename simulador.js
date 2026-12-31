// Componentes, sensores e simulador elétrico (análise nodal com diodos por trechos lineares).
'use strict';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const lim = (v, a, b) => Math.min(b, Math.max(a, v));
const fmt = (v, d = 2) => Number(v.toPrecision(Math.max(1, d + 1))).toLocaleString('pt-BR', { maximumFractionDigits: 3 });
const eng = (v, u) => { const a = Math.abs(v); const [k, p] = a >= 1e6 ? [1e6, 'M'] : a >= 1e3 ? [1e3, 'k'] : a >= 1 || a < 1e-9 ? [1, ''] : a >= 1e-3 ? [1e-3, 'm'] : [1e-6, 'µ']; return fmt(a < 1e-9 ? 0 : v / k) + ' ' + p + u; };

const ICONES = {
  luz: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
  temp: '<path d="M9.5 14V5a2.5 2.5 0 015 0v9a4.5 4.5 0 11-5 0zM12 9v8"/>',
  gota: '<path d="M12 3c4 5 6 8 6 11a6 6 0 01-12 0c0-3 2-6 6-11z"/>',
  onda: '<path d="M4 9v6M8 7a8 8 0 010 10M12 5a11 11 0 010 14M16 3a15 15 0 010 18"/>',
  som: '<path d="M4 9v6h4l5 4V5L8 9zM16 9a5 5 0 010 6M19 6a9 9 0 010 12"/>',
  gas: '<path d="M6 18a4 4 0 010-8 6 6 0 0111-2 5 5 0 011 10zM8 21h2M14 21h2"/>',
  mov: '<circle cx="13" cy="4" r="2"/><path d="M12 8l-4 4M12 8l1 6 4 6M13 14l-4 6M12 9l5 3"/>',
  forca: '<path d="M12 3v10M8 9l4 4 4-4M4 18h16M4 21h16"/>',
  ima: '<path d="M6 4v8a6 6 0 0012 0V4h-4v8a2 2 0 01-4 0V4zM6 8h4M14 8h4"/>',
  coracao: '<path d="M12 20C5 15 3 11 4 8c1-4 6-4 8 0 2-4 7-4 8 0 1 3-1 7-8 12z"/>',
  vento: '<path d="M3 9h11a3 3 0 10-3-3M3 13h15a3 3 0 11-3 3M3 17h7"/>',
  chama: '<path d="M12 2c1 5 6 7 6 13a6 6 0 01-12 0c0-3 2-4 2-7 2 1 3 2 3 4 1-3 1-6 1-10z"/>'
};
const CORES = ['#1f5fae', '#0f7c74', '#b3261e', '#6b3fa0', '#c25a00', '#2b2d31', '#a8236b', '#5b6b1e'];

// Todos os sensores usam o mesmo formato. É o que o "Criar sensor" edita.
const PRONTOS = [
  { id: 'luz', name: 'Luz (LDR)', q: 'Luminosidade', unit: 'lux', min: 0, max: 1000, val: 300, out: 'resist', mode: 'formula', fx: '500000 * pow(x + 1, -0.8)', y0: 500000, y1: 2000, noise: 0, tau: 0.05, color: '#c25a00', icon: 'luz', desc: 'A resistência cai quando a luz aumenta. Use com um resistor de 10 kΩ, formando um divisor de tensão.' },
  { id: 'temp', name: 'Temperatura', q: 'Temperatura', unit: '°C', min: -40, max: 125, val: 25, out: 'analog', mode: 'lin', y0: 0.1, y1: 1.75, noise: 0.1, tau: 1, color: '#b3261e', icon: 'temp', desc: 'Gera 0,5 V a 0 °C e sobe 10 mV por grau, como o TMP36.' },
  { id: 'dist', mod: 'HC-SR04', name: 'Distância', q: 'Distância', unit: 'cm', min: 2, max: 400, val: 60, out: 'pulse', mode: 'formula', fx: '58 * x', y0: 116, y1: 23200, noise: 0, tau: 0, color: '#1f5fae', icon: 'onda', desc: 'Ultrassom: um pulso em TRIG dispara o som, e ECHO fica em HIGH pelo tempo de ida e volta (cerca de 58 µs por cm).' },
  { id: 'solo', name: 'Umidade do solo', q: 'Umidade', mod: '(higrômetro)', unit: '%', min: 0, max: 100, val: 40, out: 'dupla', mode: 'lin', y0: 4.5, y1: 1.5, thr: 50, inv: 1, noise: 0.5, tau: 0.5, color: '#5b6b1e', icon: 'gota', desc: 'A0 dá tensão alta no solo seco e baixa no molhado. D0 vai a LOW quando a umidade passa do limite ajustado no potenciômetro azul.' },
  { id: 'solocap', name: 'Solo capacitivo', q: 'Umidade', mod: 'v1.2', unit: '%', min: 0, max: 100, val: 40, out: 'analog', mode: 'lin', y0: 2.9, y1: 1.2, noise: 0.4, tau: 0.5, color: '#15171b', icon: 'gota', desc: 'Mede a umidade pela capacitância, sem metal exposto, por isso não enferruja como o de forquilha. A tensão cai quando o solo fica úmido: perto de 2,9 V seco e 1,2 V molhado. Não molhe a parte de cima, onde ficam os componentes.' },
  { id: 'pregos', name: 'Umidade com dois pregos', q: 'Umidade da terra', unit: '%', min: 0, max: 100, val: 30, out: 'resist', mode: 'formula', fx: '1000000 * exp(-0.06 * x)', y0: 1000000, y1: 2500, noise: 0.6, tau: 0.5, color: '#8a5a33', icon: 'gota', desc: 'Sensor caseiro: a água da terra conduz eletricidade entre os pregos. Terra seca tem resistência muito alta, e terra molhada tem resistência baixa. Use com um resistor de 10 kΩ, formando um divisor de tensão. Não tem lado certo. Os valores mudam com o tipo de terra e a distância entre os pregos, então meça os seus. Para os pregos durarem mais, ligue a energia só na hora de ler.' },
  { id: 'chuva', name: 'Chuva', q: 'Água na placa', unit: '%', min: 0, max: 100, val: 0, out: 'dupla', mode: 'lin', y0: 4.8, y1: 1, thr: 30, inv: 1, noise: 0.5, tau: 0.3, color: '#1f5fae', icon: 'gota', desc: 'As gotas ligam as trilhas da placa. A0 dá tensão menor quanto mais água houver, e D0 vai a LOW quando passa do limite.' },
  { id: 'lm35', name: 'Temperatura LM35', q: 'Temperatura', unit: '°C', min: 0, max: 150, val: 25, out: 'analog', mode: 'lin', y0: 0, y1: 1.5, noise: 0.1, tau: 1, color: '#2b2d31', icon: 'temp', desc: 'Sobe 10 mV por grau: 25 °C dão 0,25 V. O componente mede de −55 °C a 150 °C, mas abaixo de 0 °C precisa de um circuito extra, então aqui a faixa começa em 0 °C.' },
  { id: 'som', mod: 'KY-037', name: 'Som', q: 'Nível de som', unit: 'dB', min: 30, max: 120, val: 50, out: 'dupla', thr: 70, inv: 0, mode: 'lin', y0: 0.2, y1: 4.5, noise: 3, tau: 0.05, color: '#6b3fa0', icon: 'som', desc: 'Microfone com comparador. A0 dá uma tensão que sobe com o nível de som, e D0 vai a HIGH quando passa do limite ajustado no potenciômetro azul. O ruído de A0 é alto de propósito: experimente calcular a média.' },
  { id: 'gas', mod: 'MQ', name: 'Gás e fumaça', q: 'Concentração', unit: 'ppm', min: 0, max: 10000, val: 300, out: 'dupla', thr: 1000, inv: 1, mode: 'formula', fx: '5 * x / (x + 2000)', y0: 0, y1: 4.2, noise: 0.5, tau: 1.5, color: '#2b2d31', icon: 'gas', desc: 'Módulo da família MQ (MQ-2, MQ-5, MQ-135…). A tensão de A0 sobe com o gás, mas a resposta não é linear: satura em concentrações altas. D0 vai a LOW quando passa do limite ajustado no potenciômetro, que fica atrás da placa. Os valores em ppm são didáticos.' },
  { id: 'pres', name: 'Presença', mod: 'HC-SR501', q: 'Movimento', unit: '%', min: 0, max: 100, val: 0, out: 'digital', mode: 'lin', y0: 0, y1: 5, thr: 50, inv: 0, noise: 0, tau: 0, color: '#1f8a4c', icon: 'mov', desc: 'Sensor PIR: percebe o calor de pessoas em movimento. OUT vai a HIGH quando há movimento. No módulo real, os dois potenciômetros laranja ajustam o alcance e o tempo em HIGH, e ele precisa de cerca de 1 minuto para estabilizar.' },
  { id: 'toque', name: 'Toque', mod: 'TTP223', q: 'Dedo no sensor', unit: '%', min: 0, max: 100, val: 0, out: 'digital', mode: 'lin', y0: 0, y1: 5, thr: 50, inv: 0, noise: 0, tau: 0, color: '#123f6e', icon: 'forca', desc: 'Sensor capacitivo: SIG vai a HIGH quando o dedo encosta no círculo, e volta a LOW quando sai. Na simulação, passe de 50 % para tocar.' },
  { id: 'vibra', name: 'Vibração', mod: 'SW-420', q: 'Vibração', unit: '%', min: 0, max: 100, val: 0, out: 'digital', mode: 'lin', y0: 0, y1: 5, thr: 40, inv: 0, noise: 0, tau: 0, color: '#1660b0', icon: 'mov', desc: 'Parado, D0 fica em LOW. Quando a peça azul balança, D0 vai a HIGH. O potenciômetro ajusta a sensibilidade.' },
  { id: 'incl', name: 'Inclinação', mod: 'SW-520D', q: 'Inclinação', unit: '°', min: 0, max: 180, val: 0, out: 'digital', mode: 'lin', y0: 0, y1: 5, thr: 45, inv: 0, noise: 0, tau: 0, color: '#1660b0', icon: 'mov', desc: 'Dentro do tubo dourado há bolinhas de metal. Em pé, elas fecham o contato e D0 fica em LOW. Inclinado além de cerca de 45°, D0 vai a HIGH.' },
  { id: 'luzmod', name: 'Luz com LM393', q: 'Luminosidade', unit: 'lux', min: 0, max: 1000, val: 300, out: 'dupla', mode: 'formula', fx: '5 * 500000 * pow(x + 1, -0.8) / (500000 * pow(x + 1, -0.8) + 10000)', y0: 4.9, y1: 0.8, thr: 200, inv: 1, noise: 0.3, tau: 0.05, color: '#1660b0', icon: 'luz', desc: 'LDR que já vem com o divisor de tensão. A0 cai quando a luz aumenta, e D0 vai a LOW quando a luz passa do limite do potenciômetro.' },
  { id: 'linha', name: 'Seguidor de linha', mod: 'TCRT5000', q: 'Cor do chão (0 preto, 100 branco)', unit: '%', min: 0, max: 100, val: 100, out: 'dupla', mode: 'lin', y0: 4.5, y1: 0.3, thr: 50, inv: 1, noise: 0.5, tau: 0, color: '#1660b0', icon: 'onda', desc: 'Emite infravermelho e mede o reflexo. No branco, A0 é baixa e D0 fica em LOW; na linha preta, A0 sobe e D0 vai a HIGH. Alguns módulos trabalham ao contrário: confira o seu.' },
  { id: 'veloc', name: 'Velocidade (fenda)', q: 'Fenda tampada', unit: '%', min: 0, max: 100, val: 0, out: 'dupla', mode: 'lin', y0: 0.3, y1: 4.7, thr: 50, inv: 0, noise: 0.2, tau: 0, color: '#1660b0', icon: 'mov', desc: 'Um feixe de luz atravessa a fenda. D0 vai a HIGH quando algo tampa o feixe. Com um disco furado na roda, o programa conta os pulsos e calcula a velocidade.' },
  { id: 'hall', name: 'Campo magnético', mod: 'KY-024', q: 'Campo do ímã', unit: 'mT', min: -100, max: 100, val: 0, out: 'dupla', mode: 'lin', y0: 1.1, y1: 3.9, thr: 30, inv: 0, noise: 0.3, tau: 0, color: '#cf1f26', icon: 'mov', desc: 'Sensor Hall. Sem ímã, A0 fica perto de 2,5 V. Um polo faz a tensão subir e o outro faz descer. D0 vai a HIGH quando o campo passa do limite.' },
  { id: 'agua', name: 'Nível de água', q: 'Nível', unit: 'mm', min: 0, max: 40, val: 0, out: 'analog', mode: 'lin', y0: 0, y1: 3.4, noise: 0.6, tau: 0.3, color: '#d0262b', icon: 'gota', desc: 'A água liga as trilhas da placa vermelha: quanto mais fundo, maior a tensão em S. As trilhas se desgastam com o tempo, então ligue o + só na hora de medir.' },
  { id: 'ir', mod: 'FC-51', name: 'Obstáculo infravermelho', q: 'Distância do obstáculo', unit: 'cm', min: 1, max: 40, val: 30, out: 'digital', mode: 'lin', y0: 0, y1: 5, thr: 15, inv: 0, noise: 0, tau: 0, color: '#155f96', icon: 'mov', desc: 'O LED transparente emite luz infravermelha e o preto recebe o reflexo. OUT vai a LOW quando há um obstáculo a até 15 cm. No módulo real, o potenciômetro ajusta o alcance (de 2 a 30 cm), e objetos pretos refletem pouco.' },
  { id: 'forca', name: 'Força', q: 'Força', unit: 'N', min: 0, max: 100, val: 10, out: 'resist', mode: 'formula', fx: '30000 / (x + 0.1)', y0: 300000, y1: 300, noise: 0, tau: 0.02, color: '#a8236b', icon: 'forca', desc: 'Quanto mais força, menor a resistência. Use em um divisor de tensão.' }
];
let meus = [];
const defs = id => meus.find(d => d.id === id) || PRONTOS.find(d => d.id === id);
const UNI = { analog: 'V', dupla: 'V', resist: 'Ω', digital: '', pulse: 'µs' };
const cacheFx = new Map();
const digi = (d, x) => (x > d.thr) !== !!d.inv ? 5 : 0;
function saida(d, x) { // grandeza física -> sinal elétrico
  if (d.out === 'digital') return digi(d, x);
  let y;
  if (d.mode === 'formula') {
    if (!cacheFx.has(d.fx)) cacheFx.set(d.fx, compilaFormula(d.fx));
    y = cacheFx.get(d.fx)(x, H, { constrain: (v, a, b) => lim(v, a, b), sq: v => v * v });
  } else y = d.y0 + (d.y1 - d.y0) * (x - d.min) / (d.max - d.min || 1);
  if (!isFinite(y)) y = 0;
  return d.out === 'resist' ? lim(y, 0.1, 1e8) : d.out === 'analog' || d.out === 'dupla' ? lim(y, 0, 5) : lim(y, 0, 1e6);
}
const CORLED = { vermelho: ['#e3231b', 1.8], amarelo: ['#f2b600', 2], verde: ['#1faa3c', 2.1], azul: ['#2a6bff', 3], branco: ['#f4f4f4', 3] };
const perna = (x, y1, y2) => `<path d="M${x} ${y1}V${y2}" stroke="#8b8e94" stroke-width="2.4" stroke-linecap="round"/>`;
const pt = (x, y) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#d9a514" stroke="#17181a" stroke-width=".6"/>`;
const rot = (x, y, t, o = '') => `<text x="${x}" y="${y}" font-size="7" text-anchor="middle" fill="#fff" ${o}>${esc(t)}</text>`;

// Cada tipo: dimensões, pinos, propriedades, desenho, modelo elétrico (st) e correntes medidas (cur).
const T = {
  uno: {
    n: 'Arduino Uno R3', w: 280, h: 180, solo: true, p: {}, hot: [{ k: 'reset', x: 20, y: 14, r: 11 }], une: [['SDA', 'A4'], ['SCL', 'A5'], ['IOREF', '5V']],
    pins() { return this._p ??= [...['SCL', 'SDA', 'AREF', 'GND.1', '13', '12', '11', '10', '9', '8'].map((n, i) => ({ n, x: 60 + i * 10, y: 10 })), ...['7', '6', '5', '4', '3', '2', '1', '0'].map((n, i) => ({ n, x: 180 + i * 10, y: 10 })), ...['IOREF', 'RESET', '3V3', '5V', 'GND.2', 'GND.3', 'VIN'].map((n, i) => ({ n, x: 110 + i * 10, y: 170 })), ...[0, 1, 2, 3, 4, 5].map(i => ({ n: 'A' + i, x: 200 + i * 10, y: 170 }))]; },
    st(s, c, n) { if (!c.burnt) s.D(c, 0, n[this.pins().findIndex(p => p.n === '5V')], n[this.pins().findIndex(p => p.n === 'VIN')], .4, 1); },
    draw(c, L) {
      const t = (x, y, a, z = 7, k = 'middle') => `<text x="${x}" y="${y}" font-size="${z}" fill="#fff" text-anchor="${k}">${a}</text>`, on = L && L.led13 > .02, furo = (x, y) => `<circle cx="${x}" cy="${y}" r="5.500" fill="var(--desk)" stroke="#d8dfe6" stroke-width="1.6"/>`, smd = (x, y, k) => `<rect x="${x}" y="${y}" width="9" height="5.500" rx="1" fill="${k}"/><path d="M${x} ${y}h2v5.500h-2zM${x + 7} ${y}h2v5.500h-2z" fill="#dfe3e8"/>`, cap = (x, y) => `<rect x="${x - 11}" y="${y - 11}" width="22" height="22" rx="3" fill="#23262b"/><circle cx="${x}" cy="${y}" r="10" fill="#d3d8de"/><path d="M${x - 9} ${y - 4}a10 10 0 0118 0z" fill="#2c3036"/>`;
      let s = `<path d="M6 0H262L268 8V20L280 32V150L268 162V174L262 180H6L0 174V6Z" fill="#1769a8"/><path d="M0 172L6 180H262L268 174V169H0Z" fill="#0f4c7d"/><path d="M96 88h40l12 12h26M110 128h30l10-10h22M206 96h18l14-14h16M206 118h20l10 10v18M190 134v14h18" fill="none" stroke="#2f86c9" stroke-width="1.6"/>${furo(48, 10)}${furo(262, 44)}${furo(262, 138)}${furo(54, 170)}
<rect x="8" y="4" width="24" height="20" rx="2" fill="#c9ced4"/><circle cx="20" cy="14" r="6.500" fill="#d8322a"/><rect x="-14" y="32" width="58" height="46" rx="2" fill="#c3c8ce"/><rect x="-14" y="68" width="58" height="10" rx="2" fill="#979da5"/><path d="M-8 42h14v22H-8z" fill="#7d848d"/><path d="M26 40h12M26 46h12" stroke="#979da5" stroke-width="2"/>
<rect x="-10" y="118" width="50" height="40" rx="3" fill="#1d1f23"/><rect x="28" y="118" width="12" height="40" fill="#34383f"/><rect x="-10" y="148" width="50" height="10" rx="3" fill="#0c0d10"/>${cap(60, 128)}${cap(60, 152)}<rect x="58" y="98" width="34" height="13" rx="6.500" fill="#d3d8de"/><rect x="61" y="100" width="28" height="5" rx="2.500" fill="#f1f3f6"/><text x="75" y="107.500" font-size="6" text-anchor="middle" fill="#4a4f58">16 MHz</text>
<rect x="60" y="66" width="20" height="20" rx="1.500" fill="#23262b" transform="rotate(45 70 76)"/><path d="${[0, 1, 2, 3, 4, 5].map(i => `M${174 + i * 5} 96v-4M${174 + i * 5} 128v4M170 ${100 + i * 5}h-4M203 ${100 + i * 5}h4`).join('')}" stroke="#dfe3e8" stroke-width="2"/><rect x="169" y="95" width="35" height="34" rx="2" fill="#202329"/><circle cx="175" cy="101" r="2" fill="#454b55"/>
<rect x="244" y="74" width="22" height="32" rx="2" fill="#1a1c20"/>${[0, 1].map(a => [0, 1, 2].map(b => `<circle cx="${250 + a * 10}" cy="${80 + b * 10}" r="2.600" fill="#e8d9a6"/>`).join('')).join('')}${smd(100, 118, '#b58a4a')}${smd(212, 60, '#2c3036')}${smd(140, 140, '#b58a4a')}
${[['L', 50, on ? '#ffb12e' : '#c9d3b6'], ['TX', 60, L?.tx ? '#ffe27a' : '#d9dfe6'], ['RX', 70, '#d9dfe6']].map(([a, y, k]) => `<rect x="96" y="${y}" width="9" height="5.500" rx="1" fill="${k}"/>${t(92, y + 5.5, a, 6.5, 'end')}`).join('')}${on ? '<circle cx="100.500" cy="53" r="11" fill="#ffb12e" opacity=".4"/>' : ''}<rect x="228" y="60" width="9" height="5.500" rx="1" fill="${L ? '#4be36a' : '#d9dfe6'}"/>${L ? '<circle cx="232.500" cy="62.700" r="9" fill="#4be36a" opacity=".35"/>' : ''}${t(232, 57, 'ON', 6.5)}
<rect x="118" y="54" width="88" height="24" rx="12" fill="none" stroke="#fff" stroke-width="1.2" stroke-dasharray="2 2"/>${t(162, 72, 'UNO R3', 17)}<rect x="54" y="3.500" width="102" height="13" fill="#17181a"/><rect x="174" y="3.500" width="82" height="13" fill="#17181a"/><rect x="104" y="163.500" width="72" height="13" fill="#17181a"/><rect x="194" y="163.500" width="62" height="13" fill="#17181a"/><path d="M96 43.500h158M108 143h66M196 143h58" stroke="#fff" stroke-width=".7"/>${t(215, 51.5, 'DIGITAL (PWM ~)', 6.5)}${t(141, 140.500, 'POWER', 6.5)}${t(225, 140.500, 'ANALOG IN', 6.5)}`;
      for (const p of this.pins()) { const a = p.n.split('.')[0], up = p.y < 90, q = (['3', '5', '6', '9', '10', '11'].includes(a) ? '~' : '') + (a === '1' ? 'TX 1' : a === '0' ? 'RX 0' : a); s += `<rect x="${p.x - 3}" y="${p.y - 3}" width="6" height="6" fill="#000" stroke="#6d737c" stroke-width=".8"/><text transform="translate(${p.x + 2.4} ${up ? 20 : 160}) rotate(-90)" font-size="6.800" fill="#fff" text-anchor="${up ? 'end' : 'start'}">${q}</text>`; }
      return s;
    }
  },
  proto: {
    n: 'Protoboard', w: 330, h: 190, p: {},
    pins() { if (this._p) return this._p; const a = [], c = i => 20 + i * 10; for (let i = 0; i < 30; i++) { [['t+', 10], ['t-', 20], ['b+', 170], ['b-', 180]].forEach(([r, y]) => a.push({ n: r + (i + 1), x: c(i), y, g: r })); 'abcde'.split('').forEach((r, k) => a.push({ n: r + (i + 1), x: c(i), y: 40 + k * 10, g: 'u' + i })); 'fghij'.split('').forEach((r, k) => a.push({ n: r + (i + 1), x: c(i), y: 110 + k * 10, g: 'l' + i })); } return this._p = a; },
    draw() { return `<rect width="330" height="190" rx="6" fill="#fbfaf6" stroke="#b9b6ab" stroke-width="1.5"/><rect x="8" y="91" width="314" height="8" fill="#dedbd0"/><path d="M12 4h306M12 164h306" stroke="#d8322a" stroke-width="1.4"/><path d="M12 26h306M12 186h306" stroke="#2356c9" stroke-width="1.4"/><path d="${this.pins().map(p => `M${p.x - 2} ${p.y - 2}h4v4h-4z`).join('')}" fill="#4a4b4e"/>${[1, 5, 10, 15, 20, 25, 30].map(i => `<text x="${10 + i * 10}" y="34" font-size="6.5" text-anchor="middle" fill="#5b5d61">${i}</text>`).join('')}${'abcdefghij'.split('').map((r, k) => `<text x="9" y="${(k < 5 ? 42 : 62) + k * 10}" font-size="7" text-anchor="middle" fill="#5b5d61">${r}</text>`).join('')}`; }
  },
  bat: {
    n: 'Bateria', w: 60, h: 80, p: { v: 9 }, f: [['v', 'Tensão (V)', 'num', 0.5, 24]], pins: () => [{ n: '+', x: 10, y: 0 }, { n: '−', x: 50, y: 0 }],
    draw: c => `${perna(10, 0, 14)}${perna(50, 0, 14)}<rect x="0" y="12" width="60" height="68" rx="4" fill="#26282b"/><rect x="0" y="12" width="60" height="22" rx="4" fill="#d58a1c"/><text x="10" y="29" font-size="15" fill="#fff" text-anchor="middle">+</text><text x="50" y="29" font-size="15" fill="#fff" text-anchor="middle">−</text><text x="30" y="62" font-size="17" font-weight="600" fill="#fff" text-anchor="middle">${fmt(c.p.v)} V</text>`,
    st: (s, c, n) => s.V(n[0], n[1], c.p.v, 1), cur: (c, v, n) => [(c.p.v - v[n[0]] + v[n[1]])]
  },
  res: {
    n: 'Resistor', w: 40, h: 10, oy: 5, p: { r: 220 }, f: [['r', 'Resistência (Ω)', 'num', 1, 1e7]], pins: () => [{ n: '1', x: 0, y: 0 }, { n: '2', x: 40, y: 0 }], box: [6, -7, 28, 14],
    draw(c) { const C = ['#17181a', '#7a4a1e', '#d8322a', '#f08a1c', '#f2cf1c', '#1faa3c', '#2356c9', '#8a3fc2', '#85888d', '#fff']; let e = Math.floor(Math.log10(c.p.r) + 1e-9) - 1, m = Math.round(c.p.r / 10 ** e); return `<path d="M0 0H40" stroke="#8b8e94" stroke-width="2.4" stroke-linecap="round"/><rect x="7" y="-5.5" width="26" height="11" rx="4" fill="#e2c79a"/><rect x="7" y="2.5" width="26" height="3" rx="1.5" fill="#c4a672"/>${[C[Math.floor(m / 10) % 10], C[m % 10], C[lim(e, 0, 9)], '#b58a1e'].map((k, i) => `<rect x="${11 + i * 5}" y="-5.5" width="2.8" height="11" fill="${k}"/>`).join('')}<text x="20" y="14" font-size="7" text-anchor="middle" fill="var(--ink)" stroke="var(--desk)" stroke-width="2" paint-order="stroke">${eng(c.p.r, 'Ω')}</text>`; },
    st: (s, c, n) => s.R(n[0], n[1], c.p.r)
  },
  led: {
    n: 'LED', w: 20, h: 40, p: { cor: 'vermelho' }, f: [['cor', 'Cor', 'sel', Object.keys(CORLED)]], pins: () => [{ n: 'Ânodo (+)', x: 0, y: 40 }, { n: 'Cátodo (−)', x: 20, y: 40 }], box: [-3, -4, 26, 36],
    draw(c, L) { const k = CORLED[c.p.cor][0], b = L ? lim(Math.sqrt(Math.max(0, L.i[0]) / .015), 0, 1) : 0, x = c.burnt; return `${b > .03 ? `<circle cx="10" cy="10" r="${14 + 16 * b}" fill="${k}" opacity="${.12 + .3 * b}"/>` : ''}<path d="M4 24L0 32V40" fill="none" stroke="#8b8e94" stroke-width="2.4" stroke-linecap="round"/><path d="M16 24L20 32V40" fill="none" stroke="#8b8e94" stroke-width="2.4" stroke-linecap="round"/><path d="M0 22V9a10 10 0 0120 0v13z" fill="${x ? '#4a4b4e' : k}" opacity="${x ? 1 : .55 + .45 * b}"/><path d="M4 18V9a6 6 0 013-5" fill="none" stroke="#fff" stroke-width="2" opacity="${.5 + .5 * b}" stroke-linecap="round"/><path d="M-3 21h26v5h-26z" fill="${x ? '#2b2d31' : k}"/><path d="M19 21h4v5h-4z" fill="#0005"/>${x ? '<path d="M3 5l14 13M17 5L3 18" stroke="#ff6f66" stroke-width="2.5"/>' : ''}<text x="-7" y="37" font-size="9" text-anchor="middle" fill="var(--ink)">+</text>`; },
    st(s, c, n) { if (!c.burnt) s.D(c, 0, n[0], n[1], CORLED[c.p.cor][1], 10); }, cur: (c, v, n) => [c.burnt || !c.d?.[0] ? 0 : (v[n[0]] - v[n[1]] - CORLED[c.p.cor][1]) / 10],
    chk(c, i) { if (i[0] > .035 && !c.burnt) { c.burnt = true; return `O LED queimou: passaram ${fmt(i[0] * 1000, 1)} mA e o limite é perto de 20 mA. Ponha um resistor em série.`; } }
  },
  rgb: {
    n: 'LED RGB', w: 60, h: 50, p: {}, pins: () => ['Vermelho', 'Comum (−)', 'Verde', 'Azul'].map((n, i) => ({ n, x: i * 20, y: 50 })), box: [8, -2, 44, 44],
    draw(c, L) { const b = L ? L.i.map(i => lim(Math.sqrt(Math.max(0, i) / .012), 0, 1)) : [0, 0, 0], m = Math.max(...b), k = `rgb(${b.map(x => Math.round(255 * x)).join()})`; return `${m > .03 ? `<circle cx="30" cy="14" r="${18 + 16 * m}" fill="${k}" opacity=".35"/>` : ''}${[0, 20, 40, 60].map((x, i) => `<path d="M${21 + i * 6} 28L${x} 40V50" fill="none" stroke="#8b8e94" stroke-width="2.2"/>`).join('')}<path d="M18 28V13a12 12 0 0124 0v15z" fill="${c.burnt ? '#4a4b4e' : m > .03 ? k : '#dfe3e8'}" stroke="#8b8e94"/><path d="M15 26h30v5H15z" fill="#c3c8ce"/>${['R', '−', 'G', 'B'].map((t, i) => `<text x="${i * 20 + 6}" y="49" font-size="8" fill="var(--ink)" text-anchor="middle">${t}</text>`).join('')}`; },
    st(s, c, n) { if (!c.burnt) [[0, 1.9], [2, 2.9], [3, 3]].forEach(([k, vf], j) => s.D(c, j, n[k], n[1], vf, 10)); }, cur: (c, v, n) => [[0, 1.9], [2, 2.9], [3, 3]].map(([k, vf], j) => c.burnt || !c.d?.[j] ? 0 : (v[n[k]] - v[n[1]] - vf) / 10),
    chk(c, i) { if (Math.max(...i) > .035 && !c.burnt) { c.burnt = true; return 'O LED RGB queimou por excesso de corrente. Cada cor precisa do próprio resistor.'; } }
  },
  btn: {
    n: 'Botão', w: 40, h: 30, p: {}, pins: () => [{ n: '1', x: 0, y: 30 }, { n: '2', x: 40, y: 30 }], box: [4, 0, 32, 28],
    draw: c => `<path d="M6 22H0V30M34 22H40V30" fill="none" stroke="#8b8e94" stroke-width="2.4"/><rect x="5" y="0" width="30" height="27" rx="3" fill="#c3c8ce"/><rect x="5" y="22" width="30" height="5" rx="2" fill="#93989e"/><circle cx="20" cy="${c.on ? 13 : 12}" r="9" fill="${c.on ? '#7d120e' : '#d8322a'}"/>${c.on ? '' : '<path d="M14 9a7 7 0 016-4" stroke="#ff9c96" stroke-width="2" fill="none" stroke-linecap="round"/>'}`,
    st: (s, c, n) => c.on && s.R(n[0], n[1], .05)
  },
  chave: {
    n: 'Chave', w: 40, h: 30, p: { on: false }, f: [['on', 'Ligada', 'chk']], pins: () => [{ n: '1', x: 0, y: 30 }, { n: '2', x: 40, y: 30 }], box: [2, 0, 36, 28],
    draw: c => `<path d="M6 22H0V30M34 22H40V30" fill="none" stroke="#8b8e94" stroke-width="2.4"/><rect x="2" y="2" width="36" height="24" rx="4" fill="#2b2d31"/><rect x="${c.p.on ? 20 : 5}" y="5" width="15" height="18" rx="2" fill="${c.p.on ? '#4b93ff' : '#93989e'}"/>`,
    st: (s, c, n) => c.p.on && s.R(n[0], n[1], .05)
  },
  pot: {
    n: 'Potenciômetro', w: 40, h: 50, p: { r: 10000, x: 50 }, f: [['r', 'Resistência total (Ω)', 'num', 100, 1e6], ['x', 'Posição (%)', 'range', 0, 100]], pins: () => [{ n: '1', x: 0, y: 50 }, { n: 'Cursor', x: 20, y: 50 }, { n: '2', x: 40, y: 50 }], box: [0, 0, 40, 40],
    draw: c => `${perna(0, 34, 50)}${perna(20, 34, 50)}${perna(40, 34, 50)}<circle cx="20" cy="19" r="21" fill="#2356c9"/><circle cx="20" cy="19" r="14" fill="#e6e8eb"/><g transform="rotate(${-135 + 2.7 * c.p.x} 20 19)"><path d="M20 19V7" stroke="#17181a" stroke-width="3.5" stroke-linecap="round"/></g>`,
    st(s, c, n) { const k = lim(c.p.x / 100, .001, .999); s.R(n[0], n[1], c.p.r * k); s.R(n[1], n[2], c.p.r * (1 - k)); }
  },
  cap: {
    n: 'Capacitor', w: 20, h: 40, p: { u: 100 }, f: [['u', 'Capacitância (µF)', 'num', .1, 10000]], pins: () => [{ n: '+', x: 0, y: 40 }, { n: '−', x: 20, y: 40 }], box: [-2, 0, 24, 32],
    draw: c => `${perna(0, 26, 40)}${perna(20, 26, 40)}<rect x="-2" y="0" width="24" height="30" rx="3" fill="#1c3a78"/><rect x="16" y="0" width="6" height="30" rx="2" fill="#b7c4de"/><text x="7" y="18" font-size="7" fill="#fff" text-anchor="middle">${fmt(c.p.u)}</text><text x="-7" y="38" font-size="9" fill="var(--ink)" text-anchor="middle">+</text>`,
    st(s, c, n) { const g = c.p.u * 1e-6 / Math.max(s.dt, 1e-5); s.G(n[0], n[1], g); s.I(n[1], n[0], g * (c.vc || 0)); }
  },
  buz: {
    n: 'Buzzer', w: 40, h: 50, p: {}, pins: () => [{ n: '+', x: 10, y: 50 }, { n: '−', x: 30, y: 50 }], box: [0, 0, 40, 42],
    draw: (c, L) => `${perna(10, 36, 50)}${perna(30, 36, 50)}<circle cx="20" cy="20" r="20" fill="#232528"/><circle cx="20" cy="20" r="14" fill="#33363a"/><circle cx="20" cy="20" r="3.5" fill="#000"/><text x="3" y="48" font-size="9" fill="var(--ink)" text-anchor="middle">+</text>${L && L.i[0] > .003 ? '<path d="M44 10a14 14 0 010 20M50 5a22 22 0 010 30M-4 10a14 14 0 000 20M-10 5a22 22 0 000 30" stroke="var(--red)" stroke-width="2.5" fill="none" stroke-linecap="round"/>' : ''}`,
    st: (s, c, n) => s.R(n[0], n[1], 250), cur: (c, v, n) => [(v[n[0]] - v[n[1]]) / 250]
  },
  motor: {
    n: 'Motor DC', w: 60, h: 60, p: {}, pins: () => [{ n: '1', x: 20, y: 60 }, { n: '2', x: 40, y: 60 }], box: [0, 0, 60, 52],
    draw: (c, L) => `${perna(20, 44, 60)}${perna(40, 44, 60)}<circle cx="30" cy="25" r="25" fill="#93989e"/><circle cx="30" cy="25" r="20" fill="#c3c8ce"/><g transform="rotate(${Math.round(c.ang || 0)} 30 25)"><path d="M30 7a5 5 0 010 13 5 5 0 010-13zM30 30a5 5 0 010 13 5 5 0 010-13zM12 25a5 5 0 0113 0 5 5 0 01-13 0zM35 25a5 5 0 0113 0 5 5 0 01-13 0z" fill="#d8322a"/></g><circle cx="30" cy="25" r="4" fill="#17181a"/>`,
    st: (s, c, n) => s.R(n[0], n[1], 60), cur: (c, v, n) => [(v[n[0]] - v[n[1]]) / 60]
  },
  roda: {
    n: 'Motor com roda', w: 120, h: 100, p: {}, pins: () => [{ n: '+ (vermelho)', x: 120, y: 40 }, { n: '− (preto)', x: 120, y: 60 }], box: [0, 8, 112, 84],
    draw: c => `<path d="M96 46C108 46 106 40 120 40" fill="none" stroke="#d8322a" stroke-width="3" stroke-linecap="round"/><path d="M96 56C108 56 106 60 120 60" fill="none" stroke="#17181a" stroke-width="3" stroke-linecap="round"/><rect x="76" y="34" width="26" height="32" rx="4" fill="#b9bfc7"/><rect x="76" y="56" width="26" height="10" rx="4" fill="#8b929c"/><rect x="96" y="38" width="7" height="24" rx="2" fill="#2b2f36"/><path d="M28 32h50a4 4 0 014 4v28a4 4 0 01-4 4H28z" fill="#f2c21a"/><path d="M28 60h54v4a4 4 0 01-4 4H28z" fill="#cf9d08"/><circle cx="76" cy="41" r="2" fill="#8a6a08"/><circle cx="76" cy="59" r="2" fill="#8a6a08"/><circle cx="40" cy="50" r="40" fill="#202227"/><circle cx="40" cy="50" r="36" fill="none" stroke="#3b3f47" stroke-width="5" stroke-dasharray="6 4" transform="rotate(${Math.round(c.ang || 0)} 40 50)"/><circle cx="40" cy="50" r="28" fill="#17181b"/><circle cx="40" cy="50" r="25" fill="none" stroke="#f2c21a" stroke-width="5"/><g transform="rotate(${Math.round(c.ang || 0)} 40 50)">${[0, 72, 144, 216, 288].map(a => `<path d="M36 46L37.500 26h5L44 46z" fill="${a ? '#f2c21a' : '#ffe27a'}" transform="rotate(${a} 40 50)"/>`).join('')}</g><circle cx="40" cy="50" r="8" fill="#cf9d08"/><circle cx="40" cy="50" r="3" fill="#6b5206"/>`,
    st: (s, c, n) => s.R(n[0], n[1], 40), cur: (c, v, n) => [(v[n[0]] - v[n[1]]) / 40]
  },
  ponte: {
    n: 'Ponte H L298N mini', w: 130, h: 150, p: {}, box: [18, 0, 94, 150],
    pins: () => [...['+', '−', 'IN1', 'IN2', 'IN3', 'IN4'].map((n, i) => ({ n, x: 10, y: [20, 40, 70, 90, 110, 130][i] })), ...['A1', 'A2', 'B1', 'B2'].map((n, i) => ({ n, l: `Motor ${n[0]}, saída ${n[1]}`, x: 120, y: 70 + i * 20 }))],
    draw(c) {
      const t = (x, y, a, k = 'middle', z = 9) => `<text x="${x}" y="${y}" font-size="${z}" fill="#fff" text-anchor="${k}">${a}</text>`, cp_ = x => `<rect x="${x - 15}" y="6" width="30" height="32" rx="3" fill="#23262b"/><circle cx="${x}" cy="22" r="13.500" fill="#d3d8de"/><path d="M${x - 12.5} 17a13.500 13.500 0 0125 0z" fill="#2c3036"/><text x="${x}" y="28" font-size="6.500" text-anchor="middle" fill="#23262b">100 µF</text>`;
      return `<rect width="130" height="150" rx="4" fill="#c9211c"/><path d="M0 142h130v4a4 4 0 01-4 4H4a4 4 0 01-4-4z" fill="#8d120f"/><path d="M50 74H30M50 88H30M50 110H30M50 124H30M84 74h20M84 88h20M84 110h20M84 124h20" stroke="#e6564f" stroke-width="3"/>${cp_(56)}${cp_(94)}<rect x="50" y="62" width="34" height="74" rx="2" fill="${c.burnt ? '#5a4a3a' : '#202329'}"/><path d="${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `M50 ${67 + i * 9}h-6M84 ${67 + i * 9}h6`).join('')}" stroke="#dfe3e8" stroke-width="3"/><circle cx="56" cy="68" r="2" fill="#454b55"/><text transform="translate(70 99) rotate(90)" font-size="10" fill="#fff" text-anchor="middle">MX1508</text>${this.pins().map(p => `<rect x="${p.x - 7}" y="${p.y - 8}" width="14" height="16" rx="2" fill="#1a1c20"/><circle cx="${p.x}" cy="${p.y}" r="3" fill="#f1e2b8"/>`).join('')}${t(26, 25, '+', 'middle', 14)}${t(26, 44, '−', 'middle', 14)}${['IN1', 'IN2', 'IN3', 'IN4'].map((n, i) => t(20, 73 + i * 20, n, 'start', 8)).join('')}${t(110, 83, 'A', 'end', 11)}${t(110, 123, 'B', 'end', 11)}${t(65, 53, 'L298N mini', 'middle', 8)}${c.burnt ? '<path d="M52 80l30 36M82 80l-30 36" stroke="#ffb0a8" stroke-width="4"/>' : ''}`;
    },
    st(s, c, n) {
      s.R(n[0], n[1], 2000); for (let i = 2; i < 6; i++) s.R(n[i], n[1], 47e3); if (c.burnt || !c.hb) return;
      for (const [a, o] of [[0, 6], [2, 8]]) { const x = c.hb[a], y = c.hb[a + 1]; if (!x && !y) continue; s.R(n[o], x && !y ? n[0] : n[1], .5); s.R(n[o + 1], y && !x ? n[0] : n[1], .5); }
    },
    upd(c, v, n) { const g = v[n[1]], liga = v[n[0]] - g > 2, h = [2, 3, 4, 5].map(i => liga && v[n[i]] - g > 2); if (h.join() !== (c.hb || [false, false, false, false]).join()) { c.hb = h; return true; } },
    cur: (c, v, n) => [v[n[0]] - v[n[1]]], chk(c, i) { if (i[0] > 10.5 && !c.burnt) { c.burnt = true; return 'A ponte H L298N mini queimou: ela aceita no máximo 10 V na alimentação.'; } }
  },
  servo: {
    n: 'Servo SG90', w: 90, h: 70, p: {}, pins: () => [{ n: 'GND', x: 0, y: 20 }, { n: 'VCC', x: 0, y: 30 }, { n: 'Sinal', x: 0, y: 40 }], box: [16, 0, 80, 56],
    draw: c => `<path d="M12 20H30Q38 20 38 27M12 30h26M12 40H30Q38 40 38 33" fill="none" stroke-width="3" stroke="#6b3a1e"/><path d="M12 30h28" stroke="#d8322a" stroke-width="3"/><path d="M12 40H30Q38 40 38 33" fill="none" stroke="#f08a1c" stroke-width="3"/><rect x="-5" y="14" width="19" height="32" rx="2" fill="#1d1f23"/>${[20, 30, 40].map(y => `<rect x="-2.500" y="${y - 2.500}" width="5" height="5" fill="#e8d9a6"/>`).join('')}<rect x="30" y="17" width="66" height="26" rx="4" fill="#2a63d8"/><circle cx="34" cy="30" r="2.500" fill="var(--desk)"/><circle cx="92" cy="30" r="2.500" fill="var(--desk)"/><rect x="40" y="8" width="46" height="44" rx="4" fill="#3f7df0" opacity=".93"/><path d="M40 46h46v2a4 4 0 01-4 4H44a4 4 0 01-4-4z" fill="#1f4fb5"/><circle cx="52" cy="24" r="8" fill="none" stroke="#c9d8f7" stroke-width="3" stroke-dasharray="2 1.500" opacity=".55"/><circle cx="53" cy="37" r="5.500" fill="none" stroke="#c9d8f7" stroke-width="3" stroke-dasharray="2 1.500" opacity=".55"/><circle cx="68" cy="30" r="13" fill="#2a63d8" stroke="#8fb4ff" stroke-width="1"/><g transform="rotate(${Math.round(90 - (c.ang ?? 90))} 68 30)"><path d="M62 30L65 -4a3 3 0 016 0L74 30a6 6 0 01-12 0z" fill="#f4f6f9" stroke="#8d95a1"/><circle cx="68" cy="0" r="1.300" fill="#8d95a1"/><circle cx="68" cy="7" r="1.300" fill="#8d95a1"/><circle cx="68" cy="14" r="1.300" fill="#8d95a1"/></g><circle cx="68" cy="30" r="3" fill="#7d858f"/><text x="63" y="64" font-size="10" fill="var(--ink)" text-anchor="middle">SG90 ${Math.round(c.ang ?? 90)}°</text>`,
    st: (s, c, n) => { s.R(n[1], n[0], 500); s.R(n[2], n[0], 1e5); }
  },
  rele: {
    n: 'Módulo relé', w: 90, h: 60, p: {}, pins: () => [{ n: 'VCC', x: 0, y: 10 }, { n: 'IN', x: 0, y: 30 }, { n: 'GND', x: 0, y: 50 }, { n: 'COM', x: 90, y: 20 }, { n: 'NA (abre)', x: 90, y: 40 }], box: [8, 0, 74, 60],
    draw: c => `<rect width="90" height="60" rx="4" fill="#0f5d3f"/><rect x="28" y="8" width="42" height="44" rx="2" fill="#2f7bff"/><text x="49" y="34" font-size="10" fill="#fff" text-anchor="middle">${c.rl ? 'LIGADO' : 'relé'}</text>${rot(15, 13, 'VCC')}${rot(12, 33, 'IN')}${rot(15, 53, 'GND')}${rot(78, 15, 'COM')}${rot(80, 50, 'NA')}<circle cx="18" cy="42" r="3" fill="${c.rl ? '#ff4b3e' : '#3a1512'}"/>${[[0, 10], [0, 30], [0, 50], [90, 20], [90, 40]].map(a => pt(...a)).join('')}`,
    st(s, c, n) { s.R(n[0], n[2], c.rl ? 100 : 5000); s.R(n[1], n[2], 1e4); if (c.rl) s.R(n[3], n[4], .05); },
    upd(c, v, n) { const on = v[n[0]] - v[n[2]] > 3.5 && v[n[1]] - v[n[2]] > 2.5; if (on !== !!c.rl) { c.rl = on; return true; } }
  },
  lcd: {
    n: 'LCD 16×2 I2C', w: 200, h: 90, p: { ad: '39' }, f: [['ad', 'Endereço I2C', 'sel', ['39', '63'], ['39 (0x27), o mais comum', '63 (0x3F)']]], pins: () => ['GND', 'VCC', 'SDA', 'SCL'].map((n, i) => ({ n, x: 0, y: 20 + i * 10 })), box: [10, 0, 190, 90],
    draw(c, L) { const l = c.lcd, on = l?.bl; return `<rect width="200" height="90" rx="4" fill="#0f5d3f"/><rect x="26" y="14" width="164" height="62" rx="3" fill="#17181a"/><rect x="33" y="22" width="150" height="46" fill="${on ? '#2b62e8' : '#1b2f63'}"/>${[0, 1].map(r => `<text x="36" y="${41 + r * 20}" font-size="15" textLength="144" lengthAdjust="spacing" fill="#fff" opacity="${c.fraco ? .5 : 1}" style="font-family:'JetBrains Mono',monospace;white-space:pre">${on ? esc(l.tx[r].join('')).replace(/ /g, '\u00a0') : ''}</text>`).join('')}${['GND', 'VCC', 'SDA', 'SCL'].map((n, i) => pt(0, 20 + i * 10) + `<text x="5" y="${22.5 + i * 10}" font-size="7" fill="#fff">${n}</text>`).join('')}`; },
    st: (s, c, n) => { s.R(n[1], n[0], 400); }
  },
  mult: {
    n: 'Multímetro', w: 80, h: 100, p: { m: 'V' }, f: [['m', 'Medir', 'sel', ['V', 'A', 'Ω'], ['Tensão (V, em paralelo)', 'Corrente (A, em série)', 'Resistência (Ω, sem energia)']]], pins: () => [{ n: 'COM (preto)', x: 20, y: 100 }, { n: '+ (vermelho)', x: 60, y: 100 }], box: [0, 0, 80, 92],
    draw: (c, L) => `<rect width="80" height="92" rx="8" fill="#2f7bff"/><rect x="0" y="80" width="80" height="12" rx="6" fill="#1c57c4"/><rect x="8" y="9" width="64" height="26" rx="2" fill="#cfe0c3"/><text x="68" y="28" font-size="14" font-weight="600" text-anchor="end" fill="#17181a">${L ? L.txt : '- - -'}</text><circle cx="40" cy="58" r="16" fill="#26282b"/><g transform="rotate(${{ V: -50, A: 0, 'Ω': 50 }[c.p.m]} 40 58)"><path d="M40 58V45" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g><text x="17" y="50" font-size="10" fill="#fff" text-anchor="middle">V</text><text x="58" y="44" font-size="10" fill="#fff" text-anchor="middle">A</text><text x="65" y="54" font-size="10" fill="#fff" text-anchor="middle">Ω</text>${`<path d="M20 86v14" stroke="#17181a" stroke-width="4"/><path d="M60 86v14" stroke="#d8322a" stroke-width="4"/>`}`,
    st(s, c, n) { if (c.p.m === 'A') s.R(n[1], n[0], .05); else if (c.p.m === 'V') s.R(n[1], n[0], 1e7); else s.I(n[0], n[1], 1e-4); },
    cur: (c, v, n) => { const d = v[n[1]] - v[n[0]]; return [c.p.m === 'A' ? d / .05 : c.p.m === 'V' ? d : d / 1e-4]; },
    txt: (c, i) => c.p.m === 'Ω' ? i > 5e6 ? 'aberto' : eng(i, 'Ω') : eng(i, c.p.m)
  },
  sen: {
    n: 'Sensor', w: 80, h: 80, p: { def: 'luz', x: 0 },
    pins(c) { const d = defs(c.p.def); return d.out === 'resist' ? [{ n: '1', x: 20, y: 80 }, { n: '2', x: 60, y: 80 }] : d.out === 'pulse' ? ['VCC', 'TRIG', 'ECHO', 'GND'].map((n, i) => ({ n, x: 10 + 20 * i, y: 80 })) : d.out === 'dupla' ? ['VCC', 'GND', 'D0', 'A0'].map((n, i) => ({ n, x: (d.id === 'som' || d.id === 'hall' ? [50, 30, 70, 10] : [70, 50, 30, 10])[i], y: 80 })) : ['VCC', 'OUT', 'GND'].map((n, i) => ({ n, x: d.id === 'ir' || d.id === 'vibra' || d.id === 'incl' ? [60, 20, 40][i] : d.id === 'toque' || d.id === 'agua' ? [40, 20, 60][i] : d.id === 'solocap' ? [40, 60, 20][i] : 20 + 20 * i, y: 80 })); }, box: [0, 0, 80, 70],
    draw(c, L) { const d = defs(c.p.def), ps = this.pins(c); if (VIS[d.id]) return VIS[d.id](c, L, `${fmt(+c.p.x)} ${d.unit}`); if (d.id === 'dist') {
      const olho = x => `<circle cx="${x}" cy="37" r="24" fill="#aeb5be"/><circle cx="${x}" cy="35.500" r="23" fill="#dfe3e8"/><circle cx="${x}" cy="36" r="17" fill="#4a4f58"/><circle cx="${x}" cy="36" r="14" fill="url(#tela)"/>`;
      return `<defs><pattern id="tela" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#8d949e"/><path d="M0 0L4 4M4 0L0 4" stroke="#5a606a" stroke-width=".9"/></pattern></defs>${ps.map(p => perna(p.x, 66, 80)).join('')}<rect x="-36" y="4" width="152" height="68" rx="3" fill="#1769a8"/><path d="M-36 66h152v3a3 3 0 01-3 3H-33a3 3 0 01-3-3z" fill="#0f4c7d"/>${[[-30, 10], [110, 10], [-30, 60], [110, 60]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="var(--desk)"/>`).join('')}${olho(-5)}${olho(85)}<rect x="24" y="8" width="32" height="11" rx="5.500" fill="#d3d8de"/><rect x="27" y="10" width="26" height="4" rx="2" fill="#f1f3f6"/>${rot(40, 30, 'HC-SR04', 'style="font-size:7px"')}${rot(40, 45, L ? `${fmt(+c.p.x)} cm` : '', 'style="font-size:10px;font-weight:600"')}${ps.map(p => `<rect x="${p.x - 5}" y="64" width="10" height="7" rx="1" fill="#1a1c20"/>` + rot(p.x, 61.5, p.n[0] + p.n.slice(1).toLowerCase(), 'style="font-size:6px"')).join('')}`;
    }
      const nm = d.name.length > 15 ? d.name.slice(0, 14) + '…' : d.name; return `${ps.map(p => perna(p.x, 66, 80)).join('')}<rect width="80" height="70" rx="5" fill="${d.color}"/><path d="M0 60h80v5a5 5 0 01-5 5H5a5 5 0 01-5-5z" fill="#0004"/><circle cx="40" cy="26" r="19" fill="#fff"/><g transform="translate(25.6 11.6) scale(1.2)" fill="none" stroke="${d.color}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${ICONES[d.icon]}</g>${rot(40, 56, L ? `${fmt(+c.p.x)} ${d.unit}` : nm, `style="font-size:${L ? 10 : 9}px;font-weight:600"`)}${d.out === 'resist' ? '' : ps.map(p => rot(p.x, 67.5, p.n, 'style="font-size:6.5px"')).join('')}`; },
    st(s, c, n) {
      const d = defs(c.p.def), y = c.sig ?? 0;
      if (d.out === 'resist') return s.R(n[0], n[1], y);
      const du = d.out === 'dupla', g = du ? n[1] : n.at(-1); s.R(n[0], g, 5000); const vc = c.vcc || 0;
      if (du) { if (vc > 2.4) { s.V(n[3], g, Math.min(y, vc), 100); s.V(n[2], g, digi(d, c.ef ?? c.p.x) ? Math.min(vc, 3.3) : 0, 100); } return; }
      if (vc > 2.4) s.V(d.out === 'pulse' ? n[2] : n[1], g, d.out === 'analog' ? Math.min(y, vc) : d.out === 'digital' ? (y ? Math.min(vc, 3.3) : 0) : 0, 100);
      if (d.out === 'pulse') s.R(n[1], g, 1e5);
    },
    upd(c, v, n) { if (n.length < 3) return; const k = v[n[0]] - v[defs(c.p.def).out === 'dupla' ? n[1] : n.at(-1)]; if (Math.abs(k - (c.vcc || 0)) > .02) { c.vcc = k; return true; } }
  }
};
const novo = (t, p = {}) => ({ t, x: 0, y: 0, r: 0, p: { ...T[t].p, ...p } });
const pinos = c => T[c.t].pins(c);
function gira(c, x, y) { // posição local -> bancada
  const d = T[c.t], cx = Math.round(d.w / 20) * 10, cy = Math.round((d.h - 1) / 20) * 10; let a = x - cx, b = y - cy;
  for (let i = 0; i < c.r; i++) [a, b] = [-b, a]; return [c.x + cx + a, c.y + cy + b];
}
function desgira(c, X, Y) { const d = T[c.t], cx = Math.round(d.w / 20) * 10, cy = Math.round((d.h - 1) / 20) * 10; let a = X - c.x - cx, b = Y - c.y - cy; for (let i = 0; i < c.r; i++) [a, b] = [b, -a]; return [a + cx, b + cy]; }

class Sim {
  constructor(P, code, so) {
    this.P = P; this.now = 0; this.target = 0; this.ct = 0; this.sujo = true; this.avisos = new Map(); this.saiu = ''; this.lin = 0; this.rx = ''; this.acc = 0; this.ops = 0;
    this.pin = Array.from({ length: 21 }, () => ({ m: 0, v: 0, f: 0, end: 0 })); this.servos = []; this.lcds = []; this.piscou = {};
    this.liga(); if (so) return;
    for (const c of P.comps) { c.burnt = false; c.calor = 0; c.pq = null; c.d = {}; c.vcc = 0; c.vc = 0; c.rl = false; c.hb = null; c.v5 = false; c.vis = null; c.tc = null; c.cart = null; c.lcd = null; c.vb = 0; c.i = []; c.iac = []; c.on = false; delete c.ang; if (c.t === 'sen') { c.ef = +c.p.x; } }
    this.sensores(0);
    this.Serial = { begin: () => { this.serOn = true; }, print: s => this.sai(s), println: s => this.sai(s + '\n'), available: () => (this.tick(2), this.rx.length), read: () => { if (!this.rx) return -1; const c = this.rx.charCodeAt(0); this.rx = this.rx.slice(1); return c; }, parseInt: () => { const m = this.rx.match(/-?\d+/); this.rx = m ? this.rx.slice(m.index + m[0].length) : ''; return m ? +m[0] | 0 : 0; }, readString: () => { const s = this.rx; this.rx = ''; return s; }, readStringUntil: k => { const h = String.fromCharCode(k), i = this.rx.indexOf(h), s = i < 0 ? this.rx : this.rx.slice(0, i); this.rx = i < 0 ? '' : this.rx.slice(i + 1); return s; }, flush() { }, setTimeout() { } };
    this.str = { length: s => s.length, toInt: s => parseInt(s) || 0, toFloat: s => parseFloat(s) || 0, charAt: (s, i) => s.charCodeAt(i) || 0, indexOf: (s, k) => s.indexOf(k), substring: (s, a, b) => s.substring(a, b), equals: (a, b) => +(a === b) };
    if (this.mb) this.iniciaMB(code); else if (this.uno) this.gen = compila(code)(this, H);
  }
  // ---------- topologia ----------
  liga() {
    const par = new Map(), f = k => { let r = k; while (par.has(r) && par.get(r) !== r) r = par.get(r); par.set(k, r); return r; }, u = (a, b) => par.set(f(a), f(b));
    const key = (c, p) => c.id + '|' + (p.g || p.n), pos = new Map(), by = new Map(this.P.comps.map(c => [c.id, c]));
    for (const c of this.P.comps) for (const p of pinos(c)) { const k = key(c, p); f(k); const q = gira(c, p.x, p.y).map(Math.round).join(); if (pos.has(q)) u(k, pos.get(q)); else pos.set(q, k); }
    this.uno = this.P.comps.find(c => T[c.t].solo); this.mb = !!this.uno && !!T[this.uno.t].mb; this.vl = this.mb ? 3.3 : 5;
    if (this.uno) for (const r of ['GND.', '5V.', '3V.', 'VM.']) { const g = pinos(this.uno).filter(p => p.n.startsWith(r)); g.forEach(p => u(this.uno.id + '|' + p.n, this.uno.id + '|' + g[0].n)); }
    for (const [a, b] of (this.uno && T[this.uno.t].une) || []) u(this.uno.id + '|' + a, this.uno.id + '|' + b);
    const term = ([id, n]) => { const c = by.get(id), p = c && pinos(c).find(p => p.n === n); return p && key(c, p); };
    for (const w of this.P.wires) { const a = term(w.a), b = term(w.b); if (a && b) u(a, b); }
    const bat = this.P.comps.find(c => c.t === 'bat' || c.t === 'fonte'), g = this.uno ? f(this.uno.id + '|GND.1') : bat ? f(bat.id + '|−') : null, idx = new Map(); if (g) idx.set(g, 0);
    const N = k => { const r = f(k); if (!idx.has(r)) idx.set(r, idx.size); return idx.get(r); };
    if (!g) idx.set('∅', 0);
    this.uso = [];
    for (const c of this.P.comps) { if (c.t === 'proto') continue; c.n = pinos(c).map(p => { return N(key(c, p)); }); for (const n of new Set(c.n)) this.uso[n] = (this.uso[n] || 0) + 1; }
    this.N = idx.size; this.rede = (c, p) => { const i = idx.get(f(key(c, p))); return i; };
    if (this.uno) { const m = Object.fromEntries(pinos(this.uno).map((p, i) => [p.n, this.uno.n[i]])); this.pn = Array.from({ length: 21 }, (_, i) => this.mb ? m['P' + i] : m[i < 14 ? i : 'A' + (i - 14)]); this.n5 = m['5V'] ?? m['5V.1']; this.n3 = m['3V3'] ?? m['3V'] ?? m['3V.1']; this.nv = m['VM.1']; this.nm = m; }
    this.caps = this.P.comps.filter(c => c.t === 'cap'); this.v = new Float64Array(this.N);
  }
  avisa(k, m) { if (!this.avisos.has(k)) this.avisos.set(k, m); }
  // ---------- solução elétrica ----------
  resolve(alto) {
    const N = this.N, w = N; let v;
    for (let it = 0; it < 40; it++) {
      const A = new Float64Array(N * (N + 1)), at = (i, j, x) => { A[i * (w + 1) + j] += x; };
      const s = {
        dt: this.dt || .001, ds: [],
        G(a, b, g) { if (a === b) return; at(a, a, g); at(b, b, g); at(a, b, -g); at(b, a, -g); }, R(a, b, r) { this.G(a, b, 1 / Math.max(r, 1e-3)); },
        I(a, b, i) { at(a, w, -i); at(b, w, i); }, V(a, b, u, r) { this.R(a, b, r); this.I(b, a, u / r); },
        D(c, k, a, b, vf, r) { this.ds.push([c, k, a, b, vf]); if (c.d[k]) this.V(a, b, vf, r); else this.R(a, b, 1e8); }
      };
      for (const c of this.P.comps) T[c.t].st?.(s, c, c.n);
      if (this.uno && !this.uno.burnt) {
        if (this.n5 !== undefined) s.V(this.n5, 0, 5, .2); if (this.n3 !== undefined) s.V(this.n3, 0, 3.3, .5); if (this.nv !== undefined) s.V(this.nv, 0, 3.7, .1);
        this.pin.forEach((p, i) => { const n = this.pn[i]; if (n === undefined) return; if (this.mortos?.has(i)) { s.R(n, 0, 1e5); return; } if (p.m === 1) s.V(n, 0, alto(p) ? this.vl : 0, this.mb ? 100 : 25); else if (p.m === 2) s.V(n, 0, this.vl, this.mb ? 13e3 : 3e4); else if (p.m === 3) s.R(n, 0, 13e3); });
        if (this.uno.t === 'rbit') ['M1A', 'M1B', 'M2A', 'M2B'].forEach((m, i) => { const v = this.mv?.[i] || 0; s.V(this.nm[m + '+'], 0, v > 0 ? 3.7 * v : 0, 1); s.V(this.nm[m + '−'], 0, v < 0 ? -3.7 * v : 0, 1); });
      }
      for (let i = 0; i < N; i++) at(i, i, 1e-9);
      // eliminação de Gauss, nó 0 = terra
      v = new Float64Array(N); const W = w + 1;
      for (let k = 1; k < N; k++) {
        let p = k; for (let i = k + 1; i < N; i++) if (Math.abs(A[i * W + k]) > Math.abs(A[p * W + k])) p = i;
        if (p !== k) for (let j = k; j < W; j++) { const t = A[k * W + j]; A[k * W + j] = A[p * W + j]; A[p * W + j] = t; }
        const d = A[k * W + k]; if (!d) continue;
        for (let i = k + 1; i < N; i++) { const q = A[i * W + k] / d; if (q) for (let j = k; j < W; j++) A[i * W + j] -= q * A[k * W + j]; }
      }
      for (let i = N - 1; i > 0; i--) { let x = A[i * W + w]; for (let j = i + 1; j < N; j++) x -= A[i * W + j] * v[j]; v[i] = x / A[i * W + i]; }
      let mudou = false;
      for (const [c, k, a, b, vf] of s.ds) { const on = v[a] - v[b] > vf; if (on !== !!c.d[k]) { c.d[k] = on; mudou = true; if (it > 12) break; } }
      for (const c of this.P.comps) if (T[c.t].upd?.(c, v, c.n)) mudou = true;
      if (!mudou) break;
    }
    return v;
  }
  calcula() {
    this.sujo = false;
    const du = this.uno ? [...new Set(this.pin.filter(p => p.m === 1 && p.v > 0 && p.v < 1).map(p => p.v))].sort((a, b) => a - b) : [];
    const V = new Float64Array(this.N); let ini = 0; for (const c of this.P.comps) c.i = [];
    for (const fim of [...du, 1]) { // cada fase do PWM é resolvida à parte e entra na média pelo tempo que dura
      const peso = fim - ini, v = this.resolve(p => p.v > ini); ini = fim;
      for (let i = 0; i < V.length; i++) V[i] += v[i] * peso;
      for (const c of this.P.comps) { const m = T[c.t].cur?.(c, v, c.n); if (!m) continue; m.forEach((x, k) => c.i[k] = (c.i[k] || 0) + x * peso); const a = T[c.t].chk?.(c, m); if (a) { this.avisa(c.id, a); if (c.burnt) this.sujo = true; } if (c.t === 'bat' && m[0] > 1) this.avisa('b' + c.id, 'Curto-circuito na bateria: a corrente passou de 1 A.'); }
      if (this.uno && !this.uno.burnt) {
        if ((this.n5 !== undefined && (5 - v[this.n5]) / .2 > .8) || (this.n3 !== undefined && (3.3 - v[this.n3]) / .5 > .8) || (this.nv !== undefined && (3.7 - v[this.nv]) / .1 > 3)) this.avisa('curto', 'Curto-circuito na alimentação da placa. Confira os fios entre a alimentação e o GND.');
        this.pin.forEach((p, i) => {
          const n = this.pn[i]; if (n === undefined || this.mortos?.has(i)) return;
          if (p.m === 1 && Math.abs((p.v > ini - peso ? this.vl : 0) - v[n]) / (this.mb ? 100 : 25) > (this.mb ? .016 : .045)) this.avisa('p' + i, `O pino ${this.np(i)} está fornecendo corrente demais e poderia queimar. Use um resistor, ou um relé para cargas maiores.`);
          if (this.mb && p.m !== 1 && v[n] > 3.7) this.avisa('u' + i, `O pino ${this.np(i)} recebeu ${fmt(v[n])} V, mas a micro:bit aceita no máximo 3,3 V. Use um divisor de tensão.`);
        });
      }
    }
    this.v = V;
  }
  avanca(us) { // integra o circuito no tempo
    let r = us;
    while (r > 0) {
      const h = this.caps.length ? Math.min(r, 2000) : r;
      if (this.caps.length) { this.dt = h / 1e6; this.sujo = true; }
      let g = 0; while (this.sujo && g++ < 8) this.calcula();
      for (const c of this.caps) c.vc = this.v[c.n[0]] - this.v[c.n[1]];
      for (const c of this.P.comps) for (let k = 0; k < c.i.length; k++) c.iac[k] = (c.iac[k] || 0) + c.i[k] * h;
      this.acc += h; r -= h;
    }
  }
  sinc() { if (this.now > this.ct) { this.avanca(this.now - this.ct); this.ct = this.now; } let g = 0; while (this.sujo && g++ < 8) this.calcula(); }
  sensores(dt) {
    for (const c of this.P.comps) if (c.t === 'sen') {
      const d = defs(c.p.def), x = +c.p.x; c.ef = d.tau > 0 && dt ? c.ef + (x - c.ef) * (1 - Math.exp(-dt / d.tau)) : x;
      let y = saida(d, c.ef); if (d.noise && d.out !== 'digital') { const a = Math.abs(saida(d, d.max) - saida(d, d.min)); y += (Math.random() * 2 - 1) * d.noise / 100 * (d.out === 'resist' ? y : a); y = Math.max(d.out === 'resist' ? .1 : 0, y); }
      if (y !== c.sig) { c.sig = y; this.sujo = true; }
    }
  }
  // ---------- funções da placa ----------
  np(i) { return this.mb ? 'P' + i : i < 14 ? i : 'A' + (i - 14); }
  tick(us) { this.now += us; if (this.now >= this.target) return true; return (++this.ops & 255) === 0 && performance.now() > this.prazo; }
  *delay(ms) { yield* this.delayUs(ms * 1000); }
  *delayUs(us) { const fim = this.now + Math.max(0, us); for (;;) { this.now = Math.max(this.now, Math.min(fim, this.target)); if (this.now >= fim) break; yield; } }
  P_(p, an) { p = p | 0; if (this.mb) { if (this.pn[p] === undefined) throw new ErroC(p === 16 ? 'O P16 da Robotbit já é usado pelos LEDs RGB.' : `O pino P${p} não está acessível nesta placa. Na micro:bit sozinha há P0, P1 e P2; com a Robotbit há também P8 e P12 a P15.`, 0); return p; } if (an && p < 6 && p >= 0) p += 14; if (p < 0 || p > 19) throw new ErroC(`O pino ${p} não existe nesta placa.`, 0); return p; }
  poe(i, v, f = 0) { const p = this.pin[i]; if (p.v === v && p.f === f) return; this.sinc(); p.v = v; p.f = f; if (p.m === 1) this.sujo = true; }
  pinMode(p, m) { p = this.P_(p); if (this.pin[p].m !== m) { this.sinc(); this.pin[p].m = m; this.sujo = true; } }
  dw(p, v) {
    p = this.P_(p); this.now += 4; const q = this.pin[p];
    if (q.m !== 1) { if (v && q.m === 0) this.avisa('m' + p, `Use pinMode(${p < 14 ? p : 'A' + (p - 14)}, OUTPUT) no setup() antes de digitalWrite.`); return; }
    if (q.v && !v) q.queda = this.now; this.poe(p, v ? 1 : 0);
  }
  aw(p, v) { p = this.P_(p); this.now += 6; v = lim(v, 0, 255); if ((p === 9 || p === 10) && this.servos.some(s => s.pin >= 0)) { this.avisa('sv' + p, `No Uno, a biblioteca Servo desliga o PWM dos pinos 9 e 10. Use 3, 5, 6 ou 11 no lugar do ${p}.`); v = v >= 128 ? 255 : 0; } if (![3, 5, 6, 9, 10, 11].includes(p)) { this.avisa('w' + p, `O pino ${p < 14 ? p : 'A' + (p - 14)} não tem PWM: analogWrite só funciona em 3, 5, 6, 9, 10 e 11.`); v = v >= 128 ? 255 : 0; } this.pinMode(p, 1); this.poe(p, v / 255); }
  solto(p) { return this.uso[this.pn[p]] < 2 && this.pin[p].m === 0; }
  dr(p) { p = this.P_(p); this.now += 4; this.sinc(); if (this.solto(p)) { this.avisa('s' + p, `O pino ${this.np(p)} está solto: a leitura é aleatória.`); return +(Math.random() > .5); } return +(this.v[this.pn[p]] > this.vl / 2); }
  ar(p) { p = this.P_(p, true); if (this.mb ? p > 2 : p < 14) throw new ErroC(this.mb ? 'Só P0, P1 e P2 leem valores analógicos aqui.' : `analogRead só funciona de A0 a A5, não no pino ${p}.`, 0); this.now += 100; this.sinc(); if (this.solto(p)) { this.avisa('s' + p, `O pino ${this.np(p)} está solto: a leitura é aleatória.`); return 250 + Math.floor(Math.random() * 300); } return lim(Math.round(this.v[this.pn[p]] / this.vl * 1023), 0, 1023); }
  tone(p, f, d) { p = this.P_(p); this.pinMode(p, 1); this.poe(p, .5, f); this.pin[p].end = d ? this.now + d * 1000 : 0; }
  noTone(p) { p = this.P_(p); this.pin[p].end = 0; this.poe(p, 0); }
  *pulseIn(p, lv, to = 1e6) {
    p = this.P_(p); this.sinc(); const n = this.pn[p];
    const c = this.P.comps.find(c => c.t === 'sen' && defs(c.p.def).out === 'pulse' && c.n[2] === n && c.vcc > 2.4), trg = c && this.pin.find((q, i) => this.pn[i] === c.n[1] && q.queda && this.now - q.queda < 60000);
    if (!c || !trg || !lv) { this.avisa('pi', c ? 'O sensor não recebeu o pulso em TRIG antes do pulseIn.' : 'pulseIn não achou um sensor alimentado e ligado a esse pino ECHO.'); yield* this.delayUs(Math.min(to, 1e6)); return 0; }
    trg.queda = 0; const us = Math.round(c.sig); if (us > to) { yield* this.delayUs(to); return 0; } yield* this.delayUs(us + 450); return us;
  }
  millis() { this.now += 1; return U32(Math.floor(this.now / 1000)); } micros() { this.now += 4; return U32(Math.floor(this.now)); }
  random(a, b) { if (b === undefined) [a, b] = [0, a]; return b > a ? a + Math.floor(Math.random() * (b - a)) : a; }
  map(x, a, b, c, d) { [x, a, b, c, d] = [x, a, b, c, d].map(Math.trunc); return b === a ? c : Math.trunc((x - a) * (d - c) / (b - a)) + c; }
  constrain(v, a, b) { return lim(v, a, b); } sq(x) { return x * x; } isnan(x) { return +isNaN(x); } nop() { }
  fill(a, z) { a.forEach((x, i) => { if (i < z.length) z[i] = Array.isArray(x) && Array.isArray(z[i]) ? this.fill(x, z[i]) : x; }); return z; }
  sai(s) { this.now += 20 + s.length * 40; if (!this.serOn) { this.avisa('ser', 'Coloque Serial.begin(9600); no setup() para usar o monitor serial.'); return; } this.saiu += s; if (this.saiu.length > 20000) this.saiu = this.saiu.slice(-20000); }
  newServo() { const o = { pin: -1, a: 90, attach: p => { o.pin = this.P_(p); }, write: a => { o.a = lim(a, 0, 180); }, read: () => o.a, detach: () => { o.pin = -1; } }; this.servos.push(o); return o; }
  newLCD(ad, c = 16) {
    const lim2 = () => [Array(16).fill(' '), Array(16).fill(' ')]; const o = { ad: ad | 0, tx: lim2(), bl: false, x: 0, y: 0, init() { o.ok = true; }, begin() { o.ok = true; }, backlight() { o.bl = true; }, noBacklight() { o.bl = false; }, clear() { o.tx = lim2(); o.x = o.y = 0; }, home() { o.x = o.y = 0; }, setCursor(x, y) { o.x = x; o.y = y; }, print: s => { this.now += 40 * s.length; for (const k of s) { if (o.y in o.tx && o.x >= 0 && o.x < 16) o.tx[o.y][o.x] = k < ' ' ? ' ' : k; o.x++; } } }; this.lcds.push(o); return o;
  }
  // ---------- um quadro ----------
  quadro(dt) {
    this.prazo = performance.now() + 14; this.target += dt * 1e6; if (this.mb) this.inclina(); this.sensores(dt); this.acc = 0; for (const c of this.P.comps) c.iac = [];
    if (this.gen) { while (this.now < this.target && performance.now() < this.prazo) this.gen.next(); this.lento = this.now < this.target; this.target = Math.max(this.now, this.lento ? 0 : this.target); if (this.lento) this.target = this.now; } else this.now = this.target;
    this.pin.forEach((p, i) => { if (p.end && this.now >= p.end) this.noTone(i); });
    this.sinc(); const m = x => this.acc ? x / this.acc : 0;
    this.queimaPlaca?.(dt);
    for (const c of this.P.comps) {
      c.L = { i: T[c.t].cur ? c.i.map((x, k) => this.acc ? m(c.iac[k] || 0) : x) : [] };
      this.queima?.(c, dt);
      if (c.t === 'uno') { const p = this.pin[13]; c.L.led13 = p.m === 1 ? p.v : 0; c.L.tx = this.saiu.length !== this.eraS; this.eraS = this.saiu.length; }
      if (T[c.t].mb) Object.assign(c.L, { mx: this.mx.slice(), bt: this.bt, br: this.brilho, px: this.px });
      if (c.t === 'lcdp') this.verLCD4(c); if (c.t === 'rtc') c.L.hora = this.agora().toLocaleTimeString('pt-BR');
      if (c.t === 'mult') c.L.txt = T.mult.txt(c, c.L.i[0]);
      if (c.t === 'motor' || c.t === 'roda' || c.t === 'bomba') c.ang = ((c.ang || 0) + lim(c.L.i[0] / (c.t === 'roda' ? .12 : c.t === 'bomba' ? .24 : .08), -2, 2) * 720 * dt) % 360;
      if (c.t === 'vib' && c.L.i[0] > .008) c.ang = c.ang === 1 ? -1 : 1;
      if (c.t === 'servo') { const s = this.v[c.n[1]] - this.v[c.n[0]] > 3.5 && this.servos.find(s => s.pin >= 0 && this.pn[s.pin] === c.n[2]) || this.svr(c); c.ang ??= 90; if (s) c.ang += lim(s.a - c.ang, -400 * dt, 400 * dt); }
      if (c.t === 'lcd') { const vl = this.v[c.n[1]] - this.v[c.n[0]], ok = this.uno && vl > 2.9, i2c = ok && c.n[2] === this.pn[this.mb ? 20 : 18] && c.n[3] === this.pn[19]; c.lcd = i2c ? this.lcds.find(l => l.ok && (!l.ad || l.ad === +c.p.ad)) : null; if (i2c && !c.lcd) { const l = this.lcds.find(l => l.ok); if (l) this.avisa('la', `O programa procura o LCD no endereço ${l.ad}, mas este LCD está no ${c.p.ad}. Use o mesmo número nos dois.`); } c.fraco = vl < 4; if (c.lcd && c.fraco) this.avisa('lf', 'O LCD está com 3 V e fica fraco. Muitos modelos pedem 5 V: na Robotbit, use o bloco de 5 V no VCC.'); if (this.lcds.length && !i2c && this.now > 5e5) this.avisa('lcd', 'O LCD não respondeu. Ligue VCC, GND, SDA em ' + (this.mb ? 'P20 e SCL em P19, no conector I2C da Robotbit.' : 'A4 e SCL em A5.')); }
      if (c.t === 'led' || c.t === 'rgb') { const on = c.L.i.some(i => i > .001); if (on !== c.era) { c.era = on; this.piscou[c.id] = (this.piscou[c.id] || 0) + 1; } }
    }
  }
  svr(c) { if (!this.sv || this.uno.t !== 'rbit' || !(this.v[c.n[1]] - this.v[c.n[0]] > 3.5)) return; for (const k in this.sv) if (this.nm['S' + k] === c.n[2]) return { a: this.sv[k] }; }
  som() { if (this.uno?.burnt) return 0; if (this.mb && this.mus) return this.mus; for (const c of this.P.comps) if (c.t === 'buz' && Math.abs(c.L?.i[0]) > .003) { const p = this.uno && this.pin.find((p, i) => p.f && this.pn[i] === c.n[0]); if (p) return p.f; if (c.p.tp === 'ativo') return 2300; if (this.uno && this.pin.some((p, i) => p.m === 1 && p.v > 0 && p.v < 1 && this.pn[i] === c.n[0])) return 490; } return 0; }
}
