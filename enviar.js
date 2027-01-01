// Botão "Enviar para a placa": o MakeCode (escondido na página) compila e a biblioteca oficial da Fundação micro:bit grava pela USB.
'use strict';
const MKC = 'https://makecode.microbit.org', BIBMB = 'https://cdn.jsdelivr.net/npm/@microbit/microbit-connection@1.0.3/build/esm/';
const EXTS = [ // extensão de cada espaço de nomes que os blocos usam
  [/\brobotbit\./, 'robotbit', 'github:KittenBot/pxt-robotbit'], [/\bneopixel\./, 'neopixel', 'github:microsoft/pxt-neopixel'], [/\bsonar\./, 'sonar', 'github:microsoft/pxt-sonar'],
  [/\bkeypad4x4\./, 'keypad', 'github:MarceloSestrem/keypad'], [/\bMFRC522_SED\./, 'rc522', 'github:MarceloSestrem/rc522-teste'], [/\bnfc\./, 'nfc', 'github:fablabSP/pxt-pn532-nfc'],
  [/\bI2C_LCD1602\./, 'i2cLCD1602', 'github:makecode-extensions/i2cLCD1602'], [/\bBMP280\./, 'BMP280', 'github:makecode-extensions/BMP280'], [/\bDS3231\./, 'DS3231', 'github:AlexandreFrolov/DS3231'],
  [/\bHX711\./, 'HX711', 'github:daferdur/pxt-myHX711'], [/\bdstemp\./, 'dstemp', 'github:bsiever/microbit-dstemp'], [/\bdht11_dht22\./, 'dht11_dht22', 'github:alankrantas/pxt-DHT11_DHT22'],
  [/\bmakerbit\./, 'makerbit-ir-receiver', 'github:1010Technologies/pxt-makerbit-ir-receiver'], [/\bradio\./, 'radio', '*'], [/soundLevel|onSound/, 'microphone', '*']];
// sem = versão da placa que não precisa ser compilada: mbdal é a V1 e mbcodal é a V2
const projetoMB = (codigo, nome, sem = 'mbdal') => {
  const dependencies = { core: '*' }; for (const [re, k, v] of EXTS) if (re.test(codigo)) dependencies[k] = v;
  return { text: { 'main.ts': codigo, 'main.blocks': '', 'README.md': ' ', 'pxt.json': JSON.stringify({ name: nome, description: '', dependencies, files: ['main.blocks', 'main.ts', 'README.md'], preferredEditor: 'tsprj', disablesVariants: [sem] }) } };
};
// compila um projeto do MakeCode e devolve o arquivo .hex
const Fabrica = {
  log: () => { },
  hex(projeto, ms = 120000) {
    return new Promise((ok, ko) => {
      const f = document.createElement('iframe'); f.src = MKC + '/?controller=2&lang=pt-BR&nocookiebanner=1#editor'; f.title = 'MakeCode'; f.tabIndex = -1; f.inert = true; f.setAttribute('aria-hidden', 'true');
      f.style.cssText = 'position:fixed;left:0;top:0;width:1000px;height:700px;border:0;opacity:0;pointer-events:none;z-index:-1'; // precisa ficar na tela, senão o navegador o deixa parado
      let id = 0, pediu = false, erros = []; const manda = m => f.contentWindow?.postMessage(m, MKC), pede = (action, mais) => manda({ type: 'pxteditor', action, id: 'b' + ++id, response: true, ...mais });
      const fim = (e, hex) => { clearTimeout(rel); clearInterval(rep); removeEventListener('message', ouve); f.remove(); e ? ko(e) : ok(hex); };
      const compila = () => { if (!pediu) { pediu = true; Fabrica.log('compila'); pede('compile'); } };
      const ouve = ev => {
        if (ev.source !== f.contentWindow || ev.origin !== MKC) return; const d = ev.data; if (!d || typeof d !== 'object') return; Fabrica.log(d);
        if (typeof d.download === 'string') return fim(null, d.download);
        if (d.type === 'pxthost') {
          if (d.action === 'workspacesync') { manda({ ...d, success: true, projects: [projeto], editor: {}, controllerId: 'simulador-de-projetos' }); return; }
          if (d.action === 'workspacediagnostics') { erros = (d.diagnostics || []).filter(x => x.category === 1 || x.category === 'error'); }
          if (d.response) manda({ type: 'pxthost', id: d.id, success: true });
          if (d.action === 'workspaceloaded') setTimeout(compila, 1500);
        }
        if (d.type === 'pxteditor' && d.success === false) fim(Error('compila'));
      };
      const rel = setTimeout(() => fim(Object.assign(Error(erros.length ? 'codigo' : 'demora'), { erros })), ms), rep = setInterval(() => { }, 1e6);
      addEventListener('message', ouve); document.body.append(f);
    });
  }
};
