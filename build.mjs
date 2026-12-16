import {build} from '/opt/npm-tools/node_modules/esbuild/lib/main.js';
import {compile} from '/opt/npm-tools/node_modules/tailwindcss/dist/lib.mjs';
import fs from 'node:fs';
import path from 'node:path';

const dir = path.dirname(new URL(import.meta.url).pathname);
const r = await build({
  entryPoints: [dir + '/src/app.js'], bundle: true, minify: true, format: 'iife', write: false,
  define: {'process.env.NODE_ENV': '"production"'}, nodePaths: ['/opt/npm-tools/node_modules'], target: 'es2020', legalComments: 'none'
});
let js = r.outputFiles[0].text.replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');

const twDir = '/opt/npm-tools/node_modules/tailwindcss';
const c = await compile('@import "tailwindcss";', {
  base: dir,
  loadStylesheet: async (id, base) => {
    const p = id === 'tailwindcss' ? twDir + '/index.css' : id.startsWith('tailwindcss/') ? twDir + '/' + id.slice(12) : path.resolve(base, id);
    return {path: p, base: path.dirname(p), content: fs.readFileSync(p, 'utf8')};
  }
});
const appSrc = fs.readFileSync(dir + '/src/app.js', 'utf8');
const cands = new Set(appSrc.split(/[\s"'`]+/).filter(Boolean));
const css = c.build([...cands]).replace(/<\/style/gi, '');

let t = fs.readFileSync(dir + '/src/template.html', 'utf8');
t = t.replace('/*__TW__*/', () => css).replace('/*__APP__*/', () => js);
fs.writeFileSync(dir + '/dist/index.html', t);
console.log('js', js.length, 'css', css.length, 'html', t.length);
