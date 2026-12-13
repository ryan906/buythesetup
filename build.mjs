import fs from "node:fs";
const read = (p) => fs.readFileSync(p, "utf8"),
  write = (p, s) => fs.writeFileSync("docs/" + p, s);
const data = JSON.parse(read("setups.json")),
  { trackingId, setupTags = {}, products } = JSON.parse(read("amazon.json"));
const version = "7";
const pins = JSON.parse(read("pins.json"));
function savePin(slug) {
  const pin = pins.find((p) => p.slug === slug);
  const query = new URLSearchParams({
    url: pin.destination,
    media: origin + "/pins/" + slug + ".jpg",
    description:
      pin.title +
      ". " +
      pin.description +
      " AI concept. This guide contains affiliate links.",
  });
  return (
    '<a target="_blank" rel="noopener" class="pin-save" href="https://www.pinterest.com/pin/create/button/?' +
    esc(query.toString()) +
    '">Save to Pinterest ↗</a>'
  );
}
const origin = "https://buythesetup.com",
  header = read("header.html"),
  footer = read("footer.html");
const esc = (s) =>
  s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
const disclosure = trackingId
  ? "As an Amazon Associate I earn from qualifying purchases."
  : "";
const ids = new Set();
if (
  Object.keys(setupTags).some(
    (s) => !trackingId || !data.some((d) => d.slug === s),
  )
)
  throw Error("Setup tracking needs a default tag and valid slug");
for (const tag of [trackingId, ...Object.values(setupTags)])
  if (tag && !/^[a-zA-Z0-9_-]+-20$/.test(tag))
    throw Error("Invalid US tracking ID");
for (const d of data)
  for (const item of d.items) {
    const key = d.slug + "/" + item.key,
      asin = products[key],
      tag = setupTags[d.slug] || trackingId;
    ids.add(key);
    if (asin && !/^[A-Z0-9]{10}$/.test(asin)) throw Error(key);
    const url = new URL(
      asin ? "https://www.amazon.com/dp/" + asin : "https://www.amazon.com/s",
    );
    if (!asin) url.searchParams.set("k", item.query || item.key);
    if (tag) url.searchParams.set("tag", tag);
    item.link = `<a class="buy" target="_blank" rel="noopener nofollow${tag ? " sponsored" : ""}" href="${esc(url.href)}">${asin ? "View on Amazon" : "Search Amazon"} ↗${tag ? " (paid link)" : ""}</a>`;
  }
for (const key of Object.keys(products)) if (!ids.has(key)) throw Error(key);
function page(path, name, description, img, body) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(name)} | BuyTheSetup</title><meta name="description" content="${esc(description)}">
<link rel="canonical" href="${origin + path}"><meta property="og:url" content="${origin + path}"><meta property="og:title" content="${esc(name)}"><meta property="og:description" content="${esc(description)}"><meta property="og:image" content="${origin + img}"><meta name="twitter:card" content="summary_large_image"><meta property="og:site_name" content="BuyTheSetup"><meta property="og:type" content="${path.startsWith("/setups/") ? "article" : "website"}">
<meta name="robots" content="max-image-preview:large">
<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": path === "/" ? "CollectionPage" : "WebPage", url: origin + path, name, description, image: origin + img, isPartOf: { "@type": "WebSite", name: "BuyTheSetup", url: origin + "/" } }).replaceAll("<", "\\u003c")}</script>
<link rel="icon" href="/icon.svg"><link rel="stylesheet" href="/site.css?v=${version}"></head><body id="top">${header}${body}
${disclosure ? '<p class="notice">' + disclosure + "</p>" : ""}${footer}
<script src="/catalog.js?v=${version}"></script><script src="/site.js?v=${version}"></script></body></html>`;
}
function card(i) {
  let d = data[i];
  return `<article data-idx="${i}"><a class="card" href="${d.url}"><div class="photo"><img loading="lazy" src="${d.img}" alt="${d.topic}"></div><div class="legend"><div><h3>${d.name}</h3><span>${d.topic}</span></div><span class="qty">${d.items.length} items</span></div></a><button class="circle save" aria-label="Save ${d.name}" onclick="toggle(${i})"></button></article>`;
}
write(
  "index.html",
  page(
    "/",
    "Explore room ideas, desks and hobby setups",
    "See how a room comes together. Explore home offices, espresso bars and hobby spaces, with a practical guide to every piece.",
    data[0].img,
    `
