import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { minify } from 'terser';
import CleanCSS from 'clean-css';
const root = path.resolve(import.meta.dirname, '..');
async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  return (await Promise.all(entries.filter(e => !['.git','node_modules','assets'].includes(e.name)).map(e => e.isDirectory() ? walk(path.join(dir,e.name)) : path.join(dir,e.name)))).flat();
}
const files = await walk(root);
const htmlFiles = files.filter(f => f.endsWith('.html'));
const generated = new Map();
for (const file of htmlFiles) {
  const html = await fs.readFile(file,'utf8');
  const output = await (async () => {
    const matches = [...html.matchAll(/\b(src|href)=(['"])([^'"?#]+\.(?:js|css))(?:\?[^'"#]*)?\2/g)];
    let result = html;
    for (const match of matches) {
      const url = match[3];
      if (/^(?:[a-z]+:)?\/\//i.test(url)) continue;
      const original = url.replace(/\.min\.(js|css)$/,'.$1');
      const source = path.resolve(original.startsWith('/') ? root : path.dirname(file), original.replace(/^\//,''));
      if (!source.startsWith(root + path.sep)) throw new Error('Invalid asset path');
      if (!generated.has(source)) {
        const input = await fs.readFile(source,'utf8');
        let code;
        if (source.endsWith('.js')) {
          code = (await minify(input,{compress:false,mangle:false,format:{comments:/^!/}})).code;
        } else {
          const css = new CleanCSS({level:0,rebase:false}).minify(input);
          if (css.errors.length) throw new Error(css.errors.join('\n'));
          code = css.styles;
        }
        await fs.writeFile(source.replace(/\.(js|css)$/,'.min.$1'),code+'\n');
        generated.set(source,createHash('sha256').update(code).digest('hex').slice(0,12));
        console.log(path.relative(root,source),Buffer.byteLength(input),'->',Buffer.byteLength(code));
      }
      const target = original.replace(/\.(js|css)$/,'.min.$1')+'?v='+generated.get(source);
      result = result.replace(match[0],match[1]+'='+match[2]+target+match[2]);
    }
    return result;
  })();
  await fs.writeFile(file,output);
}
