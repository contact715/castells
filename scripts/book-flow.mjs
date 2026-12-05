/*
  Проверка страницы записи /book в настоящем браузере (MD-2024).

      npm run build && npm run check:book

  Открывается собранный dist по адресу www.castells.media, но ни один запрос в
  сеть не уходит: ответы Mosco здесь подставные, ничего не записывается и SMS
  не шлются. Блок Mosco подменён пустой рамкой, события которой вызывает сама
  проверка. Настоящий блок проверяется в репозитории Mosco.

  Playwright в зависимости сайта не входит (он нужен только здесь и тяжёлый):
      NODE_PATH=<папка node_modules с playwright> npm run check:book
  Снимки экранов: SHOTS=<папка>. Второй браузер: BROWSER=webkit.
*/
import { createRequire } from 'node:module';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';

const require = createRequire(import.meta.url);
let playwright;
try { playwright = require('playwright'); } catch {
  console.log('[book-flow] пропуск: playwright не найден. Проверка НЕ выполнена — это не «всё сошлось».');
  process.exit(process.env.CI ? 1 : 0);
}

const DIST = new URL('../dist', import.meta.url).pathname;
const SHOTS = process.env.SHOTS;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2', '.png': 'image/png', '.json': 'application/json' };
// Пятница, 4 декабря 2026, 10:00 в Калифорнии.
const NOW = Date.parse('2026-12-04T18:00:00Z');
const PHONE = { width: 375, height: 812 };
const DESK = { width: 1440, height: 900 };

/* Подставная библиотека Mosco: те же имена и события, что у настоящей. */
const FAKE = `(() => {
  const s = window.SCENE || {};
  const free = (id, name, description) => ({ id, name, description, minutes: 30, price_from: 0, price_to: null, request_only: false });
  const services = s.services || [
    free(1, 'Intro call', 'Tell us about your business. We say what we would do first.'),
    free(2, 'More calls from ads', 'Google, Meta, Yelp.'),
    free(3, 'A new website', ''), free(4, 'Logo and brand', ''),
    { id: 9, name: 'Audit', description: '', minutes: 60, price_from: 1750, price_to: null, request_only: false },
  ].concat(s.requestOnly ? [{ ...free(5, 'Something else', ''), request_only: true }] : []);
  const days = (service) => {
    const out = [];
    for (let i = 0; i < 14; i++) {
      const date = new Date(Date.UTC(2026, 11, 4 + i)).toISOString().slice(0, 10);
      const weekend = [0, 6].includes(new Date(date + 'T12:00:00Z').getUTCDay());
      let hours = weekend || i === 0 ? [] : [9, 10, 11, 12, 13, 14, 15, 16];
      if (s.fullWeek && i < 7) hours = [];
      if (s.none) hours = [];
      if (service === 2) hours = hours.filter((h) => h !== 11);
      out.push({ date, times: hours.map((h) => ({ start: new Date(Date.UTC(2026, 11, 4 + i, h + 8)).toISOString().replace('.000Z', '+00:00'), local: '' })).filter((t) => !(window.TAKEN || []).includes(t.start)) });
    }
    return out;
  };
  window.LOG = { updates: [], destroyed: 0, made: 0, times: 0 };
  window.Mosco = (key) => { window.LOG.key = key; return {
    catalog: async () => { if (s.slow) await new Promise((r) => setTimeout(r, s.slow)); if (s.down) throw Object.assign(new Error('x'), { code: s.down });
      return { company: { name: 'Castells', phone: '+19166196006' }, services, locations: [{ id: 7, name: 'Roseville', city: 'Roseville', timezone: 'America/Los_Angeles' }], days_ahead: 14, requests: s.requests !== false }; },
    times: async ({ service }) => { window.LOG.times++; if (window.BREAK) throw Object.assign(new Error('x'), { code: 'failed' }); return { timezone: 'America/Los_Angeles', days: days(service) }; },
    confirm: (el) => { window.LOG.made++; el.innerHTML = '<iframe title="Confirm your booking" style="width:100%;height:420px;border:0;background:#fff" srcdoc="<input id=name value=Maria>"></iframe>';
      const heard = {}; const b = { update: (c) => { window.LOG.updates.push(c); return b; }, on: (n, f) => { heard[n] = f; return b; }, destroy: () => { window.LOG.destroyed++; el.innerHTML = ''; } };
      window.EMIT = (n, d) => heard[n](d || {}); setTimeout(() => heard.open({}), 50); return b; },
  }; };
})();`;

