// Usage: node demo/shoot.mjs OUT_DIR [R2_UIVK_FILE]  (headless Chromium via playwright-core)
import { chromium } from 'playwright-core';
import { readdirSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';

const base = `${homedir()}/.cache/ms-playwright`;
const shell = readdirSync(base).filter((d) => d.startsWith('chromium_headless_shell-')).sort().pop();
const executablePath = `${base}/${shell}/chrome-headless-shell-linux64/chrome-headless-shell`;
const out = process.argv[2];
const page0 = new URL('./index.html', import.meta.url).href;
const SPEND = 'secret-extended-key-main1qqqqqqqqqqqqqq8n3zjjmvhhr854uy3qhpda3ml34haf0x388z5r7h4st4kpsf6qysqws3xh6qmha7gna72fs2n4clnc9zgyd22s658f65pex4exe56qjk5pqj9vfdq7dfdhjc2rs9jdwq0zl99uwycyrxzp86705rk687spn44e2uhm7h0hsagfvkk4n7n6nfer6u57v9cac84t7nl2zth0xpyfeg0w2p2wv2yn6jn923aaz0vdaml07l60ahapk6efchyxwysrvjs87qvlj';

const browser = await chromium.launch({ executablePath });
const errors = [];
async function shot(name, { dark = false, width = 820, act }) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 2 });
  page.on('pageerror', (e) => errors.push(`${name}: ${e.message}`));
  page.on('console', (m) => m.type() === 'error' && errors.push(`${name}: ${m.text()}`));
  await page.goto(page0 + (dark ? '#dark' : ''));
  if (act) await act(page);
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${out}/${name}.png`, fullPage: true });
  await page.close();
}
const example = (p) => p.getByText('Try an example').click();
await shot('empty-light', {});
await shot('example-light', { act: example });
await shot('example-dark', { dark: true, act: example });
await shot('spending-key-dark', { dark: true, act: (p) => p.fill('#vk-input', SPEND) });
const R2 = readFileSync(process.argv[3] ?? '/dev/null', 'utf8').trim();
if (R2) await shot('uivk-r2-light', { act: (p) => p.fill('#vk-input', R2) });
await shot('example-mobile-dark', { dark: true, width: 390, act: example });
await browser.close();
console.log(errors.length ? errors.join('\n') : 'no page errors');
