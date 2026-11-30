// Builds dist/index.html, the single-file builder app: src/index.html with src/modular/*.js and the Manifold
// geometry library (glue + wasm as base64) inlined, so the page needs nothing but three.js from the CDN.
// KERNEL=stub swaps the real geometry kernel for src/modular/kernel-stub.js (plain boxes), for UI work.
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const exists = f => fs.existsSync(path.join(root, f));
const safe = js => js.replace(/<\/script/gi, '<\\/script');     // inlined code must not close its own <script>
fs.mkdirSync(path.join(root, 'dist'), { recursive: true });

function fill(tpl, marker, text, required) {
  if (!tpl.includes(marker)) { if (required) throw new Error('template is missing the ' + marker + ' marker'); return tpl; }
  return tpl.split(marker).join(text);
}

{
  const stub = process.env.KERNEL === 'stub' || !exists('src/modular/kernel.js');
  let html = read('src/index.html');
  html = fill(html, '/*__CATALOG__*/', safe(read('src/modular/catalog.js')), true);
  html = fill(html, '/*__LAYOUT__*/', safe(read('src/modular/layout.js')), true);
  html = fill(html, '/*__EDITOR__*/', exists('src/modular/editor.js') ? safe(read('src/modular/editor.js')) : '');
  html = fill(html, '/*__KERNEL__*/', safe(read(stub ? 'src/modular/kernel-stub.js' : 'src/modular/kernel.js')), true);
  if (stub) {
    html = fill(html, '/*__MANIFOLD_GLUE__*/', '');
    html = fill(html, '"__MANIFOLD_WASM_B64__"', '""');
  } else {
    // Manifold ships as an ES module plus a .wasm file. Inline both: the glue goes into a <script type="module">
    // (its default export becomes window.ManifoldModule) and the wasm travels as base64, so the page needs no fetch.
    const dir = path.dirname(require.resolve('manifold-3d/manifold.js'));
    const glue = fs.readFileSync(path.join(dir, 'manifold.js'), 'utf8');
    if (!/export default Module;?\s*$/.test(glue)) throw new Error('unexpected manifold.js: no trailing default export');
    html = fill(html, '/*__MANIFOLD_GLUE__*/', safe(glue.replace(/export default Module;?\s*$/, 'window.ManifoldModule = Module;')), true);
    // only the quoted marker is replaced, so code may name the global without it being swapped out too
    html = fill(html, '"__MANIFOLD_WASM_B64__"', '"' + fs.readFileSync(path.join(dir, 'manifold.wasm')).toString('base64') + '"', true);
  }
  fs.writeFileSync(path.join(root, 'dist/index.html'), html);
  console.log('wrote dist/index.html (' + (html.length / 1024).toFixed(0) + ' KB' + (stub ? ', STUB kernel' : '') + ')');
}
