import fs from "node:fs";
const read = (p) => fs.readFileSync(p, "utf8"),
  write = (p, v) => fs.writeFileSync("docs/" + p, v);
const data = JSON.parse(read("setups.json")),
  { trackingId: tag, products } = JSON.parse(read("amazon.json"));
if (tag && !/^[a-zA-Z0-9_-]+-20$/.test(tag))
  throw Error("Check Amazon US tracking ID");
const origin = "https://buythesetup.com",
  header = read("header.html"),
  footer = read("footer.html");
const disclosure = tag
  ? "As an Amazon Associate I earn from qualifying purchases."
  : "";
const esc = (s) =>
  s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
const ids = new Set();
function link(d, name) {
  const id = d.slug + "/" + name;
  ids.add(id);
  const asin = products[id];
  if (asin && !/^[A-Z0-9]{10}$/.test(asin)) throw Error("Check ASIN for " + id);
  const url = new URL(
    asin ? "https://www.amazon.com/dp/" + asin : "https://www.amazon.com/s",
  );
  if (!asin) url.searchParams.set("k", name);
  if (tag) url.searchParams.set("tag", tag);
  return (
    '<a target="_blank" rel="noopener nofollow ' +
    (tag ? "sponsored" : "") +
    '" href="' +
    esc(url.href) +
    '">' +
    (asin ? "View on Amazon" : "Search Amazon") +
    " ↗" +
    (tag ? " (paid link)" : "") +
    "</a>"
  );
}
function page(path, name, description, img, body) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(name)} | BuyTheSetup</title><meta name="description" content="${esc(description)}">
<link rel="canonical" href="${origin + path}"><meta property="og:url" content="${origin + path}"><meta property="og:title" content="${esc(name)}"><meta property="og:description" content="${esc(description)}"><meta property="og:image" content="${origin + img}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/icon.svg"><link rel="stylesheet" href="/site.css"></head><body>${header}${body}
${disclosure ? '<p class="notice">' + disclosure + "</p>" : ""}${footer}
<script src="/catalog.js"></script><script src="/site.js"></script></body></html>`;
}
function card(i) {
  let d = data[i];
  return `<article data-idx="${i}"><a class="card" href="${d.url}"><div class="photo"><img loading="lazy" src="${d.img}" alt="${d.topic}"></div><small>${d.cat} &nbsp; / &nbsp; ${d.items.length} items</small><h3>${d.name}</h3></a><button class="circle save" aria-label="Save ${d.name}" onclick="toggle(${i})"></button></article>`;
}
write(
  "index.html",
  page(
    "/",
    "Explore room ideas, desks and hobby setups",
    "Browse illustrated spaces, plan your layout and build a personal gear checklist for work, music, gaming and more.",
    data[0].img,
    `<section class="hero" id="hero"><img src="/images/0.webp" alt="Walnut home office"><div class="copy"><h1>The Forest Office</h1><a class="pill" href="/setups/forest-office/">View setup</a></div></section><main id="gallery"><div class="row heading"><h2 id="title">Explore setups</h2><nav id="filters"></nav></div><div class="grid" id="cards">${[1, 2, 3, 4, 5, 6, 7, 8, 0].map(card).join("")}</div><p id="empty" hidden>Use the bookmark on a setup to keep it here on this device.</p></main>`,
  ),
);
data.forEach((d, i) => {
  const rows = d.items
    .map(
      ([name], j) =>
        `<div class="item" id="gear-${j}"><label><input type="checkbox" data-key="${i}-${j}">${name}</label>${link(d, name)}</div>`,
    )
    .join("");
  const more = [5, 3, 0, 8, 7, 6, 0, 4, 6][i];
  const body = `<main id="story" data-i="${i}"><a href="/#gallery">← All setups</a><div class="spread"><div><div class="eyebrow">${d.cat} · ${d.topic}</div><h1>${d.name}</h1><p>${d.n}</p></div><img src="${d.img}" alt="${d.topic} concept"></div>
 <div class="columns"><section><h2>Plan the space</h2><p>${d.plan}</p><h3>Where to save</h3><p>${d.tip}</p><button id="saveBtn" class="pill dark" onclick="toggle(${i})">Save setup</button></section>
 <section class="check"><h2>Gear checklist</h2><p>Check off what you own. <strong id="count" aria-live="polite"></strong></p><small>AI concept. Links lead to similar gear. Check fit and compatibility. ${disclosure}</small>${rows}<details class="budget"><summary>Plan my budget</summary><p>Set your own limit in USD for each item you still need.</p>${d.items.map(([name], j) => `<label><span>${name}</span>$ <input type="number" inputmode="decimal" min="0" max="999999" step="0.01" placeholder="0" data-budget="${i}-${j}"></label>`).join("")}<output id="sum"></output></details></section></div>
 <h2>Keep exploring</h2><div class="grid more">${[more, (i + 2) % 9, (i + 4) % 9].map(card).join("")}</div></main>`;
  fs.mkdirSync("docs" + d.url, { recursive: true });
  write(
    d.url.slice(1) + "index.html",
    page(d.url, d.name + " — " + d.topic, d.n, d.img, body),
  );
});
for (const id of Object.keys(products))
  if (!ids.has(id)) throw Error("Unknown product " + id);
write(
  "catalog.js",
  "const data=" +
    JSON.stringify(
      data.map(({ name, img, cat, topic, url, items }) => ({
        name,
        img,
        cat,
        topic,
        url,
        items,
      })),
    ) +
    ";",
);
write(
  "icon.svg",
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="#20221f"/><g transform="translate(3,3) scale(.81)" fill="white">' +
    header.match(/<path [^>]+>/)[0] +
    "</g></svg>",
);
write(
  "robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + origin + "/sitemap.xml\n",
);
write(
  "sitemap.xml",
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    ["/", ...data.map((d) => d.url)]
      .map((p) => "<url><loc>" + origin + p + "</loc></url>")
      .join("") +
    "</urlset>",
);
write(
  "404.html",
  '<!doctype html><title>Page missing | BuyTheSetup</title><link rel="stylesheet" href="/site.css"><main><h2>This setup is missing.</h2><p><a href="/">Explore all setups →</a></p></main>',
);
