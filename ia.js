// Inteligência artificial do Palco: câmera (mãos, rosto, objetos), voz e a IA treinada pela turma.
// Tudo o que é imagem é calculado no próprio computador; nenhuma foto é guardada nem enviada.
'use strict';
const IAV = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.35', IAM = 'https://storage.googleapis.com/mediapipe-models/';
const GES = [['aberta', 'Open_Palm'], ['fechada', 'Closed_Fist'], ['com o polegar para cima', 'Thumb_Up'], ['com o polegar para baixo', 'Thumb_Down'], ['em V (paz)', 'Victory'], ['apontando para cima', 'Pointing_Up'], ['de qualquer jeito', '*']];
const ROS = [['aparecendo', 've'], ['sorrindo', 'sor'], ['com a boca aberta', 'boc'], ['de olhos fechados', 'olh'], ['com as sobrancelhas levantadas', 'sob']];
const COCO = { person: 'pessoa', bicycle: 'bicicleta', car: 'carro', motorcycle: 'moto', airplane: 'avião', bus: 'ônibus', train: 'trem', truck: 'caminhão', boat: 'barco', 'traffic light': 'semáforo', 'fire hydrant': 'hidrante', 'stop sign': 'placa de pare', 'parking meter': 'parquímetro', bench: 'banco', bird: 'pássaro', cat: 'gato', dog: 'cachorro', horse: 'cavalo', sheep: 'ovelha', cow: 'vaca', elephant: 'elefante', bear: 'urso', zebra: 'zebra', giraffe: 'girafa', backpack: 'mochila', umbrella: 'guarda-chuva', handbag: 'bolsa', tie: 'gravata', suitcase: 'mala', frisbee: 'frisbee', skis: 'esquis', snowboard: 'snowboard', 'sports ball': 'bola', kite: 'pipa', 'baseball bat': 'taco', 'baseball glove': 'luva de beisebol', skateboard: 'skate', surfboard: 'prancha', 'tennis racket': 'raquete', bottle: 'garrafa', 'wine glass': 'taça', cup: 'copo', fork: 'garfo', knife: 'faca', spoon: 'colher', bowl: 'tigela', banana: 'banana', apple: 'maçã', sandwich: 'sanduíche', orange: 'laranja', broccoli: 'brócolis', carrot: 'cenoura', 'hot dog': 'cachorro-quente', pizza: 'pizza', donut: 'rosquinha', cake: 'bolo', chair: 'cadeira', couch: 'sofá', 'potted plant': 'planta', bed: 'cama', 'dining table': 'mesa', toilet: 'vaso sanitário', tv: 'televisão', laptop: 'notebook', mouse: 'mouse', remote: 'controle remoto', keyboard: 'teclado', 'cell phone': 'celular', microwave: 'micro-ondas', oven: 'forno', toaster: 'torradeira', sink: 'pia', refrigerator: 'geladeira', book: 'livro', clock: 'relógio', vase: 'vaso', scissors: 'tesoura', 'teddy bear': 'ursinho', 'hair drier': 'secador', toothbrush: 'escova de dentes' };
const ICAT = 'Inteligência artificial', XY_ = [['x', 'x'], ['y', 'y']];
const PBIA = {
  ia_qmao: [ICAT, 'quando a mão ficar %1 %2 %3', [D('G', GES), 0, { k: 'DO', s: 1 }], 'h'], ia_mao: [ICAT, 'a mão está %1 ?', [D('G', GES)], 'b'], ia_dedos: [ICAT, 'dedos levantados', [], 'n'], ia_pos: [ICAT, 'posição %1 da %2', [D('E', XY_), D('P', [['ponta do indicador', '8'], ['ponta do polegar', '4'], ['palma da mão', '9']])], 'n'],
  ia_qros: [ICAT, 'quando o rosto ficar %1 %2 %3', [D('G', ROS), 0, { k: 'DO', s: 1 }], 'h'], ia_ros: [ICAT, 'o rosto está %1 ?', [D('G', ROS)], 'b'], ia_rpos: [ICAT, '%1 do rosto', [D('E', [['posição x', 'x'], ['posição y', 'y'], ['inclinação', 'i'], ['tamanho', 't']])], 'n'],
  ia_obj: [ICAT, 'a câmera vê %1 ?', [D('O', Object.entries(COCO).map(([k, v]) => [v, k]).sort((a, z) => a[0].localeCompare(z[0], 'pt')))], 'b'], ia_objs: [ICAT, 'objetos que a câmera vê', [], 't'],
  ia_qcls: [ICAT, 'quando minha IA vir %1 %2 %3', [D('C', () => IA.nomes()), 0, { k: 'DO', s: 1 }], 'h'], ia_ecls: [ICAT, 'minha IA vê %1 ?', [D('C', () => IA.nomes())], 'b'], ia_cls: [ICAT, 'o que minha IA vê', [], 't'], ia_cer: [ICAT, 'certeza da minha IA (%)', [], 'n'],
  ia_qouv: [ICAT, 'quando ouvir %1 %2 %3', [{ k: 'M', t: 'olá' }, 0, { k: 'DO', s: 1 }], 'h'], ia_ouv: [ICAT, 'ouvir uma frase e esperar', [], 's'], ia_dito: [ICAT, 'o que foi ouvido', [], 't'], ia_fala: [ICAT, 'falar em voz alta %1', [E_('V', 'Olá, turma!')], 's'],
  ia_cam: [ICAT, '%1 a câmera no palco', [D('Q', [['mostrar', 'm'], ['esconder', 'e'], ['desligar', 'd']])], 's']
};
PBIA.ia_cer[1] = 'certeza da minha IA em %%'; Object.assign(PB, PBIA); for (const k in PBIA) TIPB.add(k);
const IAUSA = { mao: /"ia_(qmao|mao|dedos|pos)"/, ros: /"ia_(qros|ros|rpos)"/, obj: /"ia_objs?"/, emb: /"ia_(qcls|ecls|cls|cer)"/ }, IAMOD = {
  mao: ['GestureRecognizer', 'gesture_recognizer/gesture_recognizer/float16/1/gesture_recognizer.task', { numHands: 2 }], ros: ['FaceLandmarker', 'face_landmarker/face_landmarker/float16/1/face_landmarker.task', { numFaces: 1, outputFaceBlendshapes: true }],
  obj: ['ObjectDetector', 'object_detector/efficientdet_lite0/float16/1/efficientdet_lite0.tflite', { scoreThreshold: .45, maxResults: 8 }], emb: ['ImageEmbedder', 'image_embedder/mobilenet_v3_small/float32/1/mobilenet_v3_small.tflite', {}] };
