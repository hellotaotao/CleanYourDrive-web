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

function layout(lang, page, { title, description, hero, body, desk = "", script = "" }) {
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
  <meta name="theme-color" content="#eef1f0">${appStoreId ? `\n  <meta name="apple-itunes-app" content="app-id=${appStoreId}">` : ""}
  <link rel="icon" type="image/png" href="/icon.png">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="stylesheet" href="/styles.css">${script}
  <script>window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };</script>
  <script defer src="/_vercel/insights/script.js"></script>
</head>
<body class="${page === "home" ? "is-home" : "is-doc"}">
  <a class="skip" href="#content">${t.skip}</a>
  <div class="desk">
    <div class="mac">
      <header class="top">
        <a class="brand" href="${url(lang, "home")}" aria-label="${t.homeLabel}"><img src="/icon.png" width="30" height="30" alt="">Clean Your Drive</a>
        <nav aria-label="${t.navLabel}"><span class="pages">${link("support", t.navSupport)} ${link("privacy", t.navPrivacy)}</span> <a href="${url(other, page)}" lang="${langs[other].html}" hreflang="${langs[other].html}">${t.other}</a>${page === "home" ? `<span class="status" id="status">${driveGlyph}</span>` : ""}</nav>
      </header>
      <div id="content">${hero}</div>
    </div>${desk}
  </div>
  <main>${body}
  </main>
  <footer class="foot">
    <p>Clean Your Drive</p>
    <p>${link("support", t.navSupport)} ${link("privacy", t.navPrivacy)} <a href="https://www.taotao.au/?lang=${lang}">${t.more}</a></p>
  </footer>
