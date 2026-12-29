import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { appStoreId, docs, home, site } from "./content.mjs";

const out = "dist";
const langs = { en: { prefix: "", html: "en" }, zh: { prefix: "/zh-hans", html: "zh-Hans" } };
const paths = { home: "", support: "/support", privacy: "/privacy" };

const contact = process.env.CONTACT_EMAIL;
if (!contact && process.env.VERCEL) throw new Error("Set CONTACT_EMAIL: the App Store needs a way to reach support.");
const contactLink = contact ? `<a href="mailto:${contact}">${contact}</a>` : "<mark>[contact email]</mark>";

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const url = (lang, page) => langs[lang].prefix + paths[page] || "/";
const absolute = (lang, page) => site + url(lang, page);
const paragraphs = (list) => list.map((p) => `<p>${esc(p).replace("CONTACT", contactLink)}</p>`).join("\n");

function layout(lang, page, { title, description, body, script = "" }) {
  const t = home[lang];
  const other = lang === "en" ? "zh" : "en";
  const link = (p, label) => `<a href="${url(lang, p)}"${p === page ? ' aria-current="page"' : ""}>${label}</a>`;
  return `<!doctype html>
<html lang="${langs[lang].html}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${absolute(lang, page)}">
  <link rel="alternate" hreflang="en" href="${absolute("en", page)}">
  <link rel="alternate" hreflang="zh-Hans" href="${absolute("zh", page)}">
  <link rel="alternate" hreflang="x-default" href="${absolute("en", page)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${absolute(lang, page)}">
  <meta property="og:type" content="website">
  <meta property="og:image" content="${site}/og-${lang}.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="theme-color" content="#0a4244">${appStoreId ? `\n  <meta name="apple-itunes-app" content="app-id=${appStoreId}">` : ""}
  <link rel="icon" type="image/png" href="/icon.png">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="stylesheet" href="/styles.css">${script}
  <script>window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };</script>
  <script defer src="/_vercel/insights/script.js"></script>
</head>
<body class="${page === "home" ? "is-home" : "is-doc"}">
  <a class="skip" href="#content">${t.skip}</a>
  <header class="top">
    <a class="brand" href="${url(lang, "home")}" aria-label="${t.homeLabel}"><img src="/icon.png" width="36" height="36" alt="">Clean Your Drive</a>
    <nav aria-label="${t.navLabel}">${link("support", t.navSupport)} ${link("privacy", t.navPrivacy)} <a href="${url(other, page)}" lang="${langs[other].html}" hreflang="${langs[other].html}">${t.other}</a></nav>
  </header>
${body}
  <footer class="foot">
    <p>Clean Your Drive</p>
    <p>${link("support", t.navSupport)} ${link("privacy", t.navPrivacy)} <a href="https://www.taotao.au/?lang=${lang}">${t.more}</a></p>
  </footer>
</body>
</html>
`;
}

const files = [
  [".DS_Store", "6 KB", true],
  ["._IMG_4098.JPG", "4 KB", true],
  ["._IMG_4099.JPG", "4 KB", true],
  ["._IMG_4100.JPG", "4 KB", true],
  ["IMG_4102.JPG", "5.2 MB", false],
  ["IMG_4103.JPG", "4.8 MB", false],
  ["MVI_4104.MP4", "212 MB", false],
];

function homePage(lang) {
  const t = home[lang], d = t.demo;
  const panel = (name, alt, height) =>
    `<img class="panel" src="/panel-${name}-${lang}.png" width="420" height="${height}" alt="${esc(alt)}" loading="lazy">`;
  const rows = files.map(([name, size, junk]) =>
    `<li${junk ? ' class="junk"' : ""}><div><span>${name}</span><span>${size}</span></div></li>`).join("\n          ");
  const get = appStoreId
    ? `<a class="get" href="https://apps.apple.com/app/id${appStoreId}">${t.get}</a>`
    : `<p class="soon">${t.soon}</p>`;
  const kinds = t.kinds.map(([name, what, ticked], i) =>
    `<tr><th scope="row">${esc(name)}</th><td>${esc(what)}</td><td class="${i < 2 ? "yes" : "no"}" data-label="${t.kindsHead[2]}">${ticked}</td></tr>`).join("\n          ");
  return layout(lang, "home", {
    title: t.title, description: t.description, script: `\n  <script defer src="/demo.js"></script>`,
    body: `  <main id="content">
    <section class="hero">
      <div class="copy">
        <h1>${esc(t.h1)}</h1>
        <p class="lede">${esc(t.lede)}</p>
        ${get}
        <p class="fine">${esc(t.fine)}</p>
      </div>
      <figure class="card" id="demo" data-dirty="${esc(d.dirty)}" data-done="${esc(d.done)}" data-clean="${esc(d.clean)}" data-undo="${esc(d.undo)}">
        <figcaption><strong>${d.title}</strong><span>${d.caption}</span></figcaption>
        <ul>
          ${rows}
        </ul>
        <div class="act"><p role="status">${esc(d.dirty)}</p><button type="button" hidden>${esc(d.clean)}</button></div>
      </figure>
    </section>
    <section class="pair">
      <div><h2>${esc(t.reviewTitle)}</h2>${paragraphs(t.review)}</div>
      ${panel("review", t.panelAlt, lang === "en" ? 558 : 543)}
    </section>
    <section class="kinds">
      <h2>${esc(t.kindsTitle)}</h2>
      <table>
        <thead><tr>${t.kindsHead.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead>
        <tbody>
          ${kinds}
        </tbody>
      </table>
    </section>
    <section class="pair flip">
      <div><h2>${esc(t.autoTitle)}</h2>${paragraphs(t.auto)}</div>
      ${panel("auto", t.autoAlt, 282)}
    </section>
    <section class="private"><h2>${esc(t.privateTitle)}</h2>${paragraphs(t.private)}</section>
  </main>`,
  });
}

const sections = (list) => list.map((s) => `<h3>${esc(s.title)}</h3>\n${paragraphs(s.body)}`).join("\n");

function supportPage(lang) {
  const t = home[lang], d = docs[lang];
  return layout(lang, "support", {
    title: t.supportShort, description: t.supportDescription,
    body: `  <main id="content" class="doc">
    <h1>${t.supportTitle}</h1>
    ${paragraphs([d.contact])}
    <p class="note">${d.requirement}</p>
    <h2>${d.howTitle}</h2>
    <ol>${d.how.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
    <h2>${d.faqTitle}</h2>
    ${sections(d.faq)}
  </main>`,
  });
}

function privacyPage(lang) {
  const t = home[lang], d = docs[lang];
  return layout(lang, "privacy", {
    title: t.privacyShort, description: t.privacyDescription,
    body: `  <main id="content" class="doc">
    <h1>${d.privacyTitle}</h1>
    <p class="note">${d.privacyUpdated}</p>
    ${sections(d.privacy)}
  </main>`,
  });
}

rmSync(out, { recursive: true, force: true });
cpSync("static", out, { recursive: true });
const urls = [];
for (const lang of Object.keys(langs)) {
  for (const [page, render] of Object.entries({ home: homePage, support: supportPage, privacy: privacyPage })) {
    const file = join(out, langs[lang].prefix, paths[page], "index.html");
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, render(lang));
    urls.push(absolute(lang, page));
  }
}
writeFileSync(join(out, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
writeFileSync(join(out, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc></url>`).join("\n")}
</urlset>
`);
console.log(`${urls.length} pages${contact ? "" : ", no CONTACT_EMAIL set"}`);
