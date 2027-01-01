// Jogar em dupla: duas máquinas, um jogo. Mesma tela (uma roda e a outra assiste e comanda) ou cada uma com a sua tela.
'use strict';
const DCAT = 'Jogo em dupla';
const PBDU = {
  d_j: [DCAT, 'sou o jogador %1 ?', [D('J', [['1', '1'], ['2', '2']])], 'b'], d_con: [DCAT, 'adversário conectado?', [], 'b'],
  d_env: [DCAT, 'enviar ao adversário %1 com o valor %2', [{ k: 'M', t: 'tiro' }, E_('V', 1)], 's'], d_rec: [DCAT, 'quando receber do adversário %1 %2 %3', [{ k: 'M', t: 'tiro' }, 0, { k: 'DO', s: 1 }], 'h'], d_val: [DCAT, 'valor recebido', [], 't'],
  d_cli: [DCAT, 'quando o jogador 2 clicar neste personagem %1 %2', [0, { k: 'DO', s: 1 }], 'h'], d_tec: [DCAT, 'jogador 2 apertando a tecla %1 ?', [D('K', TECP)], 'b'], d_mou: [DCAT, 'mouse %1 do jogador 2', [D('E', [['x', 'x'], ['y', 'y']])], 'n'], d_mp: [DCAT, 'mouse do jogador 2 pressionado?', [], 'b']
};
Object.assign(PB, PBDU); for (const k in PBDU) TIPB.add(k);
const Dupla = {
  PRE: 'bancada-sestrem-', peer: null, con: null, eu: 1, modo: 'm', rec: [], jog2: null, tela: null,
  on() { return !!this.con?.open; }, audio() { try { au ??= new AudioContext(); au.resume(); } catch { } }, espelho() { return this.on() && this.eu === 2 && this.modo === 'm'; },
  async biblio() { if (window.Peer) return; await new Promise((ok, ko) => { const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/peerjs@1.5.5/dist/peerjs.min.js'; s.onload = ok; s.onerror = () => { s.remove(); ko(Error('biblio')); }; document.head.append(s); }); },
  codigo() { const a = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', r = crypto.getRandomValues(new Uint8Array(5)); return [...r].map(x => a[x % a.length]).join(''); },
  manda(m) { if (this.on()) try { this.con.send(m); } catch (e) { console.error(e); } },
  explica(e) { return { biblio: 'Não consegui carregar o modo em dupla. Confira a internet.', 'peer-unavailable': 'Não achei essa sala. Confira o código e veja se a sala continua aberta no outro computador.', 'browser-incompatible': 'Este navegador não permite jogar em dupla. Use o Chrome ou o Edge.' }[e?.type || e?.message] || 'Não consegui ligar os dois computadores. A rede da escola pode estar bloqueando este tipo de conexão. Tente em outra rede, por exemplo a do celular.'; },
  // ---------- sala ----------
  novoPeer(id) { return new Promise((ok, ko) => { const p = this.peer = id ? new Peer(id) : new Peer(); let foi = false; p.on('open', () => { if (!foi) { foi = true; ok(p); } }); p.on('error', e => { if (!foi) { foi = true; p.destroy(); ko(e); } else if (!this.on() && this.peer === p) this.falha(e); }); p.on('disconnected', () => { if (this.peer === p && !p.destroyed && !this.on()) setTimeout(() => { if (this.peer === p && !p.destroyed && p.disconnected) p.reconnect(); }, 1500); }); setTimeout(() => { if (!foi) { foi = true; p.destroy(); ko(Error('tempo')); } }, 15000); }); },
  falha(e) { console.error(e); this.fecha(); this.tela_('ini', this.explica(e)); },
  async cria(modo) {
    this.fecha(); this.modo = modo; this.eu = 1; const vez = this.vez = {}; this.tela_('esp', 'Criando a sala…');
    try { await this.biblio(); let p; for (let k = 0; k < 4 && !p; k++) { if (this.vez !== vez) return; this.cod = this.codigo(); try { p = await this.novoPeer(this.PRE + this.cod); } catch (e) { if (e.type !== 'unavailable-id' || k === 3) throw e; } } if (this.vez !== vez) { p.destroy(); return; }
      p.on('connection', c => { if (this.con) { c.on('open', () => { c.send({ t: 'cheia' }); setTimeout(() => c.close(), 500); }); return; } this.con = c; c.on('open', () => { this.ligou(c); this.manda({ t: 'oi', modo: this.modo }); this.projeto(); if (this.modo === 'm') this.filma(c.peer); }); this.ouve(c); setTimeout(() => { if (this.con === c && !c.open) { this.con = null; this.tela_('sala', 'Alguém tentou entrar, mas a ligação não fechou. A rede pode estar bloqueando.'); } }, 20000); });
      this.tela_('sala');
    } catch (e) { if (this.vez === vez) this.falha(e); }
  },
  async entra(cod) {
    cod = String(cod).toUpperCase().replace(/[^A-Z0-9]/g, ''); if (cod.length !== 5) { this.tela_('ini', 'O código da sala tem 5 letras ou números.'); return; } this.fecha(); this.audio(); this.eu = 2; this.cod = cod; const vez = this.vez = {}; this.tela_('esp', 'Entrando na sala…');
    try { await this.biblio(); if (this.vez !== vez) return; const p = await this.novoPeer(); if (this.vez !== vez) { p.destroy(); return; } p.on('call', m => { m.on('stream', s => this.assiste(s)); m.answer(); }); const c = this.con = p.connect(this.PRE + cod, { reliable: true }); this.ouve(c); c.on('open', () => this.ligou(c)); setTimeout(() => { if (this.con === c && !c.open) this.falha(Error('tempo')); }, 20000); }
    catch (e) { if (this.vez === vez) this.falha(e); }
  },
  ligou(c) { this.visto = performance.now(); clearInterval(this.pulso); this.pulso = setInterval(() => { if (this.con !== c) return; this.manda({ t: 'p' }); if (performance.now() - this.visto > 20000) this.caiu(); }, 2000); this.tela_('ok'); this.botao(); if (!$('ddu').open) $('ddu').showModal(); },
  caiu() { if (!this.con) return; const q = sim && P.palco.on; if (q) para(); this.fecha(); this.tela_('ini', 'O outro computador saiu da sala.'); if (!$('ddu').open) $('ddu').showModal(); },
  fecha() { this.vez = null; clearInterval(this.pulso); const c = this.con, p = this.peer; this.con = this.peer = null; this.jog2 = null; this.rec = []; this.fim_(); this.fluxo?.getTracks().forEach(t => t.stop()); this.fluxo = null; clearInterval(this.rep); try { c?.close(); } catch { } try { p?.destroy(); } catch { } this.ult = null; this.botao(); },
  ouve(c) { c.on('data', m => { if (this.con !== c || !m || typeof m !== 'object') return; this.visto = performance.now(); try { this.chega(m); } catch (e) { console.error(e); } }); c.on('close', () => { if (this.con === c) this.caiu(); }); c.on('error', e => console.error(e)); },
  // ---------- projeto e tela ----------
  projeto() { const s = JSON.stringify(pacote()); if (s === this.ult) return; this.ult = s; this.manda({ t: 'proj', s }); }, // quem criou a sala manda o jogo para o outro
  filma(id) { const s = this.fluxo = $('pcv').captureStream(30); for (const t of s.getVideoTracks()) t.contentHint = 'motion'; this.peer.call(id, s); clearInterval(this.rep); this.rep = setInterval(() => { if (!sim) Palco.pinta(); }, 700); },
  assiste(s) { const v = this.tela = Object.assign(document.createElement('video'), { muted: true, playsInline: true, srcObject: s }); v.play().catch(() => { }); const q = () => { if (this.tela !== v) return; requestAnimationFrame(q); if (this.espelho() && P.palco.on) this.copia(); }; q(); document.body.classList.add('espe'); Palco.grande(true); },
  copia() { const v = this.tela, g = $('pcv').getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); if (v?.readyState >= 2 && v.videoWidth) g.drawImage(v, 0, 0, 960, 720); else { g.fillStyle = '#0c1f42'; g.fillRect(0, 0, 960, 720); g.fillStyle = '#fff'; g.font = '600 34px Barlow, sans-serif'; g.textAlign = 'center'; g.fillText('Esperando a imagem do jogador 1…', 480, 360); } },
  fim_() { if (this.tela) { this.tela.srcObject = null; this.tela = null; Palco.grande(false); Palco.pinta(); } document.body.classList.remove('espe'); },
  // ---------- mensagens ----------
  chega(m) {
    const n = (v, a) => lim(+v || 0, -a, a);
    switch (m.t) {
      case 'oi': if (this.eu === 2) { this.modo = m.modo === 's' ? 's' : 'm'; this.tela_('ok'); } return; case 'cheia': if (this.eu === 2) { this.fecha(); this.tela_('ini', 'Esta sala já tem dois jogadores.'); } return;
      case 'proj': if (this.eu === 2 && typeof m.s === 'string' && m.s.length < 3e7) { const p = limpaP(JSON.parse(m.s)); if (Palco.tm) Palco.salva(); antes(1); P = p; P.palco.on = true; sel = null; Palco.solta(); paleta(); tudo(true); editor(true); } return;
      case 'vai': if (this.eu === 1 && this.modo === 'm') { this.comeca(); return; } if (this.eu === 1) this.projeto(); this.roda_(); if (this.eu === 1) this.manda({ t: 'vai' }); return;
      case 'para': if (sim) { this.quieto = true; para(); this.quieto = false; } return;
      case 'm': if (Palco.R?.vivo && this.rec.length < 500) this.rec.push([String(m.m).slice(0, 60), typeof m.v === 'number' ? m.v : String(m.v ?? '').slice(0, 300)]); return;
      case 'som': if (this.espelho()) { this.audio(); Palco.efeito(String(m.s)); } return; case 'nota': if (this.espelho()) { this.audio(); this.nota0(n(m.f, 9000), 0, n(m.d, 5), .12); } return;
      case 'jog': if (this.eu === 1 && this.modo === 'm') { const j = this.jog2 ??= { x: 0, y: 0, md: false, tec: new Set() }; j.x = n(m.x, LP); j.y = n(m.y, AP_); j.md = !!m.md; j.tec = new Set((Array.isArray(m.k) ? m.k : []).slice(0, 20).map(String)); if (m.c && Palco.R?.vivo) { const i = [...Palco.R.inst].reverse().find(i => i.v && Palco.sobre(i, j.x, j.y)); if (i) Palco.dispara((b, k) => b.type === 'd_cli' && k === i, i); } } return;
    }
  },
  roda_() { this.quieto = true; try { if (sim) para(); if (!P.palco.on) Palco.troca(true); $('ddu').close(); roda(); } finally { this.quieto = false; } },
  comeca() { // ▶ em qualquer um dos dois computadores
    if (!this.on()) return false; if (this.espelho()) { $('ddu').close(); this.manda({ t: 'vai' }); return true; } if (this.eu === 2) { this.manda({ t: 'vai' }); return true; } this.projeto(); this.roda_(); this.manda(this.modo === 's' ? { t: 'vai' } : { t: 'p' }); return true;
  },
  parou() { if (this.on() && !this.quieto && this.modo === 's') this.manda({ t: 'para' }); this.rec = []; },
  passo(R) { const q = this.rec.shift(); if (!q) return; R.dval = q[1]; const m = q[0].trim().toLowerCase(); Palco.dispara(b => b.type === 'd_rec' && String(fld(b, 'M')).trim().toLowerCase() === m); }, // uma mensagem por quadro, para o valor não se misturar
  val(b) { const j = this.jog2; switch (b.type) { case 'd_j': return String(this.on() ? this.eu : 1) === fld(b, 'J'); case 'd_con': return this.on(); case 'd_val': return Palco.R?.dval ?? ''; case 'd_tec': { const k = fld(b, 'K'); return k === '*' ? !!j?.tec.size : !!j?.tec.has(k); } case 'd_mou': return Math.round(j?.[fld(b, 'E')] || 0); case 'd_mp': return !!j?.md; } return 0; },
  *faz(b, i) { if (b.type === 'd_env') this.manda({ t: 'm', m: String(fld(b, 'M')), v: (v => typeof v === 'boolean' ? +v : v)(Palco.v(b, 'V', i)) }); },
  cursores(g) { if (!this.on() || this.modo !== 'm' || this.eu !== 1 || !Palco.R) return; for (const [n, x, y, c] of [['1', Palco.R.mx, Palco.R.my, '#1456c4'], ...(this.jog2 ? [['2', this.jog2.x, this.jog2.y, '#c8201c']] : [])]) { const a = LP + x, z = AP_ - y; g.fillStyle = c; g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(a, z); g.lineTo(a + 4, z + 14); g.lineTo(a + 13, z + 9); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.arc(a + 14, z + 18, 8, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.font = '700 11px Barlow, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n, a + 14, z + 18.5); } },
  // ---------- janela ----------
  botao() { const b = $('dupb'); b.classList.toggle('on', this.on()); b.textContent = this.on() ? 'Jogador ' + this.eu : 'Dupla'; },
  tela_(q, msg = '') {
    for (const e of $('ddu').querySelectorAll('[data-t]')) e.hidden = !e.dataset.t.split(' ').includes(q); $('dum').textContent = msg; $('dum').hidden = !msg; const md = this.modo === 's' ? 'Cada um tem a sua tela e só troca mensagens com o outro.' : 'Os dois veem a mesma tela. O jogo roda no computador do jogador 1.';
    if (q === 'sala') { $('duc').textContent = this.cod; $('dul').value = location.href.split('#')[0] + '#sala=' + this.cod; } if (q === 'ok') $('duo').textContent = `Conectados! Você é o jogador ${this.eu}. ${md}`; if (q === 'ini') { const m = P.palco.du || 'm'; for (const r of $('ddu').querySelectorAll('[name=dumo]')) r.checked = r.value === m; }
  },
  abre() { this.tela_(this.on() ? 'ok' : this.peer && this.eu === 1 && this.cod ? 'sala' : 'ini'); $('ddu').showModal(); },
  liga() {
    $('dupb').onclick = () => this.abre(); $('ducr').onclick = () => this.cria($('ddu').querySelector('[name=dumo]:checked')?.value || 'm'); $('duf').onsubmit = e => { e.preventDefault(); this.entra($('dui').value); }; for (const b of $('ddu').querySelectorAll('[data-sai]')) b.onclick = () => { if (sim && P.palco.on) para(); this.fecha(); this.tela_('ini'); };
    $('duj').onclick = () => this.comeca(); $('dulc').onclick = async () => { try { await navigator.clipboard.writeText($('dul').value); $('dulc').textContent = 'Copiado'; } catch { $('dul').select(); } setTimeout(() => $('dulc').textContent = 'Copiar link', 2000); };
    const g0 = $('ppg').onclick; $('ppg').onclick = () => { if (!this.comeca()) g0(); }; const p0 = $('pps').onclick; $('pps').onclick = () => { if (this.espelho()) this.manda({ t: 'para' }); else p0(); };
    this.nota0 = Palco.nota.bind(Palco); const ef = Palco.efeito.bind(Palco); let den = false; Palco.efeito = s => { den = true; try { ef(s); } finally { den = false; } if (this.on() && this.eu === 1 && this.modo === 'm') this.manda({ t: 'som', s }); }; Palco.nota = (...a) => { this.nota0(...a); if (!den && this.on() && this.eu === 1 && this.modo === 'm') this.manda({ t: 'nota', f: a[0], d: a[2] }); };
    // o jogador 2, na mesma tela, manda o mouse e as teclas
    const cv_ = $('pcv'), j = this.meu = { x: 0, y: 0, md: false, k: new Set() }; let ag = 0; const vai = c => { const f = () => { ag = 0; this.manda({ t: 'jog', x: Math.round(j.x), y: Math.round(j.y), md: j.md, k: [...j.k], c: 0 }); }; if (c) { clearTimeout(ag); ag = 0; this.manda({ t: 'jog', x: Math.round(j.x), y: Math.round(j.y), md: j.md, k: [...j.k], c: 1 }); } else ag ||= setTimeout(f, 30); };
    for (const ev of ['pointerdown', 'pointermove', 'pointerup', 'pointercancel']) $('pcx_').addEventListener(ev, e => { if (!this.espelho() || e.target !== cv_) return; e.stopImmediatePropagation(); e.preventDefault(); const r = cv_.getBoundingClientRect(); j.x = lim((e.clientX - r.left) / r.width * 480 - LP, -LP, LP); j.y = lim(AP_ - (e.clientY - r.top) / r.height * 360, -AP_, AP_); if (ev === 'pointerdown') { j.md = true; cv_.setPointerCapture(e.pointerId); cv_.focus({ preventScroll: true }); vai(1); return; } if (ev !== 'pointermove') j.md = false; vai(); }, true);
    const tec = on => e => { if (!this.espelho() || e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('input,textarea,select,dialog')) return; const k = e.key.toLowerCase(); if (on && (k === ' ' || k.startsWith('arrow') || k === 'enter') && !e.target.closest?.('button')) { e.preventDefault(); } const era = j.k.has(k); if (on) j.k.add(k); else j.k.delete(k); if (era !== on) vai(); }; addEventListener('keydown', tec(true), true); addEventListener('keyup', tec(false), true); addEventListener('blur', () => { if (j.k.size) { j.k.clear(); vai(); } });
    addEventListener('pagehide', () => { if (this.con || this.peer) this.fecha(); });
    const s = /^#sala=([A-Za-z0-9]{5})$/.exec(location.hash); if (s) { history.replaceState(null, '', location.pathname + location.search); $('dui').value = s[1].toUpperCase(); setTimeout(() => { this.tela_('ini', 'Clique em Entrar para jogar com o seu colega.'); $('ddu').showModal(); }, 300); }
  }
};
// ---------- cenário e peças dos exemplos ----------
{
  const T = (x, y, s) => `<text x="${x}" y="${y}" font-family="Arial,Helvetica,sans-serif" font-size="17" font-weight="700" fill="#fff" text-anchor="middle">${s}</text>`;
  CENA.d_naval = ['Batalha naval', `<rect width="480" height="360" fill="#0d3f96"/><path d="M0 300q40-16 80 0t80 0 80 0 80 0 80 0 80 0V360H0z" fill="#1456c4"/><rect x="18" y="44" width="204" height="204" rx="6" fill="#0a2c69"/><rect x="258" y="44" width="204" height="204" rx="6" fill="#0a2c69"/>` + T(120, 32, 'MEU MAR') + T(360, 32, 'MAR DO ADVERSÁRIO'), 'Lugares'];
  const mar = (c, x = '') => `<rect x="1" y="1" width="36" height="36" rx="4" fill="${c}"/>${x}`, nav = '<path d="M6 21h26l-5 9H11z" fill="#8a94a6"/><path d="M12 15h13v6H12zM17 9h4v6h-4z" fill="#c9d3e2"/>';
  PERS.d_casa = { n: 'Casa do mar', w: 38, h: 38, g: 'Objetos', c: [['mar', mar('#3d8bea', '<path d="M8 20q4-4 8 0t8 0 6 0" stroke="#a9d0ff" stroke-width="2" fill="none"/>')], ['navio', mar('#3d8bea', nav)], ['fogo', mar('#c8201c', nav + '<path d="M19 4q9 9 5 15 4-1 4-4 4 9-3 14H13q-7-6-1-13 1 3 3 3-2-8 4-15z" fill="#ffb020"/>')], ['água', mar('#a9d0ff', '<circle cx="19" cy="19" r="11" fill="none" stroke="#fff" stroke-width="3"/><circle cx="19" cy="19" r="4" fill="#fff"/>')]] };
  const bal = c => `<path d="M25 2c13 0 22 10 22 23S34 54 25 56C16 54 3 38 3 25S12 2 25 2z" fill="${c}"/><path d="M20 61l5-6 5 6z" fill="${c}"/><path d="M25 61q-5 9 0 18" stroke="#5b6b85" stroke-width="1.5" fill="none"/><ellipse cx="16" cy="17" rx="5" ry="8" fill="#fff" opacity=".5"/>`;
  PERS.d_balao = { n: 'Balão', w: 50, h: 80, g: 'Objetos', c: [...[['vermelho', '#e0352b'], ['azul', '#2476d2'], ['amarelo', '#f5b70a'], ['verde', '#2fa34a']].map(([n, c]) => [n, bal(c)]), ['estouro', '<path d="M25 8l5 13 13-7-7 13 13 5-13 5 7 13-13-7-5 13-5-13-13 7 7-13-13-5 13-5-7-13 13 7z" fill="#ffb020" stroke="#e0352b" stroke-width="2"/>']] };
}
