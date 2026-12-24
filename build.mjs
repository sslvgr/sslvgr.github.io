// Собирает сайт из content.mjs в site/: node build.mjs
// Нужны только Node и Chrome; другой браузер — через переменную CHROME.
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { cv } from "./content.mjs";

const out = join(dirname(fileURLToPath(import.meta.url)), "site");
const origin = "https://sslvgr.github.io";
const pages = {
  en: { cvDir: "cv", cvUrl: `${origin}/cv/`, pdf: "Igor_Suslov_CV_EN.pdf", pdfHref: "Igor_Suslov_CV_EN.pdf", otherHref: "ru/", css: "cv.css" },
  ru: { cvDir: "cv/ru", cvUrl: `${origin}/cv/ru/`, pdf: "Igor_Suslov_CV_RU.pdf", pdfHref: "../Igor_Suslov_CV_RU.pdf", otherHref: "../", css: "../cv.css" },
};
const homes = {
  en: { dir: "", url: `${origin}/`, base: "", otherHref: "ru/", cvHref: "cv/", image: "og-en.png" },
  ru: { dir: "ru", url: `${origin}/ru/`, base: "../", otherHref: "../", cvHref: "../cv/ru/", image: "og-ru.png" },
};

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

function renderCv(lang) {
  const page = pages[lang];
  const other = lang === "en" ? "ru" : "en";
  const T = (v) => esc(typeof v === "string" ? v : v[lang]);
  const rows = (list) => list.map(([k, v]) => `<div><dt>${T(k)}</dt><dd>${T(v)}</dd></div>`).join("\n");

  const jobs = cv.jobs
    .map(
      (j) => `<article class="job">
<div class="when"><span>${T(j.dates)}</span><span>${T(j.place)}</span></div>
<div class="what">
<div class="head"><h3>${T(j.company)}</h3><p class="role">${T(j.role)}</p></div>
<p>${T(j.intro)}</p>
${j.points ? `<ul role="list">\n${j.points.map(([k, v]) => `<li><strong>${T(k)}</strong> ${T(v)}</li>`).join("\n")}\n</ul>` : ""}
<p class="stack">${T(j.stack)}</p>
</div>
</article>`,
    )
    .join("\n");

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${T(cv.name)} — ${T(cv.title)}</title>
<meta name="description" content="${T(cv.about)}">
<link rel="canonical" href="${page.cvUrl}">
<link rel="alternate" hreflang="${other}" href="${pages[other].cvUrl}">
<meta property="og:type" content="profile">
<meta property="og:title" content="${T(cv.name)} — ${T(cv.title)}">
<meta property="og:description" content="${T(cv.about)}">
<meta property="og:url" content="${page.cvUrl}">
<meta property="og:image" content="${origin}/${homes[lang].image}">
<link rel="stylesheet" href="${page.css}">
</head>
<body>
<nav class="bar"><a href="${page.otherHref}" lang="${other}">${T(cv.labels.other)}</a><a href="${page.pdfHref}" download>${T(cv.labels.download)}</a></nav>
<main>
<header>
<h1>${T(cv.name)}</h1>
<p class="title">${T(cv.title)}</p>
<p class="contacts"><span>${T(cv.location)}</span>${cv.links.map(([text, href]) => `<a href="${href}">${esc(text)}</a>`).join("")}</p>
</header>
<p class="about">${T(cv.about)}</p>
<section>
<h2>${T(cv.labels.experience)}</h2>
${jobs}
</section>
<section>
<h2>${T(cv.labels.skills)}</h2>
<dl>
${rows(cv.skills)}
</dl>
</section>
<section>
<h2>${T(cv.labels.education)}</h2>
<dl>
${rows(cv.education)}
<div><dt>${T(cv.labels.languages)}</dt><dd>${T(cv.languages)}</dd></div>
</dl>
</section>
</main>
</body>
</html>
`;
}

// Месяцы от начала первой работы: на них построены шкала и полосы.
const monthIndex = (ym) => {
  const [y, m] = ym.split("-").map(Number);
  return y * 12 + m - 1;
};
const start = cv.jobs.at(-1).from;
const offset = (ym) => monthIndex(ym) - monthIndex(start);
const today = new Date().toISOString().slice(0, 7);
const total = offset(today) + 1;

const icon = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="#0b1315"/><path d="M5 20h10v4H5zM11 14h11v4H11z" fill="#6fd0cb"/><path d="M18 8h9v4h-9z" fill="#ff8a4c"/></svg>',
)}`;

function duration(months, lang) {
  return [
    [Math.floor(months / 12), cv.labels.year[lang]],
    [months % 12, cv.labels.month[lang]],
  ]
    .filter(([n]) => n)
    .map(([n, unit]) => `${n} ${unit}`)
    .join(" ");
}

function renderHome(lang) {
  const home = homes[lang];
  const other = lang === "en" ? "ru" : "en";
  // Короткие предлоги и союзы не остаются в конце строки.
  const T = (v) => esc(typeof v === "string" ? v : v[lang]).replace(/(?<=[\s(])([а-я]{1,2}) /gi, "$1\u00a0");
  const link = (host) => cv.links.find(([, href]) => href.includes(host))[1];

  const years = [];
  for (let y = Number(start.slice(0, 4)) + 1; offset(`${y}-01`) < total; y++) years.push(`<i style="--at:${offset(`${y}-01`)}">${y}</i>`);

  const rows = cv.jobs
    .map((j) => {
      const from = offset(j.from);
      const to = j.to ? offset(j.to) + 1 : null;
      return `<details name="job"${to ? "" : ' class="live" open'}>
<summary class="row"><span class="name">${T(j.company)}</span><span class="track"><span style="--from:${from}${to ? `;--to:${to}` : ""}"></span></span><span class="time"${to ? "" : ` data-open-from="${from}"`}>${duration((to ?? total) - from, lang)}</span></summary>
<div class="body">
<h3 class="role">${T(j.role)}</h3>
<p class="meta">${T(j.dates)}, ${T(j.place)}</p>
<p class="intro">${T(j.intro)}</p>
${j.points ? `<ul role="list">\n${j.points.map(([k, v]) => `<li><strong>${T(k)}</strong> ${T(v)}</li>`).join("\n")}\n</ul>` : ""}
<p class="stack">${T(j.stack)}</p>
</div>
</details>`;
    })
    .join("\n");

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${T(cv.name)} — ${T(cv.title)}</title>
<meta name="description" content="${T(cv.tagline)}">
<link rel="canonical" href="${home.url}">
<link rel="alternate" hreflang="${other}" href="${homes[other].url}">
<meta property="og:type" content="profile">
<meta property="og:title" content="${T(cv.name)} — ${T(cv.title)}">
<meta property="og:description" content="${T(cv.tagline)}">
<meta property="og:url" content="${home.url}">
<meta property="og:image" content="${origin}/${home.image}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${icon}">
<link rel="stylesheet" href="${home.base}home.css">
<script>try{const t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch{}</script>
<script type="module" src="${home.base}home.js"></script>
</head>
<body>
<div class="page">
<nav class="bar"><a href="${home.otherHref}" lang="${other}">${T(cv.labels.other)}</a><button type="button" hidden aria-label="${T(cv.labels.theme)}"></button></nav>
<main>
<header>
<h1>${T(cv.name)}</h1>
<p class="title">${T(cv.title)}</p>
<p class="tagline">${T(cv.tagline)}</p>
<p class="links"><a class="primary" href="${home.cvHref}">${T(cv.labels.resume)}</a><a href="${link("github.com")}">GitHub</a><a href="${link("linkedin")}">LinkedIn</a><a href="${link("t.me")}">Telegram</a><a href="${link("mailto")}">${T(cv.labels.email)}</a></p>
</header>
<section class="trace" style="--total:${total}" data-start="${start}" data-year="${T(cv.labels.year)}" data-month="${T(cv.labels.month)}">
<h2>${T(cv.labels.experience)}</h2>
<div class="axis" aria-hidden="true">${years.join("")}<i class="cursor"><b></b></i></div>
<div class="rows">
<div class="row whole"><span class="name">${T(cv.labels.career)}</span><span class="track"><span style="--from:0"></span></span><span class="time" data-open-from="0">${duration(total, lang)}</span></div>
${rows}
</div>
</section>
</main>
</div>
</body>
</html>
`;
}

// Картинка для превью ссылки, 1200×630: карьера снизу вверх, от первой работы к нынешней.
function renderCard(lang) {
  const rows = cv.jobs
    .map((j) => {
      const left = (offset(j.from) / total) * 100;
      const right = ((j.to ? offset(j.to) + 1 : total) / total) * 100;
      const name = left > 50 ? `right:${100 - left}%;text-align:right` : `left:${right}%`;
      return `<div${j.to ? "" : ' class="live"'}><i style="left:${left}%;width:${right - left}%"></i><b style="${name}">${esc(j.company[lang])}</b></div>`;
    })
    .join("");
  const years = `<p class="years"><span>${start.slice(0, 4)}</span><span>${today.slice(0, 4)}</span></p>`;
  return `<!DOCTYPE html><meta charset="UTF-8"><style>*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;padding:64px 80px;background:#0b1315;color:#e6eeed;font-family:"Noto Sans",Arial,sans-serif;overflow:hidden}h1{font-size:104px;line-height:1;letter-spacing:-.035em}h1+p{margin:22px 0 56px;font-size:38px;font-weight:600;color:#6fd0cb}div{position:relative;height:44px}i{position:absolute;top:9px;height:26px;border-radius:4px;background:#2f6f70}b{position:absolute;padding:0 14px;font-size:24px;line-height:44px;font-weight:500;color:#a9bbb9;white-space:nowrap}.live i{background:#ff8a4c}.live b{color:#e6eeed;font-weight:700}.years{display:flex;justify-content:space-between;margin-top:12px;font-size:22px;color:#8fa3a1}</style><h1>${esc(cv.name[lang])}</h1><p>${esc(cv.title[lang])}</p>${rows}${years}`;
}

const chrome = process.env.CHROME ?? "google-chrome-stable";
const work = mkdtempSync(join(tmpdir(), "site-build-"));
const runChrome = (...args) =>
  execFileSync(chrome, ["--headless", "--disable-gpu", `--user-data-dir=${join(work, "profile")}`, ...args], { stdio: "ignore" });

try {
  for (const lang of ["en", "ru"]) {
    const page = pages[lang];
    const home = homes[lang];
    mkdirSync(join(out, page.cvDir), { recursive: true });
    mkdirSync(join(out, home.dir), { recursive: true });

    writeFileSync(join(out, home.dir, "index.html"), renderHome(lang));

    const cvHtml = join(out, page.cvDir, "index.html");
    writeFileSync(cvHtml, renderCv(lang));
    runChrome("--no-pdf-header-footer", `--print-to-pdf=${join(out, "cv", page.pdf)}`, pathToFileURL(cvHtml).href);

    const card = join(work, `${lang}.html`);
    writeFileSync(card, renderCard(lang));
    runChrome("--hide-scrollbars", "--window-size=1200,630", `--screenshot=${join(out, home.image)}`, pathToFileURL(card).href);
  }
  console.log(`Готово: ${out}`);
} finally {
  rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