</body>
</html>
`;
}

// The drives in the hero, with their sizes in GB. "deleted" is what deleted files still take, "hidden" how many hidden files cleaning removes; only exFAT and FAT drives have any.
const disks = [
  { id: "card", name: "Camera Card", free: 3.8, total: 64, deleted: 24.6, hidden: 4, art: [576, 600] },
  { id: "stick", name: "MUSIC", free: 38.2, total: 128, hidden: 36, art: [576, 888] },
  { id: "ssd", name: "Travel SSD", free: 664, total: 1000, art: [1170, 729] },
  { id: "dmg" },
];
// The Mac's own disk: listed last, without an eject button.
const macDisk = { id: "mac", name: "Macintosh HD", free: 187, total: 494 };
const size = (gb) => gb >= 1000 ? `${gb / 1000} TB` : `${gb} GB`;
const driveGlyph = `<svg viewBox="0 0 24 18" width="22" height="17" aria-hidden="true"><path d="M5.2 1.8h13.6l3.2 9.4v3.6a1.8 1.8 0 0 1-1.8 1.8H3.8A1.8 1.8 0 0 1 2 14.8v-3.6z M2.2 11h19.6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><circle cx="18.3" cy="13.8" r="1.1" fill="currentColor"/></svg>`;
const ejectGlyph = `<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M8 2.2 14.3 9.3a.5.5 0 0 1-.4.8H2.1a.5.5 0 0 1-.4-.8zM2.2 11.6h11.6a.6.6 0 0 1 .6.6v1.4a.6.6 0 0 1-.6.6H2.2a.6.6 0 0 1-.6-.6v-1.4a.6.6 0 0 1 .6-.6z" fill="currentColor"/></svg>`;
const gearGlyph = `<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><path d="M8.3 3.9L8.6 1.8L11.4 1.8L11.7 3.9L13.1 4.5L14.8 3.2L16.8 5.2L15.5 6.9L16.1 8.3L18.2 8.6L18.2 11.4L16.1 11.7L15.5 13.1L16.8 14.8L14.8 16.8L13.1 15.5L11.7 16.1L11.4 18.2L8.6 18.2L8.3 16.1L6.9 15.5L5.2 16.8L3.2 14.8L4.5 13.1L3.9 11.7L1.8 11.4L1.8 8.6L3.9 8.3L4.5 6.9L3.2 5.2L5.2 3.2L6.9 4.5z"/><circle cx="10" cy="10" r="2.7"/></g></svg>`;
const chevronGlyph = `<svg viewBox="0 0 10 16" width="8" height="13" aria-hidden="true"><path d="m2 2 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
// The Mac's arrow, with its tip at 2, 2.
const arrowGlyph = `<svg viewBox="0 0 24 34" width="32" height="45"><path d="M2 2v25l6-5.7 4 9.5 4.4-1.8-3.9-9.2h8.1z" fill="#000" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg>`;

const folderGlyph = `<svg viewBox="0 0 64 50" width="64" height="50" aria-hidden="true"><path d="M3 9a5 5 0 0 1 5-5h14l6 6h28a5 5 0 0 1 5 5v5H3z" fill="#4aa3dc"/><rect x="3" y="14" width="58" height="33" rx="5" fill="#74c0ef"/></svg>`;
const appGlyph = `<svg viewBox="0 0 64 50" width="64" height="50" aria-hidden="true"><rect x="9" y="2" width="46" height="46" rx="11" fill="#0b7d72"/><circle cx="32" cy="25" r="11" fill="none" stroke="#fff" stroke-width="4"/><circle cx="32" cy="25" r="3.5" fill="#ffb92e"/></svg>`;

/** What clicking a drive opens. Each drive has its own list, and only one of them shows. */
function finderWindow(lang) {
  const p = home[lang].panel;
  const photos = [1, 2, 3, 4].map((n) => `<li><img src="/photo-${n}.webp" width="800" height="600" alt="" loading="lazy">IMG_${4097 + n}.JPG</li>`).join("");
  const lists = Object.entries(p.files).map(([id, names]) =>
    `<ul data-files="${id}" hidden>${names.map((n, i) => `<li>${id === "dmg" && !i ? appGlyph : folderGlyph}${esc(n)}</li>`).join("")}</ul>`);
  return `<div class="finder" id="finder" role="dialog" aria-labelledby="finder-title" hidden>
          <p><button type="button" class="close" aria-label="${esc(p.close)}"></button><strong id="finder-title"></strong></p>
          <ul data-files="card" hidden>${photos}</ul>
          ${lists.join("\n          ")}
        </div>`;
}

/** Name, bar and numbers of a drive, as in the app: orange from 90%, red for deleted files, and no bar for disk images. */
function about(p, d, name, { ejects = false } = {}) {
  const used = d.total && 1 - d.free / d.total, percent = (share) => `${(share * 100).toFixed(1)}%`;
  const bar = d.total ? `<i class="usage${used >= .9 ? " full" : ""}"><i style="width:${percent(used - (d.deleted ?? 0) / d.total)}"></i>${d.deleted ? `<i class="junk" style="width:${percent(d.deleted / d.total)}"></i>` : ""}</i>` : "";
  const first = d.deleted
    ? `<button type="button" class="clean" title="${esc(p.cleanHint)}" aria-label="${esc(p.cleanName(name))}">${esc(p.clean)}</button><span class="amount">${esc(p.junk.replace("%@", size(d.deleted)))}</span><span class="cleaning">${esc(p.cleaning)}</span>`
    : d.hidden ? `<span class="cleaning">${esc(p.cleaning)}</span>` : `<span>${esc(d.id === "mac" ? p.thisMac : d.total ? "" : p.image)}</span>`;
  return `<div class="about">
                <p class="name"><strong>${esc(name)}</strong>${d.total ? `<span>${size(d.total)}</span>` : ""}${ejects ? `<button type="button" class="eject" title="${esc(p.eject(name))}" aria-label="${esc(p.eject(name))}">${ejectGlyph}</button>` : ""}</p>
                ${bar}
                <p class="numbers">${first}${d.total ? `<span class="free">${esc(p.free.replace("%@", size(d.free)))}</span>` : ""}</p>
              </div>`;
}
/** What the script needs to show a drive after it is cleaned. */
const numbers = (d) => d.total ? ` data-free="${d.free}" data-total="${d.total}" data-deleted="${d.deleted ?? 0}"` : "";

function livePanel(lang) {
  const p = home[lang].panel;
  const open = (d, name) => `<button type="button" class="volume" data-open="${d.id}" data-name="${esc(name)}" title="${esc(p.openHint)}" aria-label="${esc(p.open(name))}"><img src="/icon-${d.id}.webp" width="48" height="48" alt=""></button>`;
  const option = (kind, title, note) => `<label><span>${esc(title)}<small>${esc(note)}</small></span><input type="checkbox" role="switch" class="switch ${kind}"></label>`;
  const rows = disks.map((d) => {
    const name = d.name ?? p.imageName;
    return `<li data-disk="${d.id}" data-name="${esc(name)}" data-hidden="${d.hidden ?? 0}"${numbers(d)}><div class="fold">
            <div class="row">
              ${d.total ? `<button type="button" class="arrow" aria-expanded="false" aria-controls="options-${d.id}" title="${esc(p.optionsHint)}" aria-label="${esc(p.options(name))}">${chevronGlyph}</button>` : ""}
              ${open(d, name)}
              ${about(p, d, name, { ejects: true })}
            </div>${d.total ? `
            <div class="options" id="options-${d.id}" hidden>${option("auto", p.auto, d.hidden ? p.autoNoteHidden : p.autoNote)}${option("keep", p.keep, p.keepNote)}</div>` : ""}
          </div></li>`;
  }).join("\n          ");
  return `<div class="stage">
        <div class="panel" id="panel" role="group" aria-label="${esc(p.label)}" data-unplug="${esc(p.unplug)}" data-ejected="${esc(p.ejected)}" data-removed="${esc(p.removed)}" data-freed="${esc(p.freed)}" data-free="${esc(p.free)}">
          <ul>
          ${rows}
          </ul>
          <div class="none" hidden>${driveGlyph}<strong>${esc(p.none)}</strong><p>${esc(p.noneHint)}</p></div>
          <p class="notice" role="status"></p>
          <div class="own"><div class="row">
            ${open(macDisk, macDisk.name)}
            ${about(p, macDisk, macDisk.name)}
          </div></div>
          <div class="controls">${gearGlyph}<button type="button" class="all">${esc(p.all)}</button></div>
        </div>
        ${finderWindow(lang)}
        <button type="button" class="back" id="back" hidden>${esc(p.back)}</button>
        <button type="button" class="invite" id="invite" hidden><strong>${esc(p.invite[0])}</strong> <span>${esc(p.invite[1])}</span></button>
        <div class="pointer" id="pointer" aria-hidden="true" hidden>${arrowGlyph}</div>
      </div>`;
}

// What the other device lists: your photos, and next to them what the Mac left.
const tiles = [["._IMG_4098.JPG"], ["IMG_4098.JPG", 1], ["._IMG_4099.JPG"], ["IMG_4099.JPG", 2], ["IMG_4100.JPG", 3], ["._IMG_4100.JPG"], ["IMG_4101.JPG", 4], [".DS_Store"]];
const brokenGlyph = `<svg viewBox="0 0 48 40" width="48" height="40" aria-hidden="true"><path d="M4 3h40v20l-7 6-7-7-8 8-7-7-11 9zM4 37v-1l11-8 7 7 8-8 7 7 7-6v9z" fill="currentColor"/></svg>`;

function homePage(lang) {
  const t = home[lang], d = t.demo;
  const get = appStoreId
    ? `<a class="get" href="https://apps.apple.com/app/id${appStoreId}">${t.get}</a>`
    : `<p class="soon">${t.soon}</p>`;
  const drives = disks.filter((k) => k.art).map((k) =>
    `<div class="drive ${k.id}" data-drive="${k.id}"><img src="/${k.id}.webp" width="${k.art[0]}" height="${k.art[1]}" alt=""></div>`).join("\n        ");
  const grid = tiles.map(([name, photo], i) => `<li${photo ? "" : ' class="junk"'} style="view-transition-name:tile-${i}">${
    photo ? `<img src="/photo-${photo}.webp" width="800" height="600" alt="" loading="lazy">` : brokenGlyph}<span>${name}</span></li>`).join("\n            ");
  return layout(lang, "home", {
    title: t.title, description: t.description, script: `\n  <script defer src="/demo.js"></script>`,
    hero: `
    <section class="hero">
      <div class="copy">
        <h1>${esc(t.h1)}</h1>
        <p class="lede">${esc(t.lede)}</p>
        ${get}
        <p class="fine">${esc(t.fine)}</p>
      </div>
    </section>`,
    desk: `
    <div class="drives" aria-hidden="true">
        ${drives}
    </div>
    ${livePanel(lang)}`,
    body: `
    <section class="warned">
      <div class="copy">
        <h2>${esc(t.warnTitle)}</h2>
        <p>${esc(t.warn)}</p>
      </div>
      <div class="pulled">
        <img src="/pulled.webp" width="1368" height="1026" alt="" loading="lazy">
        <div class="alert"><img src="/icon-ssd.webp" width="44" height="44" alt=""><p><strong>${esc(t.warning.title)}</strong>${esc(t.warning.body)}</p><span>${esc(t.warning.when)}</span></div>
      </div>
    </section>
    <section class="space">
      <div class="copy">
        <h2>${esc(t.spaceTitle)}</h2>
        <p>${esc(t.space)}</p>
        <p class="fine">${esc(t.spaceFine)}</p>
      </div>
      <div class="freed">
        <img src="/card.webp" width="576" height="600" alt="" loading="lazy">
        <div class="single" id="single"${numbers(disks[0])}><div class="row">
              <img src="/icon-card.webp" width="48" height="48" alt="">
              ${about(t.panel, disks[0], disks[0].name)}
        </div><p class="notice" role="status"></p></div>
      </div>
    </section>
    <section class="shown">
      <div class="copy">
        <h2>${esc(t.whyTitle)}</h2>
        <p>${esc(t.why)}</p>
        <label><input type="checkbox" role="switch" class="switch" id="clean" aria-describedby="left"> ${esc(t.panel.auto)}</label>
        <p class="fine">${esc(t.whyFine)}</p>
      </div>
      <figure class="tv" id="tv" data-dirty="${esc(d.dirty)}" data-done="${esc(d.done)}">
        <div class="screen">
          <p class="bar"><strong>${d.title}</strong><span id="left" role="status">${esc(d.dirty)}</span></p>
          <ul>
            ${grid}
          </ul>
        </div>
        <figcaption>${d.caption}</figcaption>
      </figure>
    </section>
    <section class="gone">
      <img class="loose" src="/loose.webp" width="1408" height="1472" alt="" loading="lazy">
      <div class="copy">
        <h2>${esc(t.listTitle)}</h2>
        <ul>${t.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
        ${get}
      </div>
    </section>`,
  });
}

const sections = (list) => list.map((s) => `<section><h2>${esc(s.title)}</h2>\n<div>${paragraphs(s.body)}</div></section>`).join("\n");

function supportPage(lang) {
  const t = home[lang], d = docs[lang];
  return layout(lang, "support", {
    title: t.supportShort, description: t.supportDescription,
    hero: `<div class="head"><h1>${t.supportTitle}</h1>${paragraphs([d.contact])}</div>`,
    body: `
    <div class="doc faq">
    ${sections(d.faq)}
    </div>`,
  });
}

function privacyPage(lang) {
  const t = home[lang], d = docs[lang];
  return layout(lang, "privacy", {
    title: t.privacyShort, description: t.privacyDescription,
    hero: `<div class="head"><h1>${d.privacyTitle}</h1><p>${d.privacyUpdated}</p></div>`,
    body: `
    <div class="doc">
    ${paragraphs(d.privacy)}
    </div>`,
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
