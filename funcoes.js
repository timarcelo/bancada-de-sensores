// Listas, funções (com entradas e resposta) e blocos de texto do Palco.
'use strict';
const LISO = () => P.palco.lis.length ? P.palco.lis.map(l => [l.n, l.id]) : [['crie uma lista', '-']], L_ = D('L', LISO);
const PBFN = {
  li_add: ['Listas', 'adicionar %1 em %2', [E_('V', 'item'), L_], 's'], li_del: ['Listas', 'apagar o item %1 de %2', [E_('I', 1), L_], 's'], li_clr: ['Listas', 'apagar tudo de %1', [L_], 's'],
  li_ins: ['Listas', 'inserir %1 na posição %2 de %3', [E_('V', 'item'), E_('I', 1), L_], 's'], li_tro: ['Listas', 'trocar o item %1 de %2 por %3', [E_('I', 1), L_, E_('V', 'item')], 's'], li_ord: ['Listas', 'colocar %1 em ordem %2', [L_, D('O', [['crescente', 'c'], ['decrescente', 'd'], ['sorteada', 's']])], 's'],
  li_it: ['Listas', 'item %1 de %2', [E_('I', 1), L_], 't'], li_pos: ['Listas', 'posição de %1 em %2', [E_('V', 'item'), L_], 'n'], li_tam: ['Listas', 'tamanho de %1', [L_], 'n'], li_tem: ['Listas', '%2 tem %1 ?', [E_('V', 'item'), L_], 'b'], li_tudo: ['Listas', 'todos os itens de %1', [L_], 't'],
  li_mos: ['Listas', 'mostrar %1 no palco', [L_], 's'], li_esc: ['Listas', 'esconder %1', [L_], 's'],
  op_let: ['Operadores', 'letra %1 de %2', [E_('I', 1), E_('V', 'Zippzy')], 't'], op_tam: ['Operadores', 'tamanho do texto %1', [E_('V', 'Zippzy')], 'n'], op_con: ['Operadores', 'texto %1 contém %2 ?', [E_('V', 'Zippzy'), E_('T', 'z')], 'b']
};
Object.assign(PB, PBFN); for (const k in PBFN) TIPB.add(k); for (const k of ['fn_def', 'fn_cha', 'fn_val', 'fn_arg', 'fn_ret']) TIPB.add(k);
Object.assign(CATP, { Listas: '#a3471b', 'Funções': '#b0305f' });
const TIPOSA = [['n', 'Número'], ['t', 'Texto'], ['b', 'Condição']], VOLTA = Symbol('volta');

