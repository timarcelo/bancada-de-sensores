// Compilador do Arduino dentro do navegador: avr-gcc-wasm, do projeto edrys-labs (GPL-3.0), https://github.com/edrys-labs/avr-gcc-wasm
// Roda separado da página (Web Worker) para a tela não travar.
const BIB = 'https://edrys-labs.github.io/avr-gcc-wasm/v1/compiler.js';
let carga; const bib = () => carga ??= import(BIB).catch(e => { carga = null; throw e; });
onmessage = async ({ data: { id, codigo } }) => {
  let m; try { m = await bib(); if (codigo === undefined) { await m.preload(); postMessage({ id, ok: true }); return; } const r = await m.compile('uno', { files: [{ name: 'programa.ino', content: codigo }] }); postMessage({ id, hex: r.hex }); }
  catch (e) { const c = m && e instanceof m.CompileError; postMessage({ id, erro: c ? 'codigo' : 'rede', log: String(c ? e.log : e?.message || e) }); }
};
