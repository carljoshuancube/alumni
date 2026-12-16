// Small tagged-template JSX replacement (htm-style syntax) for React.createElement.
import {createElement} from 'react';

const cache = new WeakMap();
const PH = '\u0000';
const ALIAS = {class: 'className', for: 'htmlFor', tabindex: 'tabIndex', autofocus: 'autoFocus'};
const trimText = t => t.replace(/^\s*\n\s*|\s*\n\s*$/g, '');

function parse(strings) {
  // join with placeholder markers: \0<index>\0
  let src = strings[0];
  for (let i = 1; i < strings.length; i++) src += PH + (i - 1) + PH + strings[i];
  let i = 0;
  const root = {children: []};
  const stack = [root];
  const top = () => stack[stack.length - 1];
  const readPH = () => { // at PH
    const end = src.indexOf(PH, i + 1);
    const n = +src.slice(i + 1, end);
    i = end + 1;
    return {ph: n};
  };
  const pushText = txt => {
    // split text on placeholders
    const parts = txt.split(PH);
    for (let k = 0; k < parts.length; k++) {
      if (k % 2) top().children.push({ph: +parts[k]});
      else { const t = trimText(parts[k]); if (t) top().children.push(t); }
    }
  };
  const ws = () => { while (i < src.length && /\s/.test(src[i])) i++; };
  while (i < src.length) {
    const lt = src.indexOf('<', i);
    if (lt === -1) { pushText(src.slice(i)); break; }
    if (lt > i) pushText(src.slice(i, lt));
    i = lt;
    if (src.startsWith('<!--', i)) { const e = src.indexOf('-->', i); i = e === -1 ? src.length : e + 3; continue; }
    if (src.startsWith('</', i)) { const e = src.indexOf('>', i); i = e + 1; if (stack.length > 1) stack.pop(); continue; }
    i++; // past <
    let tag;
    if (src[i] === PH) tag = readPH();
    else { const m = /^[^\s/>]+/.exec(src.slice(i)); tag = m[0]; i += tag.length; }
    const node = {tag, props: [], children: []};
    let selfClose = false;
    for (;;) {
      ws();
      if (src[i] === '>') { i++; break; }
      if (src[i] === '/' && src[i + 1] === '>') { i += 2; selfClose = true; break; }
      if (src.startsWith('...', i)) { i += 3; node.props.push({spread: readPH()}); continue; }
      const m = /^[^\s=/>]+/.exec(src.slice(i));
      if (!m) { i++; continue; }
      const name = m[0]; i += name.length;
      ws();
      if (src[i] !== '=') { node.props.push({name, val: true}); continue; }
      i++; ws();
      if (src[i] === '"' || src[i] === "'") {
        const q = src[i]; const e = src.indexOf(q, i + 1);
        const raw = src.slice(i + 1, e); i = e + 1;
        const parts = raw.split(PH);
        if (parts.length === 3 && parts[0] === '' && parts[2] === '') node.props.push({name, val: {ph: +parts[1]}});
        else if (parts.length === 1) node.props.push({name, val: raw});
        else node.props.push({name, val: {cat: parts.map((p, k) => k % 2 ? {ph: +p} : p)}});
      } else if (src[i] === PH) node.props.push({name, val: readPH()});
      else { const v = /^[^\s/>]+/.exec(src.slice(i))[0]; i += v.length; node.props.push({name, val: v}); }
    }
    top().children.push(node);
    if (!selfClose) stack.push(node);
  }
  return root.children;
}

function build(node, vals) {
  if (typeof node === 'string') return node;
  if ('ph' in node) return vals[node.ph];
  const type = typeof node.tag === 'string' ? node.tag : vals[node.tag.ph];
  let props = null;
  for (const p of node.props) {
    props = props || {};
    if (p.spread) { Object.assign(props, vals[p.spread.ph]); continue; }
    let v = p.val;
    if (v && typeof v === 'object') v = 'ph' in v ? vals[v.ph] : v.cat.map(x => typeof x === 'string' ? x : vals[x.ph]).join('');
    props[ALIAS[p.name] || p.name] = v;
  }
  return createElement(type, props, ...node.children.map(c => build(c, vals)));
}

export function html(strings, ...vals) {
  let tpl = cache.get(strings);
  if (!tpl) { tpl = parse(strings); cache.set(strings, tpl); }
  const out = tpl.map(n => build(n, vals));
  return out.length === 1 ? out[0] : out;
}