const Fn = {
  // ---------- dados ----------
  acha(id) { return P.palco.fun.find(f => f.id === id); }, lista(id) { return P.palco.lis.find(l => l.id === id); },
  assina(f) { return { f: f.id, n: f.n, a: f.a.map(a => ({ ...a })), r: !!f.r }; },
  fun(j) { // confere uma função vinda de arquivo
    if (!j || !/^\w{1,20}$/.test(j.id)) return null; const v = new Set(), a = (Array.isArray(j.a) ? j.a : []).slice(0, 8).filter(a => a && /^\w{1,20}$/.test(a.id) && !v.has(a.id) && v.add(a.id)).map(a => ({ id: a.id, n: tx(a.n, 24) || 'valor', t: 'ntb'.includes(a.t) && a.t ? a.t : 't' })); return { id: j.id, n: tx(j.n, 40) || 'função', a, r: !!j.r };
  },
  limpa(j, p) {
    const uns = (l, f) => { const v = new Set(); return (Array.isArray(l) ? l : []).slice(0, 200).map(f).filter(x => x && !v.has(x.id) && v.add(x.id)); };
    p.lis = uns(j.lis, l => l && /^\w{1,20}$/.test(l.id) ? { id: l.id, n: tx(l.n, 30) || 'lista', v: (Array.isArray(l.v) ? l.v : []).slice(0, 500).filter(x => ['string', 'number', 'boolean'].includes(typeof x)).map(x => typeof x === 'string' ? x.slice(0, 200) : x) } : null);
    p.fun = uns(j.fun, f => this.fun(f)); for (const c of p.per) this.ajeita(c.b, p);
  },
  ajeita(b, p = P.palco) { // deixa os blocos de função iguais à função do projeto
    Mochila.anda(b, q => {
      if (!/^fn_/.test(q.type) || q.type === 'fn_ret') return; const e = q.extraState || {}; let f = p.fun.find(f => f.id === e.f); if (!f) { f = this.fun({ id: e.f, n: e.n, a: q.type === 'fn_arg' ? [] : e.a, r: e.r }); if (f) p.fun.push(f); else { f = { id: 'apagada', n: 'função apagada', a: [] }; } }
      if (q.type === 'fn_arg') { if (!f.a.some(a => a.id === e.a)) { if (/^\w{1,20}$/.test(e.a) && e.k) f.a.push({ id: e.a, n: tx(e.k, 24) || 'valor', t: 't' }); } q.extraState = { f: f.id, n: f.n, a: e.a, k: f.a.find(a => a.id === e.a)?.n || e.k }; return; }
      q.extraState = this.assina(f); if (q.type === 'fn_def') return; const ok = new Set(f.a.map(a => 'A_' + a.id)); for (const k in q.inputs || {}) if (!ok.has(k)) delete q.inputs[k];
      for (const a of f.a) { const k = 'A_' + a.id, x = (q.inputs ??= {})[k]; if (a.t === 'b') { if (x) { delete x.shadow; if (!x.block) delete q.inputs[k]; } } else if (!x) q.inputs[k] = { shadow: this.sombra(a) }; else x.shadow ??= this.sombra(a); }
    }); return b;
  },
  sombra(a) { return a.t === 'n' ? { type: 'num', fields: { N: 10 } } : { type: 'txt', fields: { T: a.n } }; },
  entradas(f) { return Object.fromEntries(f.a.filter(a => a.t !== 'b').map(a => ['A_' + a.id, { shadow: this.sombra(a) }])); },
  def(id, i) { const t = b => b.type === 'fn_def' && b.extraState?.f === id; for (const c of [i?.m, ...P.palco.per]) { const b = c?.b?.blocks?.blocks?.find(t); if (b) return b; } return null; },
  usos(id) { const u = []; for (const c of P.palco.per) { let n = 0; Mochila.anda(c.b, q => { if (['fn_cha', 'fn_val'].includes(q.type) && q.extraState?.f === id) n++; }); if (n) u.push(c.n); } return u; },
  // ---------- execução ----------
  li(id) { const R = Palco.R; R.li ??= {}; return R.li[id] ??= [...(this.lista(id)?.v || [])]; },
  pos(v, n, mais = 0) { const s = String(v).trim().toLowerCase(); if (s === 'último' || s === 'ultimo' || s === 'last') return n - 1 + mais; if (s === 'aleatório' || s === 'random' || s === 'any') return Math.floor(Math.random() * (n + mais)); const k = Math.floor(num_(v)) - 1; return k >= 0 && k < n + mais ? k : -1; },
  igual(a, b) { return temNum(a) && temNum(b) ? num_(a) === num_(b) : txt_(a).toLowerCase() === txt_(b).toLowerCase(); },
  *chama(b, i, th) {
    const f = Fn.acha(b.extraState?.f), d = f && Fn.def(f.id, i); if (!d) { sim?.avisa('fn' + f?.id, `A função “${f?.n || '?'}” ainda não foi definida. Pegue o bloco “definir” na categoria Funções.`); return 0; }
    const a = {}; for (const x of f.a) a[x.id] = x.t === 'b' ? Palco.sim_(b, 'A_' + x.id, i) : Palco.v(b, 'A_' + x.id, i); const p = th.pil ??= [], n = p.length; if (n > 120) throw new ErroC(`A função “${f.n}” chama a si mesma vezes demais. Coloque uma condição para parar.`);
    const q = { a, v: 0 }; p.push(q); try { yield* Palco.corre(ent(d, 'DO'), i, th); } catch (e) { if (e !== VOLTA) throw e; } finally { p.length = n; } return q.v;
  },
  valor(b, i) { // função que devolve resposta: roda inteira na hora
    const R = Palco.R, th = R.at || { top: b, i, pil: [] }, era = R.at, s = R.sinc, g = Fn.chama(b, i, th), t0 = performance.now(); R.sinc = true; R.at = th; try { for (let k = 0; ; k++) { const r = g.next(); if (r.done) return r.value; if (k > 300000 || !(k % 500) && performance.now() - t0 > 1500) throw new ErroC(`A função “${Fn.acha(b.extraState.f)?.n}” não terminou. Tire o “sempre” ou confira a repetição.`); } } finally { R.sinc = s; R.at = era; }
  },
  quadros(g) { // listas mostradas no palco
    const R = Palco.R; if (!R?.lmon?.length) return; R.lmon.slice(0, 3).forEach((id, c) => { const d = Fn.lista(id); if (!d) return; const l = Fn.li(id), n = Math.min(l.length, 9), i0 = l.length - n, w = 132, x = 472 - w - c * (w + 6), h = 46 + Math.max(1, n) * 20; g.textBaseline = 'middle'; g.lineWidth = 1; g.fillStyle = '#ffffffee'; g.strokeStyle = '#d9a184'; g.beginPath(); g.roundRect(x, 8, w, h, 7); g.fill(); g.stroke(); g.save(); g.beginPath(); g.rect(x + 2, 8, w - 4, h); g.clip(); g.textAlign = 'center'; g.fillStyle = '#0c1f42'; g.font = '600 13px Barlow, sans-serif'; g.fillText(d.n, x + w / 2, 21); g.textAlign = 'left'; if (!l.length) { g.font = '500 12px Barlow, sans-serif'; g.fillStyle = '#4f6288'; g.fillText('(vazia)', x + 10, 42); } for (let k = 0; k < n; k++) { const y = 32 + k * 20; g.fillStyle = '#4f6288'; g.font = '500 11px Barlow, sans-serif'; g.fillText(i0 + k + 1, x + 7, y + 9); g.fillStyle = '#a3471b'; g.beginPath(); g.roundRect(x + 26, y, w - 32, 18, 4); g.fill(); g.fillStyle = '#fff'; g.font = '600 12px Barlow, sans-serif'; g.save(); g.beginPath(); g.rect(x + 28, y, w - 36, 18); g.clip(); g.fillText(txt_(l[i0 + k]), x + 32, y + 9.5); g.restore(); } g.fillStyle = '#4f6288'; g.font = '500 11px Barlow, sans-serif'; g.textAlign = 'center'; g.fillText('tamanho ' + l.length, x + w / 2, h); g.restore(); });
  },
  // ---------- blocos ----------
  define() {
    const B = Blockly, cor = CATP['Funções'], nome = b => { const f = Fn.acha(b.st?.f); if (f) b.st = b.type === 'fn_arg' ? { ...b.st, n: f.n, k: f.a.find(a => a.id === b.st.a)?.n || b.st.k } : Fn.assina(f); return b.st; };
    const est_ = monta => ({ saveExtraState() { return nome(this); }, loadExtraState(s) { this.st = JSON.parse(JSON.stringify(s || {})); if (this.type !== 'fn_arg' && s?.f && !Fn.acha(s.f)) { const f = Fn.fun({ id: s.f, n: s.n, a: s.a, r: s.r }); if (f) P.palco.fun.push(f); } nome(this); monta.call(this); } });
    const chama = function () { for (const i of [...this.inputList]) this.removeInput(i.name || 'CAB'); this.appendDummyInput('CAB').appendField(this.st.n || 'função'); for (const a of this.st.a || []) { const q = this.appendValueInput('A_' + a.id).appendField(a.n); if (a.t === 'b') q.setCheck('Boolean'); } this.setInputsInline(true); };
    B.Blocks.fn_cha = { init() { this.st = {}; this.setColour(cor); this.setPreviousStatement(true); this.setNextStatement(true); this.setTooltip('Executa a função.'); }, ...est_(chama) };
    B.Blocks.fn_val = { init() { this.st = {}; this.setColour(cor); this.setOutput(true); this.setTooltip('Executa a função e usa a resposta dela.'); }, ...est_(chama) };
    B.Blocks.fn_def = { init() { this.st = {}; this.hat = 'cap'; this.setColour(cor); this.appendDummyInput('CAB').appendField('definir função', 'NO'); this.appendStatementInput('DO'); this.setTooltip('O que a função faz. Os blocos das entradas estão na categoria Funções.'); }, ...est_(function () { const a = this.st.a || []; this.setFieldValue(`definir ${this.st.n || 'função'}${a.length ? ' (' + a.map(a => a.n).join(', ') + ')' : ''}`, 'NO'); }) };
    B.Blocks.fn_arg = { init() { this.st = {}; this.setColour('#d2568a'); this.appendDummyInput('CAB').appendField('valor', 'NO'); this.setOutput(true); this.setTooltip('Entrada da função. Use dentro do bloco “definir”.'); }, ...est_(function () { this.setFieldValue(this.st.k || 'valor', 'NO'); }) };
    B.Blocks.fn_ret = { init() { this.jsonInit({ message0: 'devolver %1', args0: [{ type: 'input_value', name: 'V' }], previousStatement: null, colour: cor, inputsInline: true }); this.setTooltip('Termina a função e entrega a resposta.'); } };
  },
  gaveta(ws, q) { // conteúdo das categorias Listas e Funções
    if (q === 'l') { const r = [{ kind: 'button', text: 'Criar lista', callbackkey: 'lsNova' }]; for (const l of P.palco.lis) { ws.registerButtonCallback('lsE_' + l.id, () => Fn.abreLista(l.id)); r.push({ kind: 'button', text: `Editar “${l.n}”`, callbackkey: 'lsE_' + l.id }); } if (P.palco.lis.length) for (const [t, d] of Object.entries(PBFN)) if (d[0] === 'Listas') r.push({ kind: 'block', type: t, fields: { L: P.palco.lis.at(-1).id }, inputs: Object.fromEntries(d[2].filter(a => a && 'e' in a).map(a => [a.k, { shadow: typeof a.e === 'string' ? { type: 'txt', fields: { T: a.e } } : { type: 'num', fields: { N: a.e } } }])) }); return r; }
    const r = [{ kind: 'button', text: 'Criar função', callbackkey: 'fnNova' }]; if (P.palco.fun.some(f => f.r)) r.push({ kind: 'block', type: 'fn_ret', inputs: { V: { shadow: { type: 'num', fields: { N: 0 } } } } });
    for (const f of P.palco.fun) { const st = this.assina(f); ws.registerButtonCallback('fnE_' + f.id, () => Fn.abreFun(f.id)); r.push({ kind: 'button', text: `Editar “${f.n}”`, callbackkey: 'fnE_' + f.id }, { kind: 'block', type: f.r ? 'fn_val' : 'fn_cha', extraState: st, inputs: this.entradas(f) }); for (const a of f.a) r.push({ kind: 'block', type: 'fn_arg', extraState: { f: f.id, n: f.n, a: a.id, k: a.n } }); if (!Fn.def(f.id)) r.push({ kind: 'block', type: 'fn_def', extraState: st }); } return r;
  },
  // ---------- janelas ----------
  janela(t, corpo, ok, apaga) {
    let d = $('dfun'); if (!d) { d = document.body.appendChild(Object.assign(document.createElement('dialog'), { id: 'dfun' })); d.setAttribute('aria-labelledby', 'dfunh'); d.addEventListener('close', () => Palco.recolhe()); }
    d.innerHTML = `<div class="dh"><h2 id="dfunh">${t}</h2><button type="button" id="dfunx">Fechar</button></div><form id="dfunf" style="padding:18px 20px">${corpo}<p id="dfunm" role="alert" style="color:var(--red);font-weight:600;min-height:24px;margin:8px 0"></p><div class="row"><button class="pri" type="submit">Salvar</button>${apaga ? '<button type="button" id="dfund">Excluir</button>' : ''}</div></form>`;
    const diz = m => { $('dfunm').textContent = m; }; $('dfunx').onclick = () => d.close(); $('dfunf').onsubmit = e => { e.preventDefault(); const m = ok(); if (m) diz(m); else d.close(); }; if (apaga) $('dfund').onclick = () => { const m = apaga(); if (m) diz(m); else d.close(); }; Palco.recolhe(); d.showModal(); $('dfunn').select();
  },
  repete(l, n, id) { return l.some(x => x.id !== id && x.n.toLowerCase() === n.toLowerCase()); },
  abreLista(id) {
    const l = this.lista(id), cp = '<input id="dfunn" type="text" maxlength="30" required value="' + esc(l?.n || 'lista ' + (P.palco.lis.length + 1)) + '">';
    this.janela(l ? 'Editar lista' : 'Criar lista', `<label class="f">Nome da lista${cp}</label><label class="f">Itens para começar (um por linha, se quiser)<textarea id="dfunv" rows="8" style="width:100%;font:inherit;padding:8px 10px;border:1.5px solid var(--line);border-radius:6px;background:var(--bg);color:inherit">${esc((l?.v || []).join('\n'))}</textarea></label><p style="margin:0">A lista volta a estes itens toda vez que você clica em ▶ Começar.</p>`, () => {
      const n = $('dfunn').value.trim(); if (!n) return 'Escreva o nome da lista.'; if (this.repete(P.palco.lis, n, id)) return 'Já existe uma lista com este nome.'; const t = $('dfunv').value.replace(/\n+$/, ''), v = t ? t.split('\n').slice(0, 500).map(s => s.trim().slice(0, 200)) : [];
      if (Palco.tm) Palco.salva(); antes(1); if (l) { const q = this.lista(id); q.n = n; q.v = v; } else P.palco.lis.push({ id: 'l' + uid(), n, v }); Palco.mudou(true); this.reabre('Listas');
    }, l && (() => { const u = P.palco.per.filter(c => JSON.stringify(c.b).includes(`"L":"${id}"`)).map(c => c.n); if (u.length) return `Esta lista está sendo usada em: ${u.join(', ')}. Apague os blocos dela primeiro.`; antes(1); P.palco.lis = P.palco.lis.filter(x => x.id !== id); Palco.mudou(true); }));
  },
  abreFun(id) {
    const f = this.acha(id), A = f ? f.a.map(a => ({ ...a })) : []; const lin = () => { $('dfuna').innerHTML = A.map((a, k) => `<div class="row" style="margin:0 0 8px;flex-wrap:nowrap"><input type="text" maxlength="24" value="${esc(a.n)}" data-k="${k}" aria-label="Nome da entrada ${k + 1}" style="flex:1;min-width:0"><select data-k="${k}" aria-label="Tipo da entrada ${k + 1}">${TIPOSA.map(([v, n]) => `<option value="${v}"${v === a.t ? ' selected' : ''}>${n}</option>`).join('')}</select><button type="button" data-x="${k}" aria-label="Tirar a entrada ${k + 1}">×</button></div>`).join(''); };
    this.janela(f ? 'Editar função' : 'Criar função', `<label class="f">Nome da função<input id="dfunn" type="text" maxlength="40" required value="${esc(f?.n || 'minha função')}"></label><p style="margin:0 0 6px;font-weight:600">Entradas</p><div id="dfuna"></div><button type="button" id="dfune">Adicionar entrada</button><label style="display:flex;gap:10px;align-items:center;margin:16px 0 0"><input type="checkbox" id="dfunr"${f?.r ? ' checked' : ''} style="width:20px;height:20px">Esta função devolve uma resposta</label>`, () => {
      const n = $('dfunn').value.trim(); if (!n) return 'Escreva o nome da função.'; if (this.repete(P.palco.fun, n, id)) return 'Já existe uma função com este nome.'; for (const a of A) { a.n = a.n.trim(); if (!a.n) return 'Escreva o nome de todas as entradas.'; } if (new Set(A.map(a => a.n.toLowerCase())).size < A.length) return 'Duas entradas estão com o mesmo nome.'; const r = $('dfunr').checked; if (Palco.tm) Palco.salva();
      if (f && r !== !!f.r && this.usos(id).length) return `Para mudar a resposta, apague antes os blocos desta função em: ${this.usos(id).join(', ')}.`; antes(1); let q; if (f) { q = this.acha(id); Object.assign(q, { n, a: A, r }); } else { q = { id: 'f' + uid(), n, a: A, r }; P.palco.fun.push(q); this.poeDef(q); } const at = Palco.sel; for (const c of P.palco.per) this.ajeita(c.b); Palco.sel = at; Palco.mudou(true); this.reabre('Funções');
    }, f && (() => { const u = this.usos(id); if (u.length) return `Esta função está sendo usada em: ${u.join(', ')}. Apague os blocos dela primeiro.`; if (Palco.tm) Palco.salva(); antes(1); for (const c of P.palco.per) if (c.b?.blocks?.blocks) c.b.blocks.blocks = c.b.blocks.blocks.filter(b => !(b.type === 'fn_def' && b.extraState?.f === id)); P.palco.fun = P.palco.fun.filter(x => x.id !== id); Palco.mudou(true); }));
    lin(); $('dfuna').oninput = e => { const k = e.target.dataset.k; if (k !== undefined) A[k][e.target.tagName === 'SELECT' ? 't' : 'n'] = e.target.value; }; $('dfuna').onclick = e => { const k = e.target.dataset.x; if (k !== undefined) { A.splice(+k, 1); lin(); } }; $('dfune').onclick = () => { if (A.length >= 8) return; A.push({ id: 'a' + uid(), n: 'valor ' + (A.length + 1), t: 'n' }); lin(); const i = $('dfuna').querySelectorAll('input'); i[i.length - 1].select(); };
  },
  poeDef(f) { const c = eu(), L = (c.b = { ...c.b, blocks: { languageVersion: 0, ...c.b?.blocks } }).blocks.blocks ??= []; let y = 30; for (const q of L) { let n = 0; Mochila.anda(q, () => n++); y = Math.max(y, (q.y || 0) + 90 + n * 46); } L.push({ type: 'fn_def', x: 30, y, extraState: this.assina(f), ...(f.r && { inputs: { DO: { block: { type: 'fn_ret', inputs: { V: { shadow: { type: 'num', fields: { N: 0 } } } } } } } }) }); },
  reabre(c) { setTimeout(() => { const t = Palco.ws?.getToolbox?.(), i = t?.getToolboxItems?.().find(i => i.getName?.() === c); if (i) t.setSelectedItem(i); }, 260); }
};

