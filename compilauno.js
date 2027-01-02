// Compilador do Arduino dentro do navegador: avr-gcc-wasm, do projeto edrys-labs (GPL-3.0), https://github.com/edrys-labs/avr-gcc-wasm
// Usa a cópia da pasta compilador; se ela faltar, ou faltar uma biblioteca, usa o site original. Roda em um Web Worker para a tela não travar.
const LOCAIS = [new URL('compilador/compiler.js', self.location.href).href, 'https://edrys-labs.github.io/avr-gcc-wasm/v1/compiler.js'];
const carga = {}, bib = u => carga[u] ??= import(u).catch(e => { delete carga[u]; throw e; });
onmessage = async ({ data: { id, codigo } }) => {
  let falha;
  for (const u of LOCAIS) {
    let m;
    try { m = await bib(u); if (codigo === undefined) { await m.preload(); postMessage({ id, ok: true, de: u }); return; } const r = await m.compile('uno', { files: [{ name: 'programa.ino', content: codigo }] }); postMessage({ id, hex: r.hex, de: u }); return; }
    catch (e) { if (m && e instanceof m.CompileError) { postMessage({ id, erro: 'codigo', log: String(e.log), de: u }); return; } falha = e; }
  }
  postMessage({ id, erro: 'rede', log: String(falha?.message || falha) });
};
