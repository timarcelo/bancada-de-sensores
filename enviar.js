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
  const dependencies = { core: '*' }; for (const [re, k, v] of EXTS) if (re.test(codigo)) dependencies[k] = v; if (dependencies.robotbit) delete dependencies.neopixel; // a da Robotbit já traz a dela
  return { text: { 'main.ts': codigo, 'main.blocks': '', 'README.md': ' ', 'pxt.json': JSON.stringify({ name: nome, description: '', dependencies, files: ['main.blocks', 'main.ts', 'README.md'], preferredEditor: 'tsprj', disablesVariants: [sem] }) } };
};
// compila um projeto do MakeCode e devolve o arquivo .hex
const Fabrica = {
  log: () => { },
  // com erro no texto, o MakeCode entrega um programa vazio sem avisar: comparo com um que tem erro de propósito
  async confere(projeto) { const h = await this.hex(projeto), r = await this.hex({ text: { ...projeto.text, 'main.ts': projeto.text['main.ts'] + '\nbasic.naoExiste()\n' } }); const a = h.split('\n'), b = r.split('\n'); this.muda = a.length === b.length ? a.reduce((s, l, i) => s + (l !== b[i]), 0) : 1e4; if (this.muda < 60) throw Error('codigo'); return h; }, // vazio x vazio muda só a assinatura, umas 16 linhas
  hex(projeto, ms = 120000) {
    return new Promise((ok, ko) => {
      const f = document.createElement('iframe'); f.src = MKC + '/?controller=2&lang=pt-BR&nocookiebanner=1#editor'; f.title = 'MakeCode'; f.tabIndex = -1; f.inert = true; f.setAttribute('aria-hidden', 'true');
      f.style.cssText = 'position:fixed;left:0;top:0;width:1000px;height:700px;border:0;opacity:0;pointer-events:none;z-index:-1'; // precisa ficar na tela, senão o navegador o deixa parado
      let id = 0, pediu = false; const manda = m => f.contentWindow?.postMessage(m, MKC), pede = (action, mais) => manda({ type: 'pxteditor', action, id: 'b' + ++id, response: true, ...mais });
      const fim = (e, hex) => { clearTimeout(rel); removeEventListener('message', ouve); f.remove(); e ? ko(e) : ok(hex); };
      const compila = () => { if (!pediu) { pediu = true; Fabrica.log('compila'); pede('compile'); } };
      const ouve = ev => {
        if (ev.source !== f.contentWindow || ev.origin !== MKC) return; const d = ev.data; if (!d || typeof d !== 'object') return; Fabrica.log(d);
        if (typeof d.download === 'string') return fim(null, d.download);
        if (d.type === 'pxthost') {
          if (d.action === 'workspacesync') { manda({ ...d, success: true, projects: [projeto], editor: {}, controllerId: 'simulador-de-projetos' }); return; }
          if (d.response) manda({ type: 'pxthost', id: d.id, success: true });
          if (d.action === 'workspaceloaded') setTimeout(compila, 1500);
        }
        if (d.type === 'pxteditor' && d.success === false) fim(Error('compila'));
      };
      const rel = setTimeout(() => fim(Error('demora')), ms);
      addEventListener('message', ouve); document.body.append(f);
    });
  }
};
const Envio = {
  usb: null, hex: '', ocupado: false,
  diz(m, erro, p) { const o = $('ees'); o.textContent = m; o.style.color = erro ? 'var(--red)' : ''; $('epb').hidden = p === undefined; if (p === null) $('epb').removeAttribute('value'); else if (p !== undefined) $('epb').value = p; if (this.eco) { this.eco.textContent = m + (p > 0 && p < 1 ? ` ${Math.round(p * 100)} %` : ''); this.eco.style.color = o.style.color; } },
  async conexao(sem) { // programa que deixa o Palco comandar a placa
    const pega = async n => { const r = await fetch('palco-microbit/' + n); if (!r.ok) throw Error('rede'); return r.text(); }, [cod, cfg] = await Promise.all([pega('conexao.ts'), pega('pxt.json')]), q = { ...JSON.parse(cfg), disablesVariants: [sem] };
    return { text: { 'conexao.ts': cod, 'main.ts': '\n', 'main.blocks': '', 'README.md': ' ', 'pxt.json': JSON.stringify(q) } };
  },
  monta(sem) { if (Blocos.tm) Blocos.salva(); const q = projetoMB(P.code.mb || '', 'simulador', sem); return Fabrica.confere(q); },
  bib() { return this.carga ??= Promise.all([import(BIBMB + 'usb/index.js/+esm'), import(BIBMB + 'universal-hex/index.js/+esm')]).catch(e => { this.carga = null; throw Error('rede'); }); },
  trava(v) { this.ocupado = v; for (const i of ['evai', 'ehex', 'cogr', 'elim']) $(i).disabled = v || i !== 'ehex' && !navigator.usb; },
  async grava(faz, pronto) {
    if (this.ocupado || GravaUno.ocupado) return; this.trava(true);
    try {
      if (sim) para(); this.diz('Preparando…', 0, null); const [u, h] = await this.bib();
      if (!this.usb) { this.usb = u.createUSBConnection({ pauseOnHidden: false, deviceSelectionMode: u.DeviceSelectionMode.UseAnyAllowed }); await this.usb.initialize(); }
      if (Elo.porta || Elo.disp) await Elo.fecha();
      this.diz('Escolha a micro:bit na janela do navegador e clique em Conectar.', 0, null); await this.usb.connect();
      this.diz('Montando o programa…', 0, null); const hex = await faz(this.usb.getBoardVersion() === 'V1' ? 'mbcodal' : 'mbdal');
      this.diz('Gravando na placa. Não tire o cabo.', 0, 0); await this.usb.flash(h.createUniversalHexFlashDataSource(hex), { partial: true, progress: (e, p) => this.diz('Gravando na placa. Não tire o cabo.', 0, p ?? null) });
      await this.usb.disconnect().catch(() => { }); this.diz(pronto);
    } catch (e) { await this.usb?.disconnect().catch(() => { }); this.falha(e); } finally { this.trava(false); }
  },
  falha(e) {
    if (e.message === 'codigo') { this.diz('O programa tem um erro e não foi enviado. Clique em Simular para achar a linha, ou confira o texto.', 1); return; }
    console.warn(e); this.diz({ 'no-device-selected': 'Nenhuma placa foi escolhida.', unsupported: 'Este navegador não grava pela USB. Use o Chrome ou o Edge, ou baixe o arquivo .hex.', 'device-in-use': 'Outra aba ou programa está usando a placa. Feche o MakeCode e o PictoBlox e tente de novo.', 'device-disconnected': 'A placa foi desconectada. Ligue o cabo e tente de novo.', timeout: 'A placa demorou para responder. Tire e ligue o cabo e tente de novo.', 'firmware-update-required': 'O firmware desta micro:bit é antigo. Atualize em microbit.org/firmware.' }[e.code] || { rede: 'Não consegui carregar o gravador. Confira a internet e tente de novo.', demora: 'O MakeCode não respondeu. Confira a internet: a escola precisa liberar makecode.microbit.org.', compila: 'O MakeCode não conseguiu montar o programa. Confira o código.' }[e.message] || 'Não consegui gravar. Tire e ligue o cabo USB e tente de novo.', 1);
  },
  async baixa() {
    if (this.ocupado) return; this.trava(true);
    try { this.diz('Montando o programa…', 0, null); const hex = await this.monta('mbdal'), a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([hex], { type: 'application/octet-stream' })), download: 'programa-microbit.hex' }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); this.diz('Arquivo baixado. Arraste o programa-microbit.hex para a unidade MICROBIT do computador.'); } catch (e) { this.falha(e); } finally { this.trava(false); }
  },
  liga() {
    const dentro = (() => { try { return self !== top; } catch { return true; } })();
    $('envia').onclick = () => { $('unov').hidden = !GravaUno.hex;
      const mb = familia() === 'mb'; this.eco = null; $('emb').hidden = !mb; $('eard').hidden = mb; if (!this.ocupado) this.diz(''); this.trava(this.ocupado);
      $('eno').hidden = !!(mb ? navigator.usb : navigator.serial) && !dentro; $('eno').textContent = dentro ? 'Aqui dentro o navegador pode bloquear a gravação. Abra o simulador em timarcelo.github.io/bancada-de-sensores' : 'Este navegador não grava pela USB. Use o Chrome ou o Edge no computador.';
      if (mb && navigator.usb && !dentro) this.bib().catch(() => { }); if (!mb) MontaUno.aquece(); $('denv').showModal();
    };
    $('evai').onclick = () => this.grava(s => this.monta(s), 'Pronto! O programa está na micro:bit e funciona mesmo sem o computador.'); $('ehex').onclick = () => this.baixa();
    $('elim').onclick = () => this.grava(s => Fabrica.hex(projetoMB('basic.clearScreen()\nbasic.showIcon(IconNames.Yes)\nbasic.pause(1000)\nbasic.clearScreen()\n', 'simulador', s)), 'Pronto! A placa está limpa: mostrou um “certo” e apagou a tela.');
    $('cogr').onclick = () => { this.eco = $('coe'); this.grava(async s => Fabrica.hex(await this.conexao(s)), 'Pronto! Quando aparecer o rostinho feliz, clique em “Conectar por USB” ou “por Bluetooth”.').finally(() => { this.eco = null; }); };
    $('ecop').onclick = async () => { if (Blocos.tm) Blocos.salva(); try { await navigator.clipboard.writeText(P.code.ard); this.diz('Código copiado. Cole na IDE do Arduino e clique em Carregar.'); } catch { this.diz('Não consegui copiar. Use o botão de baixar.', 1); } };
    $('eino').onclick = () => { if (Blocos.tm) Blocos.salva(); const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([P.code.ard], { type: 'text/plain' })), download: 'programa.ino' }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); this.diz('Arquivo baixado. Abra na IDE do Arduino e clique em Carregar.'); };
  }
};