// ---------- plotagem na tela da micro:bit, pelo Palco ----------
for (const k of ['pl_liga', 'pl_desl', 'pl_troca', 'pl_ponto']) { PBL.Placa.push(k); TIPB.add(k); }
for (const k of ['np_c', 'np_px', 'np_rgb', 'np_apaga']) { PBL.Robotbit.push(k); TIPB.add(k); }
// ---------- encaixe no Palco ----------
{
  const val0 = Palco.val, faz0 = Palco.faz, def0 = Palco.define, cx0 = Palco.caixa, bl0 = Palco.blocos;
  const led = (b, i) => { const x = Math.trunc(Palco.nv(b, 'X', i)), y = Math.trunc(Palco.nv(b, 'Y', i)); return x >= 0 && x < 5 && y >= 0 && y < 5 ? y * 5 + x : -1; }, mtz = q => q === PlacaV && !sim.pfib ? [...sim.mx] : [...(Palco.mt || Array(25).fill(0))];
  Palco.val = function (b, i) {
    if (b.type === 'pl_ponto') { const q = this.placa(), k = led(b, i); return !!q && k >= 0 && mtz(q)[k] > 0; }
    if (!/^(li|fn|op)_/.test(b.type)) return val0.call(this, b, i); const v = k => this.v(b, k, i), l = () => Fn.li(fld(b, 'L'));
    switch (b.type) {
      case 'li_it': { const q = l(), k = Fn.pos(v('I'), q.length); return k < 0 ? '' : q[k]; } case 'li_pos': { const x = v('V'); return l().findIndex(y => Fn.igual(x, y)) + 1; } case 'li_tam': return l().length; case 'li_tem': { const x = v('V'); return l().some(y => Fn.igual(x, y)); } case 'li_tudo': { const q = l().map(txt_); return q.join(q.length && q.every(s => s.length === 1) ? '' : ' '); }
      case 'op_let': { const s = [...this.tv(b, 'V', i)], k = Fn.pos(v('I'), s.length); return k < 0 ? '' : s[k]; } case 'op_tam': return [...this.tv(b, 'V', i)].length; case 'op_con': return this.tv(b, 'V', i).toLowerCase().includes(this.tv(b, 'T', i).toLowerCase());
      case 'fn_arg': return this.R.at?.pil?.at(-1)?.a[b.extraState?.a] ?? 0; case 'fn_val': return Fn.valor(b, i);
    } return 0;
  };
  Palco.faz = function* (b, i, th) {
    if (/^np_/.test(b.type)) { const q = this.placa(); if (!q) return; const h = c => parseInt(String(c || '#000000').slice(1), 16) || 0, n = k => lim(Math.round(this.nv(b, k, i)), 0, 255); if (b.type === 'np_px') q.rgb(+fld(b, 'I') - 1, h(fld(b, 'C'))); else q.rgb(-1, b.type === 'np_c' ? h(fld(b, 'C')) : b.type === 'np_rgb' ? n('R') << 16 | n('G') << 8 | n('B') : 0); return; }
    if (/^pl_/.test(b.type)) { const q = this.placa(), k = led(b, i); if (!q || k < 0) return; const m = mtz(q); m[k] = b.type === 'pl_liga' ? 255 : b.type === 'pl_desl' ? 0 : m[k] ? 0 : 255; q.tela(m); return; }
    if (!/^(li|fn)_/.test(b.type)) { yield* faz0.call(this, b, i, th); return; } const R = this.R, id = fld(b, 'L'), v = k => this.v(b, k, i), l = () => Fn.li(id);
    switch (b.type) {
      case 'fn_cha': yield* Fn.chama(b, i, th); return; case 'fn_ret': { if (!th.pil?.length) return; const x = v('V'); th.pil.at(-1).v = x; throw VOLTA; }
      case 'li_add': { const x = v('V'); if (l().length < 20000) l().push(x); return; } case 'li_clr': l().length = 0; return; case 'li_del': { const q = l(), k = Fn.pos(v('I'), q.length); if (k >= 0) q.splice(k, 1); return; }
      case 'li_ins': { const x = v('V'), q = l(), k = Fn.pos(v('I'), q.length, 1); if (k >= 0) q.splice(k, 0, x); return; } case 'li_tro': { const q = l(), k = Fn.pos(v('I'), q.length), x = v('V'); if (k >= 0) q[k] = x; return; }
      case 'li_ord': { const q = l(), o = fld(b, 'O'); if (o === 's') for (let k = q.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [q[k], q[j]] = [q[j], q[k]]; } else { q.sort((a, z) => temNum(a) && temNum(z) ? num_(a) - num_(z) : txt_(a).localeCompare(txt_(z), 'pt-BR', { sensitivity: 'base', numeric: true })); if (o === 'd') q.reverse(); } return; }
      case 'li_mos': if (!(R.lmon ??= []).includes(id)) R.lmon.push(id); return; case 'li_esc': R.lmon = (R.lmon || []).filter(x => x !== id); return;
    }
  };
  Palco.define = function () { const ja = this.feito; def0.call(this); if (!ja) Fn.define(); };
  Palco.caixa = function (...a) { const c = cx0.apply(this, a); c.contents = c.contents.map(q => q.name === 'Listas' ? { kind: 'category', name: 'Listas', colour: CATP.Listas, custom: 'PLIS' } : q); c.contents.push({ kind: 'category', name: 'Funções', colour: CATP['Funções'], custom: 'PFUN' }); return c; };
  Palco.blocos = function (f) { bl0.call(this, f); if (this.ws && !this.ws.fn_) { const w = this.ws; w.fn_ = 1; w.registerToolboxCategoryCallback('PLIS', w => Fn.gaveta(w, 'l')); w.registerToolboxCategoryCallback('PFUN', w => Fn.gaveta(w, 'f')); w.registerButtonCallback('lsNova', () => Fn.abreLista()); w.registerButtonCallback('fnNova', () => Fn.abreFun()); } };
}
