const { chromium } = require('playwright');
const pages=['tencent','homi','ar-sephora','story-bricks','pocketpal'];
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 } }); const out={};
 for (const s of pages) { await p.goto('http://localhost:4321/'+s); await p.waitForTimeout(500);
  out[s] = await p.evaluate(() => [...document.querySelectorAll('[data-framer-component-type="RichTextContainer"]')].filter(e => e.innerText.trim().length>60 && e.getBoundingClientRect().width>=380).map(e => [...e.classList].find(c=>c.startsWith('framer-')&&c!=='framer-text')));
 }
 require('fs').writeFileSync('tx80.json', JSON.stringify(out)); console.log(JSON.stringify(out).length); await b.close(); })();
