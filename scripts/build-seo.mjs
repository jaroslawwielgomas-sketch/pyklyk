// Run after changing shared FAQ/gallery content: node scripts/build-seo.mjs
// Uses the same renderers as the browser so the checked-in HTML stays in sync.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import vm from 'node:vm';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = path => readFileSync(resolve(root, path), 'utf8');
const document = { readyState: 'loading', currentScript: { src: '/shared/app.js' }, addEventListener() {} };
const context = vm.createContext({ window: {}, document, console });
vm.runInContext(read('shared/content.js'), context);
vm.runInContext(read('shared/app.js'), context);
const { PL, PYKLYK } = context.window;
let source = read('index.html');
function section(start, end, content) {
  const a = source.indexOf(start), b = source.indexOf(end, a + start.length);
  if (a < 0 || b < 0) throw new Error(`Missing HTML boundary: ${start}`);
  source = source.slice(0, a + start.length) + '\n' + content + source.slice(b);
}
const faq = { innerHTML: '' };
PL.renderFaq(faq);
section('<div class="faq__list">', '\n  </div>\n</section>', faq.innerHTML.replaceAll(' data-reveal', '') + '</div>');
const schema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: PYKLYK.faq.map(f => ({
    '@type': 'Question', name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a }
  }))
};
source = source.replace(/(<script type="application\/ld\+json" id="faq-schema">)[\s\S]*?(<\/script>)/,
  (_, start, end) => start + JSON.stringify(schema, null, 2).replace(/</g, '\\u003c') + end);
// Both boundaries are on dedicated lines; nested gallery divs stay untouched.
section('<div class="gallery-content" data-render="gallery">', '\n  </div>\n</section>', PL.galleryMarkup() + '</div>');
writeFileSync(resolve(root, 'index.html'), source);
console.log(`Built ${PYKLYK.faq.length} FAQ answers and ${PYKLYK.images.gallery.length} gallery images.`);