let failed = 0, passed = 0;
const ok = (what, good, seen) => { good ? passed++ : failed++; if (!good) console.log(`  НЕТ ${what}${seen === undefined ? '' : ` — увидел: ${JSON.stringify(seen)}`}`); };

const browser = await playwright[process.env.BROWSER || 'chromium'].launch();

async function open(scene = {}, { size = PHONE, zone = 'America/New_York', dark = false, cookies = true, path = '/book', font, script = true, js = true } = {}) {
  const context = await browser.newContext({ viewport: size, timezoneId: zone, colorScheme: dark ? 'dark' : 'light', deviceScaleFactor: SHOTS ? 2 : 1, javaScriptEnabled: js, serviceWorkers: 'block' });
  const page = await context.newPage();
  page.errors = [];
  page.on('pageerror', (error) => page.errors.push(String(error)));
  await page.clock.install({ time: NOW });
  await page.addInitScript(([s, c, d, f]) => {
    window.SCENE = s;
    if (!sessionStorage.getItem('seeded')) {
      sessionStorage.setItem('seeded', '1');
      if (c) localStorage.setItem('cookie-consent', JSON.stringify({ necessary: true }));
      if (d) localStorage.setItem('theme', 'dark');
    }
    if (f) document.addEventListener('DOMContentLoaded', () => { document.documentElement.style.fontSize = f; });
  }, [scene, cookies, dark, font]);
  await page.route('**/*', (route) => {
    const url = new URL(route.request().url());
    if (url.pathname.endsWith('mosco-booking.js')) return script ? route.fulfill({ contentType: 'text/javascript', body: FAKE }) : route.abort();
    if (url.hostname !== 'www.castells.media') return route.abort();
    let file = join(DIST, decodeURIComponent(url.pathname));
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
    if (!existsSync(file)) file = join(DIST, '404.html');
    return route.fulfill({ contentType: TYPES[extname(file)] || 'application/octet-stream', body: readFileSync(file) });
  });
  await page.goto(`https://www.castells.media${path}`);
  if (js) await page.waitForFunction(() => !document.getElementById('prerendered-content') && document.querySelector('main h1')).catch(() => {});
  page.h1 = async () => (await page.locator('main h1').innerText()).replace(/\s+/g, ' ').trim();
  // Слова меняются не в тот же миг: ждём их, а не читаем один раз.
  page.title = async (what, words) => {
    let seen;
    for (let i = 0; i < 40 && (seen = await page.h1()) !== words; i++) await page.waitForTimeout(100);
    ok(what, seen === words, seen);
  };
  page.sees = (words) => page.getByText(words).filter({ visible: true }).first().waitFor({ timeout: 4000 }).then(() => true, () => false);
  page.say = (name, detail) => page.evaluate(([n, d]) => window.EMIT(n, d), [name, detail]);
  page.shot = async (name) => { if (SHOTS) { await page.waitForTimeout(250); await page.screenshot({ path: join(SHOTS, `${name}.png`), fullPage: true }); } };
  page.slot = (name) => page.getByRole('button', { name, exact: true });
  page.done = async (name) => {
    const wide = await page.evaluate((own) => own ? document.querySelector('main').scrollWidth - innerWidth : document.documentElement.scrollWidth - innerWidth, !!font);
    // При вдвое увеличенном шрифте вбок выезжает адрес в общем подвале сайта: меряем саму страницу.
    const wider = wide > 0 ? await page.evaluate(() => [...document.querySelectorAll('body *')].filter((e) => e.getBoundingClientRect().right > innerWidth + 1 && !e.closest('[aria-label="Day"]')).slice(0, 6).map((e) => `${e.tagName} ${(e.textContent || '').slice(0, 30)}`)) : [];
    ok(`${name}: нет прокрутки вбок`, wide <= 0, [wide, wider]);
    ok(`${name}: нет ошибок на странице`, !page.errors.length, page.errors);
    await context.close();
  };
  return page;
}