<section class="hero" id="hero" aria-label="Featured setups">
<div id="scene"><img fetchpriority="high" src="/images/0.webp" alt="Walnut home office"></div>
<div class="copy"><div class="kicker">Featured setup</div><h1 id="headline">The Forest<br>Office</h1>
<div class="actions"><a class="pill" id="explore" href="/setups/forest-office/">Explore setup <svg viewBox="0 0 24 24"><path d="M3 12H21M14 5L21 12 14 19"/></svg></a><button class="circle" id="featureSave" onclick="toggle(slide)" aria-label="Save featured setup"></button></div></div>
<div class="foot"><div id="steps"></div><div class="actions"><button class="circle" id="prev" aria-label="Previous setup" onclick="feature(-1)"></button><button class="circle" id="next" aria-label="Next setup" onclick="feature(1)"></button></div></div></section>
<main id="gallery"><div class="heading"><h2 id="title">Explore setups</h2><nav id="filters" aria-label="Filter setups"></nav></div><div class="grid" id="cards">${[
      1,
      2,
      3,
      ...data
        .slice(9)
        .map((_, i) => i + 9)
        .reverse(),
      4,
      5,
      6,
      7,
      8,
      0,
    ]
      .map(card)
      .join(
        "",
      )}</div><p id="empty" hidden>Tap a bookmark to save a setup on this device.</p></main>`,
  ),
);
data.forEach((d, i) => {
  const rows = d.items
    .map(
      (t, j) =>
        `<div id="gear-${j}" class="item" data-core="${t.core}"><div class="role">${t.role}</div><h3>${t.name}</h3><p>${t.note}</p><div class="lineup">${t.link}<label><input type="checkbox" data-key="${i}-${j}">I own this</label></div></div>`,
    )
    .join("");
  const plan = d.items
    .map(
      ({ name }, j) =>
        `<label><span>${name}</span>$ <input type="number" inputmode="decimal" min="0" max="999999" step="0.01" placeholder="0" data-budget="${i}-${j}"></label>`,
    )
    .join("");
  const extra =
    d.slug === "pour-over"
      ? `
  <section class="brew" aria-label="Coffee ratio calculator">
   <h2>Dial in your pour</h2>
   <div class="recipe">
    <label>Coffee (g)<input id="dose" type="number" inputmode="numeric" min="10" max="30" step="1" value="18"></label>
    <label>Water ratio<select id="ratio"><option value="15">1:15 · Richer</option><option value="16" selected>1:16 · Balanced</option><option value="17">1:17 · Lighter</option></select></label>
   </div>
   <div id="recipeOutput" aria-live="polite">
    <div class="recipe"><div>First pour<strong id="bloom">36 g</strong></div><div>Total water<strong id="water">288 g</strong></div></div>
    <p id="directions">Zero the scale with the grounds in place. Wet the grounds with the first pour, wait 45 seconds, then pour slowly up to the total. The first pour counts toward it.</p>
   </div>
   <a class="buy" href="#gear-2">Compare your scale with the Hario ↓</a>
  </section>`
      : d.slug === "espresso-bar"
        ? '<a class="cross" href="/setups/pour-over/">Prefer filter coffee? Explore the V60 setup →</a>'
        : "";
  const deskLink = [0, 2, 5].includes(i)
    ? `<a class="cross" href="/desk-size-calculator/${i === 5 ? "?screen=dell&sound=none" : i === 2 ? "?sound=none" : ""}">Check the fit on your desk →</a>`
    : "";
  const body = `<main id="story" data-i="${i}"><div class="bar"><a href="/#gallery">← All setups</a><button onclick="shareGuide(this)">Share ↗</button><button id="saveBtn" onclick="toggle(${i})">Save setup</button></div>
 <div class="spread"><section class="editorial"><div class="visual"><img src="${d.img}" alt="${d.topic} concept" fetchpriority="high"><div id="pins"></div></div>
 <div class="caption"><span>AI concept · Select a marker to explore similar gear</span>${savePin(d.slug)}</div>
 <div class="intro"><div class="role">${d.topic}</div><h1>${d.name}</h1><p>${d.n}</p><a class="jump" href="#shop">Shop the setup ↓</a></div>
 ${deskLink}${extra}<details><summary>Plan the space</summary><p>${d.plan}</p><p><a class="buy" href="${d.reference[1]}" target="_blank" rel="noopener">${d.reference[0]} ↗</a></p></details>
 <details><summary>Where to save</summary><p>${d.tip}</p></details></section>
 <section class="check" id="shop"><h2>Shop the setup</h2><div class="tabset"><button id="everything" aria-pressed="true" onclick="scopeList(false)">All items (${d.items.length})</button><button id="essential" aria-pressed="false" onclick="scopeList(true)">Essentials (${d.items.filter((x) => x.core).length})</button></div>
 <small>Product picks may differ from the image. ${disclosure}</small>${rows}
 <details class="budget"><summary>Plan my budget <span id="count"></span></summary><p>Enter a limit for each item you still need. Saved on this device in USD.</p>${plan}<output id="sum"></output></details></section></div>
 <h2>Keep exploring</h2><div class="grid more">${d.related.map(card).join("")}</div></main>`;
  fs.mkdirSync("docs" + d.url, { recursive: true });
  write(
    d.url.slice(1) + "index.html",
    page(
      d.url,
      d.topic + " — " + d.name,
      pins.find((p) => p.slug === d.slug).description,
      d.img,
      body,
    ),
  );
});
const picks = [
  ["lg", data[0].items[0], "31.85″ across · 34″ diagonal"],
  [
    "dell",
    data[5].items[1],
    '<span id="quantity">One display</span> · 24.08″ across each',
  ],
  ["edifier", data[0].items[4], "5.75″ per speaker · Sold as a pair"],
]
  .map(
    ([model, item, description]) =>
      `<div class="item" data-model="${model}" ${model === "dell" ? "hidden" : ""}><h3>${item.name}</h3><p>${description}</p><div class="lineup">${item.link}</div></div>`,
  )
  .join("");
fs.mkdirSync("docs/desk-size-calculator", { recursive: true });
write(
  "desk-size-calculator/index.html",
  page(
    "/desk-size-calculator/",
    "Desk Size Calculator for Ultrawide & Dual Monitors",
    "Will a 34-inch ultrawide and speakers fit on a 48-inch desk? Compare screen layouts to scale, include accessory space and share your measurements.",
    data[0].img,
    read("planner.html")
      .replace("DISCLOSURE", disclosure)
      .replace("SAVE_PIN", savePin("desk-size-calculator"))
      .replace("PICKS", picks)
      .replace("RELATED", [0, 5, 2].map(card).join("")),
  ),
);
write(
  "catalog.js",
  "const disclosure=" +
    JSON.stringify(disclosure) +
    ",data=" +
    JSON.stringify(data.map(({ plan, tip, n, ...rest }) => rest)) +
    ";",
);
write(
  "icon.svg",
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="#20221f"/><g transform="translate(3,3) scale(.81)" fill="white">' +
    header.match(/<path\s+[^>]+>/)[0] +
    "</g></svg>",
);
write(
  "robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + origin + "/sitemap.xml\n",
);
write(
  "sitemap.xml",
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    ["/", "/desk-size-calculator/", ...data.map((d) => d.url)]
      .map((p) => "<url><loc>" + origin + p + "</loc></url>")
      .join("") +
    "</urlset>",
);
write(
  "404.html",
  '<!doctype html><title>Page missing | BuyTheSetup</title><link rel="stylesheet" href="/site.css"><main><h2>This setup is missing.</h2><p><a href="/">Explore all setups →</a></p></main>',
);