const semAc = s => String(s ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const IA = {
  mod: null, tar: {}, cam: null, usa: new Set(), v: {}, mostra: true, N: 256, EX: 36, CL: 8, // exemplos por classe e classes por projeto
  diz(t, ruim) { const e = $('iast'); e.hidden = !t; e.textContent = t || ''; e.classList.toggle('ruim', !!ruim); },
  // ---------- câmera e modelos ----------
  async liga_(us) { // liga a câmera e carrega só os modelos pedidos
    const vez = this.vez = {}; this.usa = new Set(us); this.v = {}; const ok = () => this.vez === vez;
    if (!navigator.mediaDevices?.getUserMedia) throw Error('Este navegador não deixa usar a câmera. Abra o simulador no Chrome ou no Edge.');
    if (us.length && !(this.gl ??= !!document.createElement('canvas').getContext('webgl2'))) throw Error('Este computador está com a aceleração gráfica (WebGL) desligada, e a inteligência artificial precisa dela. Ligue nas configurações do navegador, em Sistema.');
    if (!this.cam) {
      this.diz('Permita o uso da câmera no aviso do navegador.'); let id = ''; try { id = localStorage.getItem('bancada-camera') || ''; } catch { } const q = { width: { ideal: 640 }, height: { ideal: 480 } }, pede = x => navigator.mediaDevices.getUserMedia({ video: x }); let s;
      try { s = await pede(id ? { ...q, deviceId: { exact: id } } : { ...q, facingMode: 'user' }); } catch (e) { if (id && e.name !== 'NotAllowedError') s = await pede(q); else throw e; }
      const tira = () => s.getTracks().forEach(t => t.stop()); if (!ok()) { tira(); return; } const vd = Object.assign(document.createElement('video'), { muted: true, playsInline: true, srcObject: s }); try { await vd.play(); } catch (e) { tira(); throw e; } if (!ok()) { tira(); return; } this.cam = vd;
    }
    for (const k of us) if (!this.tar[k]) { this.diz('Carregando a inteligência artificial. Na primeira vez pode demorar um pouco.'); await this.cria(k, this.semGPU ? 'CPU' : 'GPU'); if (!ok()) return; }
    this.diz(''); this.olha(vez);
  },
  async cria(k, del) {
    this.mod ??= await import(IAV + '/vision_bundle.mjs').catch(e => { this.err = 'baixar: ' + e; throw Error('modelo'); }); this.arqs ??= await this.mod.FilesetResolver.forVisionTasks(IAV + '/wasm').catch(e => { this.err = 'baixar: ' + e; throw Error('modelo'); }); const [cl, mo, op] = IAMOD[k], faz = d => this.mod[cl].createFromOptions(this.arqs, { baseOptions: { modelAssetPath: IAM + mo, delegate: d }, runningMode: 'VIDEO', ...op });
    try { this.tar[k] = await faz(del); } catch (e) { this.err = (this.err || '') + ' | ' + del + ': ' + (e?.message || e); console.error(e); if (del === 'CPU') throw Error('modelo'); this.semGPU = true; try { this.tar[k] = await faz('CPU'); } catch (x) { this.err += ' | CPU: ' + (x?.message || x); throw Error('modelo'); } }
  },
  desliga() { this.vez = null; clearTimeout(this.tm); this.cam?.srcObject?.getTracks().forEach(t => t.stop()); this.cam = null; this.v = {}; this.usa = new Set(); this.diz(''); },
  explica(e) {
    const m = { NotAllowedError: 'A câmera está bloqueada. Clique no cadeado ao lado do endereço, permita a câmera e comece de novo.', NotFoundError: 'Não achei nenhuma câmera neste computador.', NotReadableError: 'A câmera está sendo usada por outro programa. Feche o outro programa e comece de novo.' }[e.name] || (e.message === 'modelo' ? 'Não consegui baixar a inteligência artificial. Confira a internet. Na escola, a rede pode estar bloqueando cdn.jsdelivr.net ou storage.googleapis.com.' : e.message); console.error(e);
    return m + (e.name === 'NotAllowedError' && self !== top ? ' Dentro do Claude a câmera não funciona: use o site do simulador.' : '');
  },
  async olha(vez) { // um quadro de cada vez, com folga para o resto da página
    if (this.vez !== vez || !this.cam) return; const t0 = performance.now();
    if (this.cam.readyState >= 2 && !document.hidden) for (const k of this.usa) { const len = k === 'obj' ? 300 : k === 'emb' ? 120 : 0; if (t0 - (this.v['t' + k] || -1e9) < len) continue; try { this.le(k, performance.now()); this.v['t' + k] = t0; this.falhas = 0; } catch (e) { console.error(e); this.falhas = (this.falhas || 0) + 1; if (!this.semGPU) { this.semGPU = true; try { await this.cria(k, 'CPU'); } catch { } } else if (this.falhas > 5) { this.diz('A inteligência artificial parou de funcionar neste computador. Recarregue a página.', true); return; } } }
    if (this.vez !== vez) return; this.tm = setTimeout(() => this.olha(vez), Math.max(25, Math.min(250, performance.now() - t0)));
  },
  pt(l) { const a = this.cam.videoWidth || 640, h = this.cam.videoHeight || 480, k = Math.max(480 / a, 360 / h); return [(.5 - l.x) * a * k, (.5 - l.y) * h * k]; }, // ponto da imagem (espelhada) no palco
  suave(a, b) { return a && a.length === b.length && Math.hypot(a[0][0] - b[0][0], a[0][1] - b[0][1]) < 90 ? b.map((p, i) => [a[i][0] * .45 + p[0] * .55, a[i][1] * .45 + p[1] * .55]) : b; },
  le(k, t) {
    const v = this.v, T_ = this.tar[k], c = this.cam;
    if (k === 'mao') { const r = T_.recognizeForVideo(c, t), m = r.landmarks.map(l => l.map(p => this.pt(p))); v.maos = m.map((l, i) => this.suave(v.maos?.[i], l)); v.ges = r.gestures.map(g => g[0]?.categoryName || 'None'); v.ded = m.reduce((s, l) => s + this.dedos(l), 0); }
    else if (k === 'ros') { const r = T_.detectForVideo(c, t), l = r.faceLandmarks[0]; if (!l) { v.ros = null; return; } const p = this.suave(v.ros?.p, [1, 33, 263, 234, 454, 61, 291, 13, 14].map(i => this.pt(l[i]))), b = Object.fromEntries((r.faceBlendshapes[0]?.categories || []).map(q => [q.categoryName, q.score])), md = (a, z) => ((b[a] || 0) + (b[z] || 0)) / 2; v.ros = { p, sor: md('mouthSmileLeft', 'mouthSmileRight') > .45, boc: (b.jawOpen || 0) > .3, olh: md('eyeBlinkLeft', 'eyeBlinkRight') > .5, sob: (b.browInnerUp || 0) > .5, ve: true }; }
    else if (k === 'obj') v.obj = T_.detectForVideo(c, t).detections.map(d => ({ n: d.categories[0].categoryName, b: d.boundingBox }));
    else { v.vet = this.reduz(T_.embedForVideo(c, t).embeddings[0].floatEmbedding); v.nv = (v.nv || 0) + 1; this.classifica(); }
  },
  dedos(l) { const d = (a, b) => Math.hypot(l[a][0] - l[b][0], l[a][1] - l[b][1]); return [[8, 6], [12, 10], [16, 14], [20, 18]].filter(([p, m]) => d(p, 0) > d(m, 0) * 1.12).length + (d(4, 17) > d(3, 17) * 1.12 ? 1 : 0); },
  // ---------- a IA treinada pela turma: compara a imagem com os exemplos gravados ----------
  reduz(f) { const o = new Float32Array(this.N); for (let i = 0; i < f.length; i++) { const h = Math.imul(i + 1, 2654435761) >>> 0; o[h % this.N] += (h & 0x40000000 ? 1 : -1) * f[i]; } const n = Math.hypot(...o) || 1; return o.map(x => x / n); },
  guardaV(v) { const m = Math.max(...v.map(Math.abs)) || 1; return btoa(String.fromCharCode(...Int8Array.from(v, x => Math.round(x / m * 127)).map(x => x).reduce((a, x) => (a.push(x & 255), a), []))); },
  abreV(s) { let o = this.mem?.get(s); if (o) return o; const b = atob(s); o = new Float32Array(this.N); for (let i = 0; i < this.N; i++) { const x = b.charCodeAt(i); o[i] = x > 127 ? x - 256 : x; } const n = Math.hypot(...o) || 1; o = o.map(x => x / n); (this.mem ??= new Map()).set(s, o); return o; },
  cls() { return P.palco.ia?.c || []; }, nomes() { const l = this.cls().map(c => [c.n, c.id]); return l.length ? l : [['(treine primeiro)', '-']]; },
  classifica() {
    const v = this.v, L = this.cls().filter(c => c.e.length); if (L.length < 2) { v.cls = null; v.pr = {}; return; } const s = []; for (const c of L) for (const e of c.e) { const o = this.abreV(e); let p = 0; for (let i = 0; i < this.N; i++) p += o[i] * v.vet[i]; s.push([c.id, p]); }
    s.sort((a, z) => z[1] - a[1]); const q = s.slice(0, Math.max(3, Math.min(9, ...L.map(c => c.e.length)))), w = {}; let t = 0; for (const [id, p] of q) { const x = Math.exp((p - q[0][1]) * 25); w[id] = (w[id] || 0) + x; t += x; }
    const pr = {}; for (const c of L) pr[c.id] = (v.pr?.[c.id] ?? 1 / L.length) * .6 + (w[c.id] || 0) / t * .4; v.pr = pr; const m = L.reduce((a, c) => pr[c.id] > pr[a.id] ? c : a); v.cls = m.id;
  },
  limpa(j) { const ids = new Set(), c = (Array.isArray(j?.c) ? j.c : []).slice(0, this.CL).filter(c => c && /^\w{1,16}$/.test(c.id) && !ids.has(c.id) && ids.add(c.id)).map(c => ({ id: c.id, n: String(c.n || 'Classe').slice(0, 24), e: (Array.isArray(c.e) ? c.e : []).filter(e => typeof e === 'string' && e.length === Math.ceil(this.N / 3) * 4 && /^[\w+/]+=*$/.test(e)).slice(0, this.EX) })); return c.length ? { c } : null; },
  // ---------- voz ----------
  ouve(R) { // um só ouvido, religado enquanto o programa precisar
    const C = window.SpeechRecognition || window.webkitSpeechRecognition; if (!C) { this.diz('Este navegador não entende a voz. Abra o simulador no Chrome ou no Edge.', true); return false; } if (this.ouvido) return true;
    const o = this.ouvido = new C(); o.lang = 'pt-BR'; o.continuous = true; o.interimResults = false; o.onstart = () => { if (this.ouvido === o && !this.cam_) this.diz('🎤 Ouvindo…'); };
    o.onresult = e => { if (this.ouvido !== o || !R.vivo || this.falando || performance.now() < (this.surdo || 0)) return; for (let k = e.resultIndex; k < e.results.length; k++) if (e.results[k].isFinal) this.escutou(R, e.results[k][0].transcript.trim()); };
    o.onerror = e => { if (this.ouvido !== o) return; const m = { 'not-allowed': 'O microfone está bloqueado. Clique no cadeado ao lado do endereço, permita o microfone e comece de novo.', 'service-not-allowed': 'O reconhecimento de voz está bloqueado neste navegador. Use o Chrome ou o Edge, no site do simulador.', 'audio-capture': 'Não achei nenhum microfone neste computador.', network: 'O reconhecimento de voz precisa de internet.', 'language-not-supported': 'Este navegador não reconhece a voz em português.' }[e.error]; if (m) { this.ouvido = null; this.semVoz = true; this.diz(m, true); } };
    o.onend = () => { if (this.ouvido === o && R.vivo) setTimeout(() => { if (this.ouvido === o && R.vivo) try { o.start(); } catch { } }, 250); }; try { o.start(); } catch { } return true;
  },
  escutou(R, s) { if (!s) return; R.dito = s; R.ndito = (R.ndito || 0) + 1; this.diz('🎤 Ouvi: ' + s); const f = ` ${semAc(s)} `; Palco.dispara(b => { const q = b.type === 'ia_qouv' && semAc(fld(b, 'M')); return !!q && f.includes(` ${q} `); }); },
  cala() { const o = this.ouvido; this.ouvido = null; try { o?.abort(); } catch { } },
  // ---------- ligação com o programa do palco ----------
  comeca(R) { // devolve true quando o programa precisa esperar a câmera
    const s = JSON.stringify(P.palco.per.map(c => c.b)); this.mostra = true; this.semVoz = false; this.falando = false; this.surdo = 0; this.um = this.ur = null; this.diz(''); this.hat = /"ia_q/.test(s); if (/"ia_qouv"/.test(s)) this.ouve(R); const us = Object.keys(IAUSA).filter(k => IAUSA[k].test(s)); if (!us.length && !/"ia_cam"/.test(s)) return false;
    this.cam_ = true; this.ok = false; this.liga_(us).then(() => { this.ok = true; this.cam_ = false; if (us.includes('emb') && R.vivo && this.cls().filter(c => c.e.length).length < 2) this.diz('Sua IA ainda não foi treinada. Clique em “Treinar minha IA”, embaixo dos cenários.', true); }, e => { this.cam_ = false; if (!R.vivo) return; this.desliga(); this.diz(this.explica(e), true); this.ok = true; }); return true;
  },
  para() { const e = $('iast'), r = e.classList.contains('ruim') && e.textContent; this.cala(); this.falando = false; window.speechSynthesis?.cancel(); this.desliga(); if (r) this.diz(r, true); },
  passo(R) { if (!this.hat) return; for (const i of R.inst) for (const b of Palco.tops(i)) if (/^ia_q(mao|ros|cls)$/.test(b.type)) { const k = b.id + '|' + i.m.id + R.inst.indexOf(i), v = this.val(b, i); if (v && !R.ql.get(k)) Palco.dispara(x => x === b, i, false); R.ql.set(k, v); } },
  val(b) {
    const v = this.v, f = k => fld(b, k), r1 = x => Math.round(x * 10) / 10;
    switch (b.type) {
      case 'ia_qmao': case 'ia_mao': return f('G') === '*' ? !!v.maos?.length : !!v.ges?.includes(f('G')); case 'ia_dedos': return v.ded || 0; case 'ia_pos': { const p = (v.maos?.[0] || this.um)?.[+f('P')]; if (v.maos?.[0]) this.um = v.maos[0]; return p ? r1(p[f('E') === 'x' ? 0 : 1]) : 0; }
      case 'ia_qros': case 'ia_ros': return !!v.ros?.[f('G')]; case 'ia_rpos': { const p = (v.ros || this.ur)?.p; if (v.ros) this.ur = v.ros; if (!p) return 0; const q = f('E'); return q === 'x' ? r1(p[0][0]) : q === 'y' ? r1(p[0][1]) : q === 't' ? Math.round(Math.hypot(p[3][0] - p[4][0], p[3][1] - p[4][1])) : Math.round(-Math.atan2(p[1][1] - p[2][1], p[1][0] - p[2][0]) * 180 / Math.PI); }
      case 'ia_obj': return !!v.obj?.some(o => o.n === f('O')); case 'ia_objs': return [...new Set((v.obj || []).map(o => COCO[o.n] || o.n))].join(', ') || 'nada';
      case 'ia_qcls': case 'ia_ecls': return v.cls === f('C') && v.pr[v.cls] > .6; case 'ia_cls': return this.cls().find(c => c.id === v.cls)?.n || (this.cls().filter(c => c.e.length).length < 2 ? 'ainda não fui treinada' : ''); case 'ia_cer': return Math.round((v.pr?.[v.cls] || 0) * 100);
      case 'ia_dito': return Palco.R?.dito || '';
    } return 0;
  },
  *faz(b, i) {
    const R = Palco.R;
    if (b.type === 'ia_cam') { const q = fld(b, 'Q'); if (q === 'd') { this.desliga(); return; } this.mostra = q === 'm'; if (!this.cam && !this.cam_ && !$('iast').classList.contains('ruim')) { const s = JSON.stringify(P.palco.per.map(c => c.b)); let ok = false; this.liga_(Object.keys(IAUSA).filter(k => IAUSA[k].test(s))).catch(e => this.diz(this.explica(e), true)).finally(() => ok = true); while (!ok) yield; } return; }
    if (b.type === 'ia_ouv') { const era = !!this.ouvido, n = R.ndito || 0, t = R.t; if (this.semVoz || !this.ouve(R)) { yield; return; } while ((R.ndito || 0) === n && R.t - t < 12 && !this.semVoz) yield; if ((R.ndito || 0) === n) R.dito = ''; if (!era) this.cala(); return; }
    if (b.type === 'ia_fala') { const s = Palco.tv(b, 'V', i).slice(0, 300), S = window.speechSynthesis; if (!s.trim() || !S) return; while (this.falando) yield; const u = new SpeechSynthesisUtterance(s), t = R.t; let fim = false; u.lang = 'pt-BR'; const V = S.getVoices(), z = V.find(v => /^pt[-_]BR/i.test(v.lang)) || V.find(v => /^pt/i.test(v.lang)); if (z) u.voice = z; u.onend = u.onerror = () => fim = true; this.falando = true; if (!mudo) S.speak(u); else fim = true; while (!fim && R.t - t < 3 + s.length * .14) yield; this.falando = false; this.surdo = performance.now() + 500; }
  },
  fundo(g) { const c = this.cam; if (!c || !this.mostra || !Palco.R || c.readyState < 2) return; const a = c.videoWidth, h = c.videoHeight, k = Math.max(480 / a, 360 / h); g.save(); g.translate(240, 180); g.scale(-1, 1); g.drawImage(c, -a * k / 2, -h * k / 2, a * k, h * k); g.restore(); },
  pontos(g) { // mostra o que a IA está vendo
    if (!this.cam || !this.mostra || !Palco.R) return; const v = this.v, q = p => [240 + p[0], 180 - p[1]]; g.lineWidth = 2;
    for (const m of v.maos || []) { g.strokeStyle = '#35e07a'; g.beginPath(); for (const l of [[0, 1, 2, 3, 4], [0, 5, 6, 7, 8], [5, 9, 10, 11, 12], [9, 13, 14, 15, 16], [13, 17, 18, 19, 20], [0, 17]]) l.forEach((n, j) => g[j ? 'lineTo' : 'moveTo'](...q(m[n]))); g.stroke(); g.fillStyle = '#1456c4'; for (const p of m) { g.beginPath(); g.arc(...q(p), 3, 0, 7); g.fill(); } }
    if (v.ros) { g.fillStyle = '#35e07a'; for (const p of v.ros.p) { g.beginPath(); g.arc(...q(p), 3, 0, 7); g.fill(); } }
    for (const o of v.obj || []) { const W = this.cam.videoWidth, H = this.cam.videoHeight, a = q(this.pt({ x: (o.b.originX + o.b.width) / W, y: o.b.originY / H })), z = q(this.pt({ x: o.b.originX / W, y: (o.b.originY + o.b.height) / H })), n = COCO[o.n] || o.n; g.strokeStyle = '#ffb020'; g.strokeRect(a[0], a[1], z[0] - a[0], z[1] - a[1]); g.font = '600 13px Barlow, sans-serif'; const w = g.measureText(n).width + 10, y = lim(a[1] - 18, 0, 340), x = lim(a[0], 0, 480 - w); g.fillStyle = '#ffb020'; g.fillRect(x, y, w, 18); g.fillStyle = '#17181a'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(n, x + 5, y + 9.5); }
  },
  // ---------- janela de treino ----------
  async treina() {
    if (sim) para(); Palco.solta(); if (!this.cls().length) P.palco.ia = { c: [{ id: 'c' + uid(), n: 'Nada', e: [] }, { id: 'c' + uid(), n: 'Classe 1', e: [] }] }; this.pintaT(); $('iam').textContent = 'Ligando a câmera…'; $('dtr').showModal(); const um = this.dt = {};
    const q = () => { if (this.dt !== um) return; requestAnimationFrame(q); const c = this.cam, g = $('iav').getContext('2d'); if (c?.readyState >= 2) { const a = c.videoWidth, h = c.videoHeight, k = Math.max(480 / a, 360 / h); g.save(); g.translate(240, 180); g.scale(-1, 1); g.drawImage(c, -a * k / 2, -h * k / 2, a * k, h * k); g.restore(); } for (const c of this.cls()) { const e = $('iac').querySelector(`[data-c="${c.id}"] progress`), p = Math.round((this.v.pr?.[c.id] || 0) * 100); if (e && e.value !== p) { e.value = p; e.nextElementSibling.textContent = p + '%'; } } };
    try { await this.liga_(['emb']); if (this.dt !== um) { return; } this.dica(); q(); const l = (await navigator.mediaDevices.enumerateDevices()).filter(d => d.kind === 'videoinput'), at = this.cam?.srcObject.getVideoTracks()[0].getSettings().deviceId; $('iacs').innerHTML = l.map((d, i) => `<option value="${esc(d.deviceId)}"${d.deviceId === at ? ' selected' : ''}>${esc(d.label || 'Câmera ' + (i + 1))}</option>`).join(''); $('iacl').hidden = l.length < 2; }
    catch (e) { if (this.dt !== um) return; this.desliga(); $('iam').textContent = this.explica(e); }
  },
  dica(t) { const L = this.cls(), f = L.filter(c => !c.e.length); $('iam').textContent = t || (L.length < 2 ? 'Crie pelo menos duas classes.' : f.length ? `Mostre para a câmera o que é “${f[0].n}” e clique em Gravar.` : 'Pronto! Mostre as coisas para a câmera e veja as barras. Se a IA errar, grave mais exemplos.'); },
  pintaT() { $('iac').innerHTML = this.cls().map(c => `<div data-c="${c.id}"><input value="${esc(c.n)}" maxlength="24" aria-label="Nome da classe"><span class="q">${c.e.length} exemplos</span><button type="button" class="pri" data-a="g"${c.e.length >= this.EX ? ' disabled' : ''}>Gravar</button><button type="button" data-a="z"${c.e.length ? '' : ' disabled'}>Limpar</button><button type="button" data-a="x" aria-label="Apagar a classe ${esc(c.n)}">✕</button><progress max="100" value="0"></progress><b>0%</b></div>`).join(''); $('ian').disabled = this.cls().length >= this.CL; },
  async grava(c) {
    if (this.gr) return; if (!this.cam || !this.tar.emb) { this.dica('A câmera ainda não está ligada.'); return; } const um = this.dt; this.gr = true; $('iac').classList.add('oc'); const d = ms => new Promise(r => setTimeout(r, ms)), vivo = () => this.dt === um && this.cls().includes(c); antes(1);
    for (let k = 2; k && vivo(); k--) { this.dica(`Prepare “${c.n}”… ${k}`); await d(800); } for (let k = 0; k < 12 && vivo() && c.e.length < this.EX; k++) { const n = this.v.nv; for (let j = 0; j < 60 && this.v.nv === n && vivo(); j++) await d(40); if (!vivo() || !this.v.vet || this.v.nv === n) break; c.e.push(this.guardaV(this.v.vet)); this.dica(`Gravando “${c.n}”: ${k + 1} de 12. Mova um pouco.`); const q = $('iac').querySelector(`[data-c="${c.id}"] .q`); if (q) q.textContent = c.e.length + ' exemplos'; await d(120); }
    this.gr = false; $('iac').classList.remove('oc'); guarda(); if (this.dt === um) { this.pintaT(); this.dica(); }
  },
  liga() {
    $('iatr').onclick = () => this.treina(); $('dtr').addEventListener('close', () => { this.dt = null; this.desliga(); guarda(); Palco.blocos(true); });
    $('ian').onclick = () => { antes(1); const l = (P.palco.ia ??= { c: [] }).c; l.push({ id: 'c' + uid(), n: 'Classe ' + (l.length), e: [] }); this.pintaT(); this.dica(); guarda(); $('iac').lastElementChild.querySelector('input').select(); };
    $('iac').onclick = e => { const a = e.target.closest('[data-a]')?.dataset.a; if (!a || this.gr) return; const c = this.cls().find(c => c.id === e.target.closest('[data-c]').dataset.c); if (a === 'g') { this.grava(c); return; } antes(1); if (a === 'z') c.e = []; else P.palco.ia.c = this.cls().filter(x => x !== c); this.v.pr = {}; this.pintaT(); this.dica(); guarda(); };
    $('iac').onchange = e => { const c = this.cls().find(c => c.id === e.target.closest('[data-c]')?.dataset.c); if (c && e.target.matches('input')) { c.n = e.target.value.trim().slice(0, 24) || 'Classe'; e.target.value = c.n; this.dica(); guarda(); } };
    $('iacs').onchange = async e => { try { localStorage.setItem('bancada-camera', e.target.value); } catch { } this.desliga(); try { await this.liga_(['emb']); this.dica(); } catch (x) { $('iam').textContent = this.explica(x); } };
  }
};