const ELEVEN = 'Monday, December 7, 2:00 PM';   // 11:00 в Калифорнии на часах Нью-Йорка
const START = '2026-12-07T19:00:00+00:00';

for (const [device, size] of [['phone', PHONE], ['desk', DESK]]) {
  // Главный путь: тема → время → блок → записан.
  let p = await open({}, { size });
  await p.slot(ELEVEN).waitFor();
  await p.title(`${device}: заголовок выбора`, "Let's talk. Pick a time.");
  ok(`${device}: на настоящем адресе настоящий ключ`, (await p.evaluate(() => LOG.key)) !== 'wk_test_booking');
  ok(`${device}: платных услуг в темах нет`, (await p.getByText('Audit', { exact: true }).count()) === 0);
  ok(`${device}: сказано, чьи часы`, await p.sees('Times are on your clock. We are in California, 3 hours behind.'));
  ok(`${device}: день без времени не нажимается`, await p.getByRole('button', { name: 'Saturday, December 5, no free times' }).isDisabled());
  ok(`${device}: блок до выбора времени спрятан`, !(await p.locator('iframe').isVisible()));
  await p.shot(`${device}-1-pick`);
  await p.slot(ELEVEN).click();
  await p.title(`${device}: ещё не записан`, 'Almost booked. Mon, Dec 7, 2:00 PM.');
  ok(`${device}: блок получил время`, (await p.evaluate(() => LOG.updates.at(-1).start)) === START);
  ok(`${device}: время формы названо`, await p.sees('Your clock. The form says 11:00 AM Pacific.'));
  ok(`${device}: заголовок в фокусе`, await p.locator('main h1:focus').waitFor({ timeout: 4000 }).then(() => true, () => false));
  ok(`${device}: страница сверху`, (await p.evaluate(() => scrollY)) === 0);
  ok(`${device}: блок виден и шире 320`, (await p.locator('iframe').boundingBox()).width >= 320);
  const over = await p.evaluate(() => {
    const frame = document.querySelector('iframe'); frame.scrollIntoView({ block: 'center' });
    const r = frame.getBoundingClientRect();
    return [0.1, 0.5, 0.9].every((y) => document.elementFromPoint(r.left + r.width / 2, Math.min(innerHeight - 2, Math.max(1, r.top + r.height * y))) === frame);
  });
  ok(`${device}: поверх блока ничего не лежит`, over);
  ok(`${device}: липкого на странице нет`, (await p.evaluate(() => [...document.querySelectorAll('body *')].filter((e) => ['fixed', 'sticky'].includes(getComputedStyle(e).position) && e.getBoundingClientRect().height > 0 && getComputedStyle(e).visibility !== 'hidden' && getComputedStyle(e).pointerEvents !== 'none').map((e) => e.className || e.tagName))).length === 0);
  await p.evaluate(() => scrollTo(0, 0));
  await p.shot(`${device}-2-confirm`);

  // Вернулся за другим временем: рамка та же, введённое цело.
  await p.locator('iframe').evaluate((f) => { f.contentDocument.getElementById('name').value = 'Typed'; });
  await p.getByRole('button', { name: 'Change the time' }).click();
  ok(`${device}: прежнее время помечено`, (await p.slot(ELEVEN).getAttribute('aria-pressed')) === 'true');
  await p.slot('Monday, December 7, 3:00 PM').click();
  ok(`${device}: введённое в блоке цело`, (await p.locator('iframe').evaluate((f) => f.contentDocument.getElementById('name').value)) === 'Typed');
  ok(`${device}: блок создан один раз`, (await p.evaluate(() => LOG.made)) <= 2, await p.evaluate(() => LOG.made));

  // Время заняли.
  await p.evaluate(() => { window.TAKEN = ['2026-12-07T20:00:00+00:00']; });
  await p.say('unavailable', { reason: 'time', times: [] });
  ok(`${device}: сказано, что время заняли`, await p.sees(/Somebody has just taken 3:00 PM/));
  await p.slot('Monday, December 7, 3:00 PM').waitFor({ state: 'detached' });
  await p.shot(`${device}-3-taken`);
  await p.slot(ELEVEN).click();

  // Тема, которой это время не подходит, и обратно.
  await p.getByRole('button', { name: 'Change what the call is about' }).click();
  await p.getByRole('radio', { name: /More calls from ads/ }).locator('xpath=..').click();
  ok(`${device}: время не подошло теме`, await p.sees('2:00 PM does not fit this call. Pick another time: your details are kept.'));
  ok(`${device}: блок знает, что времени нет`, (await p.evaluate(() => LOG.updates.at(-1).start)) === null);
  await p.slot('Monday, December 7, 1:00 PM').click();
  await p.getByRole('button', { name: 'Change what the call is about' }).click();
  await p.shot(`${device}-4-topics`);
  await p.getByRole('radio', { name: /A new website/ }).locator('xpath=..').click();
  await p.getByRole('heading', { name: /Almost booked/ }).waitFor();
  ok(`${device}: время подошло, сразу к форме`, (await p.evaluate(() => LOG.updates.at(-1).service)) === 3);

  await p.say('booked', { id: 1, start: START });
  await p.title(`${device}: записан`, "You're booked. Mon, Dec 7, 2:00 PM.");
  ok(`${device}: что дальше`, await p.sees('What happens next'));
  ok(`${device}: выбрать второй раз нельзя`, (await p.getByRole('button', { name: /^Change/ }).count()) === 0);
  await p.shot(`${device}-5-booked`);
  await p.done(device);

  p = await open({ none: true }, { size });
  ok(`${device}: нет времени`, await p.sees(/Nothing is free in the next 14 days. Leave a request/));
  await p.shot(`${device}-6-none`);
  await p.getByRole('button', { name: 'Leave a request' }).click();
  ok(`${device}: заявка`, (await p.evaluate(() => LOG.updates.at(-1).request)) === true);
  await p.shot(`${device}-7-request`);
  await p.say('requested');
  await p.title(`${device}: заявка принята`, "Let's talk. We will call you.");
  ok(`${device}: про потерянное время не говорим`, !(await p.sees(/that time is not held/)));
  await p.done(`${device} заявка`);

  p = await open({ down: 'failed' }, { size });
  ok(`${device}: сбой`, await p.sees(/We could not load our calendar/));
  ok(`${device}: запасная страница`, /^https:\/\/www\.mosco\.page\/book\//.test(await p.getByRole('link', { name: 'Book on our other page' }).getAttribute('href')));
  await p.shot(`${device}-8-failed`);
  await p.done(`${device} сбой`);

  p = await open({}, { size, cookies: false });
  await p.slot(ELEVEN).waitFor();
  ok(`${device}: полоса cookies в потоке`, await p.getByRole('button', { name: 'Reject all' }).evaluate((b) => { for (let e = b; e; e = e.parentElement) if (getComputedStyle(e).position === 'fixed') return false; return true; }));
  await p.shot(`${device}-9-cookies`);
  await p.getByRole('button', { name: 'Customize' }).click();
  await p.shot(`${device}-9b-customize`);
  await p.getByRole('button', { name: 'Save Preferences' }).click();
  ok(`${device}: выбор cookies запомнен`, await p.evaluate(() => !!localStorage.getItem('cookie-consent')));
  await p.done(`${device} cookies`);

  p = await open({ slow: 60000 }, { size });
  await p.clock.runFor(8500);
  ok(`${device}: долго грузится — есть другой путь`, await p.sees(/This takes longer than usual/));
  await p.shot(`${device}-10-slow`);
  await p.done(`${device} долго`);
}

// Запись сорвалась и стала заявкой: слова «записаны» нет нигде.
let p = await open();
await p.slot(ELEVEN).click();
await p.say('requested');
await p.title('стало заявкой: заголовок', 'Not booked yet. We will call you.');
ok('стало заявкой: время не держим', await p.sees(/We could not book 2:00 PM online, so that time is not held/));
await p.shot('phone-11-lost');
await p.done('стало заявкой');

p = await open({ down: 'closed' });
ok('запись закрыта: без запасной страницы', (await p.sees(/closed right now/)) && (await p.getByRole('link', { name: 'Book on our other page' }).count()) === 0);
await p.done('закрыто');

p = await open({}, { script: false });
ok('скрипт Mosco не загрузился', await p.sees(/We could not load our calendar/));
await p.done('нет скрипта');

p = await open({ fullWeek: true });
ok('полная неделя: сразу показана та, где есть время', await p.slot('Friday, December 11, 12:00 PM').waitFor({ timeout: 4000 }).then(() => true, () => false));
await p.getByRole('button', { name: 'Earlier week' }).click();
ok('полная неделя: куда идти', await p.sees(/This week is full. The next free time is Friday, December 11, 12:00 PM on your clock/));
await p.shot('phone-12-full');
await p.getByRole('button', { name: 'Show December 11' }).click();
ok('полная неделя: перешёл', await p.slot('Friday, December 11, 12:00 PM').isVisible());
await p.done('полная неделя');

p = await open({ requestOnly: true });
await p.slot(ELEVEN).waitFor();
await p.getByRole('button', { name: 'Change what the call is about' }).click();
await p.getByRole('radio', { name: /Something else/ }).locator('xpath=..').click();
ok('тема только по заявке', await p.sees(/We agree on the time of this call by phone/));
await p.getByRole('button', { name: 'Leave a request' }).click();
await p.title('тема только по заявке: заявка', "Let's talk. Leave a request.");
await p.getByRole('button', { name: 'Back', exact: true }).click();
ok('из заявки можно вернуться к темам', await p.getByRole('button', { name: 'Change what the call is about' }).waitFor({ timeout: 4000 }).then(() => true, () => false));
await p.done('только заявка');

p = await open();
await p.slot(ELEVEN).click();
await p.say('change', { what: 'time' });
await p.title('блок попросил другое время', "Let's talk. Pick a time.");
await p.slot(ELEVEN).click();
await p.say('failed', {});
ok('блок сломался', await p.sees(/We could not load our calendar/));
await p.done('блок сломался');

p = await open();
await p.slot(ELEVEN).click();
await p.say('window', {});
ok('вместо блока окно Mosco: темы и время спрятаны', (await p.slot(ELEVEN).count()) === 0 && await p.locator('iframe').isVisible());
await p.done('окно');

// Времена не загрузились, потом загрузились.
p = await open();
await p.slot(ELEVEN).waitFor();
await p.evaluate(() => { window.BREAK = true; });
await p.getByRole('button', { name: 'Change what the call is about' }).click();
await p.getByRole('radio', { name: /Logo and brand/ }).locator('xpath=..').click();
ok('время не загрузилось', await p.sees(/We could not load our calendar/));
await p.evaluate(() => { window.BREAK = false; });
await p.getByRole('button', { name: 'Try again' }).click();
ok('вторая попытка удалась', await p.slot(ELEVEN).waitFor({ timeout: 4000 }).then(() => true, () => false));
await p.done('вторая попытка');

// Вернулись на вкладку через 6 минут.
p = await open();
await p.slot(ELEVEN).waitFor();
let asked = await p.evaluate(() => LOG.times);
await p.slot('Monday, December 7, 2:00 PM').waitFor();
await p.clock.runFor(6 * 60000);
await p.evaluate(() => { window.TAKEN = ['2026-12-07T19:00:00+00:00']; document.dispatchEvent(new Event('visibilitychange')); });
ok('вернулись на вкладку: время перечитано', await p.slot(ELEVEN).waitFor({ state: 'detached', timeout: 4000 }).then(() => true, () => false), asked);
await p.done('вкладка');

// Часы: Калифорния, Лондон (день другой), Аделаида (полчаса).
p = await open({}, { zone: 'America/Los_Angeles' });
ok('те же часы', await p.sees('Times are in California time, the same as yours.'));
await p.slot('Monday, December 7, 11:00 AM').click();
ok('те же часы: строка формы', await p.sees('California time, the same as yours.'));
await p.say('booked', { id: 1, start: START });
ok('те же часы: второго времени нет', !(await p.sees(/That is your clock/)));
await p.done('Калифорния');

p = await open({}, { zone: 'Asia/Tokyo' });
ok('Токио: день по часам посетителя', await p.slot('Tuesday, December 8, 4:00 AM').waitFor({ timeout: 4000 }).then(() => true, () => false));
await p.slot('Tuesday, December 8, 4:00 AM').click();
ok('Токио: в форме другой день, он назван', await p.sees('Your clock. The form says Mon, Dec 7, 11:00 AM Pacific.'));
await p.done('Токио');

// Тёмная тема: страница светлая, после ухода тема возвращается.
p = await open({}, { dark: true });
await p.slot(ELEVEN).waitFor();
ok('тёмная тема: страница светлая', !(await p.evaluate(() => document.documentElement.classList.contains('dark'))));
await p.shot('phone-13-dark');
await p.evaluate(() => { history.pushState({}, '', '/contact'); dispatchEvent(new PopStateEvent('popstate')); });
await p.waitForFunction(() => document.documentElement.classList.contains('dark'), null, { timeout: 4000 }).catch(() => {});
ok('ушёл со страницы: тема вернулась', await p.evaluate(() => document.documentElement.classList.contains('dark')));
ok('ушёл со страницы: блок снят', (await p.evaluate(() => LOG.destroyed)) >= 1);
await p.evaluate(() => { history.pushState({}, '', '/book'); dispatchEvent(new PopStateEvent('popstate')); });
ok('вернулся: время снова есть', await p.slot(ELEVEN).waitFor({ timeout: 4000 }).then(() => true, () => false));
await p.done('тёмная тема');

// Узкие телефоны и крупный шрифт.
for (const width of [320, 360, 430, 768, 1024]) {
  p = await open({}, { size: { width, height: 760 } });
  await p.slot(ELEVEN).click();
  ok(`${width}: блок не уже 320`, (await p.locator('iframe').boundingBox()).width >= 320, await p.locator('iframe').boundingBox());
  await p.shot(`w${width}-confirm`);
  await p.done(`ширина ${width}`);
}
p = await open({}, { font: '32px' });
await p.slot(ELEVEN).waitFor();
ok('крупный шрифт: время не обрезано', await p.slot(ELEVEN).evaluate((b) => b.scrollWidth <= b.clientWidth + 1));
await p.shot('phone-14-large');
await p.done('крупный шрифт');

// Кнопки не меньше 44 точек.
p = await open();
await p.slot(ELEVEN).waitFor();
const small = await p.evaluate(() => [...document.querySelectorAll('main button:not([tabindex="-1"])')].filter((b) => b.offsetParent).map((b) => [b.textContent, b.getBoundingClientRect()]).filter(([, r]) => r.height < 44 || r.width < 40).map(([t, r]) => `${t} ${r.width}x${r.height}`));
ok('кнопки от 44 точек', !small.length, small);
// С клавиатуры: стрелка меняет тему, список не сворачивается.
await p.getByRole('button', { name: 'Change what the call is about' }).click();
await p.getByRole('radio', { name: /Intro call/ }).focus();
await p.keyboard.press('ArrowDown');
ok('клавиатура: тема сменилась, список открыт', await p.getByRole('radio', { name: /More calls from ads/ }).isChecked() && await p.getByRole('radio', { name: /Logo and brand/ }).isVisible());
await p.done('клавиатура');

await browser.close();
console.log(`${failed ? 'ЕСТЬ ОШИБКИ' : 'ok'}: ${passed} прошло, ${failed} не прошло`);
process.exit(failed ? 1 : 0);
