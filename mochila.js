// Mochila (guarda blocos para outros personagens e projetos) e cópia arrastando os blocos até um personagem.
'use strict';
const Mochila = {
  itens: [], aberta: false, arr: null, MAX: 20,
  // ---------- dados ----------
  le() { try { this.itens = JSON.parse(localStorage.getItem('bancada-mochila')) || []; } catch { } if (!Array.isArray(this.itens)) this.itens = []; this.itens = this.itens.filter(i => i?.b?.type && typeof i.s === 'string').slice(0, this.MAX); },
  grava() { try { localStorage.setItem('bancada-mochila', JSON.stringify(this.itens)); } catch { this.diz('A mochila está cheia. Apague alguns blocos dela.'); } },
  anda(b, f) { if (!b || typeof b !== 'object') return; if (b.type) f(b); for (const k in b) if (k !== 'fields') this.anda(b[k], f); },
  vars(b, L) { const ids = new Set(); this.anda(b, q => { for (const v of Object.values(q.fields || {})) if (v?.id) ids.add(v.id); }); return L.filter(v => ids.has(v.id)).map(v => ({ id: v.id, name: v.name })); },
  troca(b, v) { // liga as variáveis do bloco às do projeto, criando as que faltam
    const c = structuredClone(b), L = P.palco.vars, de = {}; for (const q of v) { const o = L.find(x => x.id === q.id) || L.find(x => x.name.toLowerCase() === q.name.toLowerCase()); if (o) de[q.id] = o.id; else { L.push({ ...q }); de[q.id] = q.id; } }
    this.anda(c, q => { for (const f of Object.values(q.fields || {})) if (f?.id && de[f.id]) f.id = de[f.id]; if (/^li_/.test(q.type) && q.fields?.L && !Fn.lista(q.fields.L)) { const n = tx(q.data, 30) || 'lista'; let l = P.palco.lis.find(l => l.n.toLowerCase() === n.toLowerCase()); if (!l) P.palco.lis.push(l = { id: 'l' + uid(), n, v: [] }); q.fields.L = l.id; } delete q.data; }); Fn.ajeita(c); return c;
  },
  serve(b, fam) { let r = true; const pl = new Set([...PBL.Placa, ...PBL.Robotbit]); this.anda(b, q => { if (pl.has(q.type) || PB[q.type]?.[4]) r = false; }); return r || fam === familia(); },
  // ---------- o que dá para fazer com um grupo de blocos ----------
  pega(bl) { // estado e desenho do bloco, com tudo que está embaixo dele
    const ws = Palco.ws, b = Blockly.serialization.blocks.save(bl, { addNextBlocks: true, saveIds: false, addCoordinates: false }), t = bl.getHeightWidth(), g = bl.getSvgRoot().cloneNode(true), w = Math.ceil(t.width) + 8, h = Math.ceil(t.height) + 12; g.removeAttribute('transform'); g.removeAttribute('style'); for (const q of [g, ...g.querySelectorAll('*')]) { q.classList.remove('blocklyDragging', 'blocklySelected'); q.removeAttribute('id'); } for (const q of g.querySelectorAll('path[fill="none"][filter]')) q.remove();
    this.anda(b, q => { if (q.fields?.L && /^li_/.test(q.type)) q.data = Fn.lista(q.fields.L)?.n; }); return { b, v: this.vars(b, ws.getAllVariables().map(v => ({ id: v.getId(), name: v.name }))), f: familia(), w, h, s: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -6 ${w} ${h}">${g.outerHTML}</svg>` };
  },
  poe(i) { if (this.itens.length >= this.MAX) { this.diz(`A mochila guarda até ${this.MAX} grupos de blocos. Apague algum.`); return; } this.itens.push(i); this.grava(); this.abre(true); $('mlis').scrollLeft = 1e6; this.diz('Blocos guardados na mochila.'); },
  copia(c, i) {
    if (!this.serve(i.b, i.f)) { this.diz('Esses blocos são de outra placa e não funcionam neste projeto.'); return; }
    antes(1); const b = this.troca(i.b, i.v), L = c.b?.blocks?.blocks || []; let y = 30; for (const q of L) { let n = 0; this.anda(q, () => n++); y = Math.max(y, (q.y || 0) + 70 + n * 46); } b.x = 40; b.y = L.length ? y : 30;
    c.b = { ...c.b, blocks: { languageVersion: 0, ...c.b?.blocks, blocks: [...L, b] } }; guarda(); Palco.teclas(); this.diz(`Blocos copiados para ${c.n}.`); const e = $('pl').querySelector(`[data-per="${c.id}"]`); e?.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.15)' }, { transform: 'scale(1)' }], 350);
  },
  solta(i, x, y) { // põe os blocos da mochila no editor
    if (!this.serve(i.b, i.f)) { this.diz('Esses blocos são de outra placa e não funcionam neste projeto.'); return; }
    const ws = Palco.ws, r = ws.getInjectionDiv().getBoundingClientRect(), o = ws.getOriginOffsetInPixels(); for (const v of i.v) if (!P.palco.vars.some(q => q.id === v.id)) { const q = ws.getAllVariables().find(q => q.name.toLowerCase() === v.name.toLowerCase()); if (!q && !ws.getVariableById(v.id)) ws.createVariable(v.name, '', v.id); }
    if (Palco.tm) Palco.salva(); const b = this.troca(i.b, i.v); try { Blockly.serialization.blocks.append({ ...mtzNova(b), x: (x - r.left - o.x) / ws.scale, y: (y - r.top - o.y) / ws.scale }, ws, { recordUndo: true }); } catch (e) { console.error(e); this.diz('Não consegui usar esses blocos aqui.'); }
  },
  // ---------- tela ----------
  diz(m) { const o = $('mdiz'); o.textContent = m; o.hidden = false; clearTimeout(this.td); this.td = setTimeout(() => { o.hidden = true; }, 3200); },
  classe() { return Palco.ws ? Palco.ws.getInjectionDiv().className.replace('injectionDiv', '') : ''; },
  abre(v) { this.aberta = v; $('moch').classList.toggle('ab', v); this.pinta(); requestAnimationFrame(() => Palco.ajusta()); },
  pinta() {
    $('mbt').textContent = `Mochila (${this.itens.length})`; $('mbt').setAttribute('aria-expanded', this.aberta); $('mlis').hidden = !this.aberta; if (!this.aberta) return;
    $('mlis').className = this.classe(); $('mlis').innerHTML = this.itens.map((i, k) => { const e = Math.min(1, 74 / i.h, 190 / i.w); return `<div class="mi_" data-k="${k}"><button type="button" class="mb_" aria-label="Usar blocos ${k + 1}" style="width:${Math.max(56, Math.round(i.w * e) + 36)}px"><span style="width:${Math.round(i.w * e)}px;height:${Math.round(i.h * e)}px">${i.s}</span></button><button type="button" class="mx_" aria-label="Apagar blocos ${k + 1} da mochila">×</button></div>`; }).join('') || '<p>Arraste blocos para cá. Eles ficam guardados neste navegador e servem em outros personagens e projetos.</p>';
  },
  alvo(x, y) { const L = document.elementsFromPoint(x, y); for (const e of L) { const q = e.closest?.('#pl [data-per]'); if (q) return q.dataset.per === Palco.sel && !this.arr?.item ? null : q; if (e.closest?.('#moch')) return this.arr?.item ? null : $('moch'); if (this.arr?.item && e.closest?.('#pb')) return $('pb'); } return null; },
  fantasma(x, y) {
    const a = this.arr; if (!a?.d) return; const r = $('pb').getBoundingClientRect(), fora = a.item || x < r.left || x > r.right || y < r.top || y > r.bottom, f = this.fan ??= document.body.appendChild(Object.assign(document.createElement('div'), { id: 'mfan' }));
    if (fora && !f.dataset.on) { const e = Palco.ws.scale; f.className = this.classe(); f.innerHTML = a.d.s; f.firstChild.style.cssText = `width:${a.d.w * e}px;height:${a.d.h * e}px`; f.dataset.on = 1; } f.style.display = fora ? 'block' : 'none'; f.style.transform = `translate(${x - 20}px,${y - 14}px)`;
    const t = fora ? this.alvo(x, y) : null; if (t !== a.t) { a.t?.classList.remove('alvo'); t?.classList.add('alvo'); a.t = t; }
  },
  fim() { const a = this.arr; this.arr = null; a?.t?.classList.remove('alvo'); document.body.classList.remove('marr'); if (this.fan) { this.fan.style.display = 'none'; delete this.fan.dataset.on; this.fan.innerHTML = ''; } return a; },
  // ---------- arrastar do editor ----------
  prende(ws) {
    ws.addChangeListener(ev => {
      if (ev.type !== 'drag') return; if (ev.isStart) { const b = ws.getBlockById(ev.blockId); if (b && this.foto) try { this.arr = { d: this.pega(b), t: null }; document.body.classList.add('marr'); this.fantasma(this.px, this.py); } catch (e) { console.error(e); } return; }
      const a = this.fim(); if (!a?.t || a.item) return; const c = this.foto.c, mo = a.t.id === 'moch', id = a.t.dataset.per; clearTimeout(Palco.tm); Palco.tm = 0; c.b = JSON.parse(this.foto.b); // o original volta para o lugar
      if (mo) this.poe(a.d); else { const q = P.palco.per.find(p => p.id === id); if (q) this.copia(q, a.d); } Palco.blocos(true); guarda();
    });
    const R = Blockly.ContextMenuRegistry, S = R.ScopeType.BLOCK, meu = s => s.block.workspace === Palco.ws && !s.block.isInFlyout, reg = o => { if (!R.registry.getItem(o.id)) R.registry.register(o); };
    reg({ id: 'mochila', scopeType: S, weight: 20, displayText: 'Guardar na mochila', preconditionFn: s => meu(s) ? 'enabled' : 'hidden', callback: s => this.poe(this.pega(s.block)) });
    for (let k = 0; k < 8; k++) { const o = () => P.palco.per.filter(c => c.id !== Palco.sel)[k]; reg({ id: 'copiar' + k, scopeType: S, weight: 21 + k, displayText: () => 'Copiar para ' + (o()?.n || ''), preconditionFn: s => meu(s) && o() ? 'enabled' : 'hidden', callback: s => { const c = o(); if (Palco.tm) Palco.salva(); this.copia(c, this.pega(s.block)); } }); }
    this.pinta();
  },
  liga() {
    this.le(); this.pinta(); $('mbt').onclick = () => this.abre(!this.aberta);
    $('pb').addEventListener('pointerdown', () => { if (!Palco.ws || Palco.mudo || !Palco.dono) { this.foto = null; return; } if (Palco.tm) Palco.salva(); this.foto = { c: Palco.dono, b: JSON.stringify(Palco.dono.b) }; }, true);
    addEventListener('pointermove', e => { this.px = e.clientX; this.py = e.clientY; const a = this.arr; if (a?.item && !a.d && Math.hypot(e.clientX - a.x, e.clientY - a.y) > 6) { a.d = a.item; document.body.classList.add('marr'); } this.fantasma(e.clientX, e.clientY); }, true);
    addEventListener('pointerup', e => { if (!this.arr?.item) return; const a = this.fim(), i = a.item, r = $('pb').getBoundingClientRect(); if (!Palco.ws) return; if (!a.d) { this.solta(i, r.left + r.width / 2, r.top + 40); return; } if (!a.t) return; if (a.t.id === 'pb') this.solta(i, e.clientX - 20, e.clientY - 14); else { const c = P.palco.per.find(p => p.id === a.t.dataset.per); if (Palco.tm) Palco.salva(); this.copia(c, i); if (c.id === Palco.sel) Palco.blocos(true); } }, true);
    addEventListener('pointercancel', () => { if (this.arr?.item) this.fim(); }, true);
    $('mlis').onpointerdown = e => { const q = e.target.closest('.mb_'); if (!q || e.button) return; const i = this.itens[+q.parentNode.dataset.k]; if (e.pointerType === 'mouse') e.preventDefault(); this.arr = { item: i, x: e.clientX, y: e.clientY, t: null }; };
    $('mlis').onclick = e => { const q = e.target.closest('.mi_'); if (!q) return; if (e.target.closest('.mx_')) { this.itens.splice(+q.dataset.k, 1); this.grava(); this.pinta(); } else if (!e.detail && Palco.ws) { const r = $('pb').getBoundingClientRect(); this.solta(this.itens[+q.dataset.k], r.left + r.width / 2, r.top + 40); } }; // e.detail 0 = teclado
  }
};
