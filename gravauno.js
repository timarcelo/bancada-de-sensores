// Grava um arquivo .hex no Arduino Uno pelo navegador (Web Serial), conversando com o gravador que já vem na placa (STK500 v1).
'use strict';
const HexUno = {
  le(txt) { // confere cada linha e devolve a memória e o tamanho do programa
    const m = new Uint8Array(32768).fill(255); let fim = 0, base = 0, acabou = false;
    for (const l of txt.split(/\r?\n/).map(s => s.trim()).filter(Boolean)) {
      if (acabou) throw Error('hexruim'); if (!/^:([0-9a-f]{2}){5,}$/i.test(l)) throw Error('hexruim'); const b = l.slice(1).match(/../g).map(x => parseInt(x, 16)); if (b.length !== b[0] + 5 || b.reduce((s, x) => s + x, 0) & 255) throw Error('hexruim');
      const d = b.slice(4, -1); if (b[3] === 0) { const a = base + (b[1] << 8 | b[2]); if (a + d.length > 32256) throw Error(a >= 28672 && a < 32768 ? 'hexboot' : 'hexgrande'); m.set(d, a); fim = Math.max(fim, a + d.length); } else if (b[3] === 1) acabou = true; else if (b[3] === 2) base = (d[0] << 8 | d[1]) * 16; else if (b[3] === 4) base = (d[0] << 8 | d[1]) * 65536;
    }
    if (!acabou || !fim || m[0] === 255 && m[1] === 255) throw Error('hexruim'); return { m, fim };
  }
};
// traduz o código do circuito para a linguagem da placa, aqui mesmo no navegador
const MontaUno = {
  n: 0, esp: new Map(), cache: {},
  pede(codigo, ms = 180000) {
    if (!this.w) { this.w = new Worker(new URL('compilauno.js?v=2', document.baseURI), { type: 'module' }); this.w.onmessage = ({ data: d }) => { const f = this.esp.get(d.id); this.esp.delete(d.id); f?.(d); }; this.w.onerror = () => this.cai(); }
    return new Promise(ok => { const id = ++this.n, t = setTimeout(() => this.cai(), ms); this.esp.set(id, d => { clearTimeout(t); ok(d); }); this.w.postMessage({ id, codigo }); });
  },
  cai() { this.w?.terminate(); this.w = null; const q = [...this.esp.values()]; this.esp.clear(); q.forEach(f => f({ erro: 'rede' })); },
  aquece() { try { this.pede(); } catch { } },
  async hex(codigo) {
    if (this.cache.c === codigo) return this.cache.h; const d = await this.pede(codigo); if (d.erro === 'rede') { console.warn(d.log); throw Error('semcomp'); }
    if (d.erro) { console.warn(d.log); const e = Error('codigo'), l = d.log, f = l.match(/fatal error: (\S+): No such file/), q = l.match(/programa\.ino:(\d+)(?::\d+)?: (?:fatal )?error: (.+)/); e.txt = f ? `O site ainda não tem a biblioteca ${f[1]}. Para este projeto, use a IDE do Arduino.` : /region .?(text|data).? overflowed|will not fit/.test(l) ? 'Este programa não cabe no Arduino Uno.' : q ? `O programa tem um erro na linha ${q[1]} e não foi gravado: ${q[2]}` : 'O programa tem um erro e não foi gravado. Clique em Simular para achar a linha.'; throw e; }
    try { HexUno.le(d.hex); } catch { throw Error('hexgrande'); } this.cache = { c: codigo, h: d.hex }; return d.hex;
  },
  atual() { if (Blocos.tm) Blocos.salva(); return this.hex(P.code.ard || ''); }
};
const GravaUno = {
  ocupado: false, espera: ms => new Promise(r => setTimeout(r, ms)),
  async abre(p, baud) {
    await p.open({ baudRate: baud, bufferSize: 1024 }); this.p = p; this.fila = []; this.w = p.writable.getWriter(); this.r = p.readable.getReader(); this.parou = false;
    this.lendo = (async () => { try { while (!this.parou) { const { value, done } = await this.r.read(); if (done) break; for (const x of value) this.fila.push(x); this.acorda?.(); } } catch { this.caiu = !this.parou; this.acorda?.(); } })();
  },
  async fecha() { const p = this.p; if (!p) return; this.p = null; this.parou = true; try { await this.r.cancel(); } catch { } await this.lendo; try { this.r.releaseLock(); } catch { } try { this.w.releaseLock(); } catch { } try { await p.close(); } catch { } },
  async recebe(n, ms) {
    const t0 = performance.now(); while (this.fila.length < n) { if (this.caiu) throw Error('caiu'); const falta = ms - (performance.now() - t0); if (falta <= 0) throw Error('mudo'); await new Promise(ok => { const t = setTimeout(ok, falta); this.acorda = () => { clearTimeout(t); ok(); }; }); this.acorda = null; }
    return this.fila.splice(0, n);
  },
  async pede(cmd, n = 0, ms = 1200) { this.fila.length = 0; await this.w.write(new Uint8Array([...cmd, 0x20])); const q = await this.recebe(n + 2, ms); if (q[0] !== 0x14 || q[n + 1] !== 0x10) throw Error('mudo'); return q.slice(1, -1); },
  async acerta() { // reinicia a placa (DTR) e chama o gravador, que só escuta por um instante
    for (let k = 0; k < 3; k++) {
      await this.p.setSignals({ dataTerminalReady: false, requestToSend: false }); await this.espera(250); await this.p.setSignals({ dataTerminalReady: true, requestToSend: true }); await this.espera(k ? 120 : 60);
      for (let i = 0; i < 6; i++) { try { await this.pede([0x30], 0, 200); await this.espera(30); await this.pede([0x30], 0, 200); return true; } catch (e) { if (e.message === 'caiu') throw e; } }
    }
    return false;
  },
  async grava(porta, { m, fim }, diz) {
    let achou = false; this.caiu = false;
    for (const v of [115200, 57600]) { diz('Chamando a placa…', null); await this.abre(porta, v); if (await this.acerta()) { achou = v; break; } await this.fecha(); await this.espera(200); }
    if (!achou) throw Error('mudo'); if (achou === 57600 && fim > 30720) throw Error('hexgrande');
    const a = await this.pede([0x75], 3); if (a[0] !== 0x1e || a[1] !== 0x95 || ![0x0f, 0x14].includes(a[2])) throw Error('outra'); await this.pede([0x50]);
    const pags = Math.ceil(fim / 128), vai = async k => { const w = k * 64; await this.pede([0x55, w & 255, w >> 8]); };
    for (let k = 0; k < pags; k++) { await vai(k); await this.pede([0x64, 0, 128, 0x46, ...m.subarray(k * 128, k * 128 + 128)], 0, 2500); diz('Gravando no Arduino. Não tire o cabo.', (k + 1) / pags * .6); }
    for (let k = 0; k < pags; k++) { await vai(k); const v = await this.pede([0x74, 0, 128, 0x46], 128, 2500); for (let i = 0; i < 128; i++) if (v[i] !== m[k * 128 + i]) throw Error('difere'); diz('Conferindo a gravação…', .6 + (k + 1) / pags * .4); }
    await this.pede([0x51]).catch(() => { });
  },
  async faz(pegaHex, pronto, eco) {
    if (this.ocupado || Envio.ocupado) return; this.ocupado = true; this.trava(true); Envio.eco = eco; const diz = (t, p) => Envio.diz(t, 0, p);
    try {
      if (!navigator.serial) throw Error('semserial'); if (sim) para();
      const hex = pegaHex(); hex.catch(() => { }); diz('Escolha a porta do Arduino na janela do navegador e clique em Conectar.', null);
      const porta = await navigator.serial.requestPort({ filters: [0x2341, 0x2a03, 0x1a86, 0x0403, 0x10c4, 0x067b].map(usbVendorId => ({ usbVendorId })) }); if (Elo.porta || Elo.disp) await Elo.fecha();
      diz('Montando o programa… Na primeira vez demora um pouco mais.', null); await this.grava(porta, await hex, diz); Envio.diz(pronto);
    } catch (e) { console.warn(e); Envio.diz(this.erro(e), 1); } finally { await this.fecha(); this.ocupado = false; Envio.eco = null; this.trava(false); }
  },
  trava(v) { for (const i of ['unog', 'unoh', 'unov', 'unoe', 'unod']) $(i).disabled = v; },
  erro(e) {
    return e.txt || { semcomp: 'Não consegui carregar o compilador. Confira a internet: recarregue a página e tente de novo. Se não der, use o modo 2.', semserial: 'Este navegador não grava no Arduino. Use o Chrome ou o Edge no computador.', rede: 'Não consegui carregar o programa. Confira a internet e tente de novo.', mudo: 'Abri a porta, mas a placa não respondeu. Solte os fios dos pinos 0 e 1, confira se é um Arduino Uno e tente de novo.', outra: 'Esta placa não é um Arduino Uno.', difere: 'A gravação saiu com erro. Troque o cabo ou a entrada USB e grave de novo.', caiu: 'A placa foi desconectada. Ligue o cabo e grave de novo.', hexruim: 'Este arquivo .hex não é de Arduino ou está incompleto.', hexboot: 'Este arquivo tem “with_bootloader” ou é de outra placa. Escolha o .hex normal, sem esse nome.', hexgrande: 'Este programa não cabe no Arduino Uno.' }[e.message]
      || (e.name === 'NotFoundError' ? 'Nenhuma placa foi escolhida.' : e.name === 'SecurityError' ? 'O navegador bloqueou a gravação aqui. Abra o simulador em timarcelo.github.io/bancada-de-sensores' : e.name === 'NetworkError' || e.name === 'InvalidStateError' ? 'Não consegui abrir a porta. Feche a IDE do Arduino e o PictoBlox, tire e ligue o cabo e tente de novo. Se continuar, confira o driver da placa.' : 'Não consegui gravar. Tire e ligue o cabo USB e tente de novo.');
  },
  liga() {
    $('unog').onclick = () => this.faz(async () => { const r = await fetch('arduino/zippzy_conexao/zippzy_conexao.ino.hex').catch(() => null); if (!r?.ok) throw Error('rede'); return HexUno.le(await r.text()); }, 'Pronto! Agora clique em “Conectar por USB” e escolha a mesma porta.', $('coe'));
    $('unoe').onclick = () => this.faz(async () => HexUno.le(await MontaUno.atual()), 'Pronto! O programa está no Arduino e funciona mesmo sem o computador.');
    $('unod').onclick = async () => {
      if (this.ocupado || Envio.ocupado) return; this.ocupado = true; this.trava(true); Envio.eco = null; Envio.diz('Montando o programa… Na primeira vez demora um pouco mais.', 0, null);
      try { const h = await MontaUno.atual(), a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([h], { type: 'application/octet-stream' })), download: 'programa-arduino.hex' }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); Envio.diz(`Arquivo baixado (${HexUno.le(h).fim} bytes). Ele pode ser gravado em outro computador, em “Escolher arquivo .hex”.`); } catch (e) { Envio.diz(this.erro(e), 1); } finally { this.ocupado = false; this.trava(false); }
    };
    $('unoh').onclick = () => { $('unof').value = ''; $('unof').click(); };
    $('unof').onchange = async () => { const f = $('unof').files[0]; if (!f) return; try { this.hex = HexUno.le(await f.text()); this.nomeHex = f.name; $('unov').hidden = false; Envio.diz(`Arquivo ${f.name} pronto (${this.hex.fim} bytes). Ligue o Arduino e clique em Gravar.`); } catch (e) { this.hex = null; $('unov').hidden = true; Envio.diz(this.erro(e), 1); } };
    $('unov').onclick = () => this.faz(async () => this.hex, 'Pronto! O programa está no Arduino e funciona mesmo sem o computador.');
  }
};
