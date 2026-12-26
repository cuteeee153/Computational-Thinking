// 產生影片封面：把 cover.html（原圖＋三顆浮標）截成 1280×720 的 cover.png
// 用法：node cover/build-cover.mjs
import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
import path from 'node:path';
const dir = path.dirname(new URL(import.meta.url).pathname);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
await p.goto('file://' + dir + '/cover.html');
await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
await p.screenshot({ path: dir + '/cover.png' });
await b.close();
console.log('封面 → ' + dir + '/cover.png');
