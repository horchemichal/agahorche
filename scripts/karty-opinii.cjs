#!/usr/bin/env node
/**
 * Karty opinii jako obrazki WebP (public/opinie-karty/<id>.webp) — pilotaz 3.12.2026.
 *
 * Rysuje w Chromium DOKLADNIE te sama karte, ktora strona pokazuje tekstem
 * (components/marketing/testimonials-marquee.tsx, wariant "kompakt"), z tych
 * samych danych (data/testimonials.ts) i tym samym krojem (public/fonts).
 * Slowa opinii nie sa zmieniane. Rozmiar karty: 230 x 201 px, plik 3x.
 *
 * NIE odpala sie przy buildzie (obraz buildu nie ma Chromium). Po dopisaniu
 * opinii uruchom recznie z katalogu repo i zacommituj nowe pliki + dopisz id
 * do KARTY_OBRAZKI w testimonials-marquee.tsx:
 *   mkdir -p /tmp/karty && docker run --rm -v "$PWD":/repo -v /tmp/karty:/work -w /repo node:22-alpine sh -c \
 *     "apk add --no-cache chromium libwebp-tools >/dev/null && cd /work && npm i --silent playwright-core && cd /repo && NODE_PATH=/work/node_modules node scripts/karty-opinii.cjs"
 */
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const { chromium } = require("playwright-core");

const REPO = path.resolve(__dirname, "..");
const OUT = path.join(REPO, "public/opinie-karty");
const src = fs.readFileSync(path.join(REPO, "data/testimonials.ts"), "utf8");
const od = src.indexOf("= [", src.indexOf("export const TESTIMONIALS")) + 2;
const T = eval("(" + src.slice(od, src.lastIndexOf("]") + 1) + ")");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const initials = (n) => n.split(/\s+/).map((p) => p[0]).filter(Boolean).slice(0, 2).join("").toUpperCase();
const font = (w, sub) =>
  "data:font/woff2;base64," + fs.readFileSync(path.join(REPO, `public/fonts/dm-sans-${sub}-${w}.woff2`)).toString("base64");
const css = fs.readFileSync(path.join(REPO, "app/globals.css"), "utf8");
const faces = [...css.matchAll(/@font-face\s*{[^}]*}/g)]
  .map((m) => m[0].replace(/url\("\/fonts\/dm-sans-(latin(?:-ext)?)-(\d+)\.woff2"\)/, (_, s, w) => `url("${font(w, s)}")`))
  .join("\n");
const star =
  '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3.5l2.6 5.6 6 .7-4.5 4.1 1.2 6-5.3-3-5.3 3 1.2-6-4.5-4.1 6-.7z"/></svg>';
const card = (t) =>
  `<figure id="k-${t.id}"><div class="stars">${star.repeat(t.ratingOutOf5 || 0)}</div><blockquote>&ldquo;${esc(t.quote)}&rdquo;</blockquote><figcaption><span class="av">${initials(t.authorName)}</span><span class="nm">${esc(t.authorName)}${t.authorCityLabel ? ", " + esc(t.authorCityLabel) : ""}</span></figcaption></figure>`;
// Te same wartosci co klasy Tailwinda karty + reguly .tmx-kompakt (MARQUEE_CSS).
const html = `<!doctype html><html lang="pl"><head><meta charset="utf-8"><style>${faces}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;border:0 solid}
html{font-size:16px;line-height:1.5}
body{background:transparent;color:#201e19;font-family:"DM Sans",sans-serif;-webkit-font-smoothing:antialiased;padding:20px;display:flex;flex-wrap:wrap;gap:20px;align-items:flex-start}
svg{display:block}
figure{display:flex;flex-direction:column;flex-shrink:0;width:230px;min-height:201px;padding:.9rem;border-radius:1.5rem;border:1px solid #e7e3db;background:#fff}
.stars{display:flex;gap:2px;color:#00973d}
blockquote{margin-top:.5rem;font-size:.8125rem;line-height:1.625;color:#4a453b;display:-webkit-box;-webkit-line-clamp:5;-webkit-box-orient:vertical;overflow:hidden}
figcaption{margin-top:.6rem;display:flex;align-items:center;gap:.625rem}
.av{display:flex;height:2rem;width:2rem;flex-shrink:0;align-items:center;justify-content:center;border-radius:9999px;background:#e9f7ef;font-size:.75rem;line-height:1rem;font-weight:600;color:#007e33}
.nm{font-size:.875rem;line-height:1.25rem;font-weight:500;color:#201e19}
</style></head><body>${T.map(card).join("")}</body></html>`;

(async () => {
  const exe = ["/usr/bin/chromium", "/usr/bin/chromium-browser"].find((p) => fs.existsSync(p));
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || exe, args: ["--no-sandbox"] });
  const p = await b.newPage({ viewport: { width: 1100, height: 900 }, deviceScaleFactor: 3 });
  await p.setContent(html);
  await p.evaluate(() => document.fonts.ready);
  fs.mkdirSync(OUT, { recursive: true });
  for (const t of T) {
    const el = p.locator("#k-" + t.id);
    const box = await el.boundingBox();
    const png = path.join(OUT, t.id + ".png");
    await el.screenshot({ path: png, omitBackground: true });
    execFileSync("cwebp", ["-quiet", "-lossless", "-z", "9", png, "-o", path.join(OUT, t.id + ".webp")]);
    fs.unlinkSync(png);
    console.log(t.id, Math.round(box.width) + "x" + Math.round(box.height), fs.statSync(path.join(OUT, t.id + ".webp")).size);
  }
  await b.close();
})();
