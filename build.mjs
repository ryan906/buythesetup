import { stories, editorialSchema, writeStories, highlights, scene, comparison, holiday, brushReview } from "./editorial.mjs";
import { teamPages, teamPaths, teamSearch, teamSchema } from "./team.mjs";
import { pathOf, topicID, ideaPages } from "./ideas.mjs";
import { fits } from "./docs/fit.mjs";
import { tools, toolPages } from "./tools.mjs";
import fs from "node:fs";
const read = (p) => fs.readFileSync(p, "utf8"),
  write = (p, s) => fs.writeFileSync("docs/" + p, s);
const data = JSON.parse(read("setups.json")),
  { trackingId, setupTags = {}, products } = JSON.parse(read("amazon.json"));
const version = "17";
const books = JSON.parse(read("ideas.json"));
const routes = ["/ideas/", ...books.map(pathOf)];
function garagePlans() {
  return `<div class="garage-plans" aria-label="Two example layouts for a 20 by 14 foot garage">${[
    true,
    false,
  ]
    .map((long) => {
      const x = long ? 55 : 70,
        y = long ? 60 : 45;
      return `<figure><svg viewBox="0 0 200 140" role="img" aria-label="20 by 14 foot room with a centered table and three feet reserved along a ${long ? "long" : "short"} wall">
    <rect x="1" y="1" width="198" height="138" rx="3" fill="#f5f1e9" stroke="#c8c3b9"/>
    <rect x="1" y="1" width="${long ? 198 : 29}" height="${long ? 29 : 138}" fill="#dfc6a9" stroke="none" rx="2"/>
    <text transform="${long ? "translate(100 19)" : "translate(19 70) rotate(-90)"}" text-anchor="middle" stroke="none" fill="#493422" font-size="11">Seating · 3 ft</text>
    <g transform="translate(${x} ${y})"><rect width="90" height="50" rx="1" fill="#235b59" stroke="none"/><path d="M0 25H90M45 -3V53" stroke="white" stroke-width="1.5"/></g>
    </svg><figcaption>${long ? "Long wall · 5½ ft at each end" : "Short wall · 4 ft at each end"}</figcaption></figure>`;
    })
    .join("")}</div>`;
}
function fitBlock(d) {
  const fit = fits[d.slug];
  if (!fit) return "";
  return `<section class="brew fit" id="fit" data-fit="${d.slug}"><h2>${fit.title}</h2><p>${fit.intro}</p><div class="recipe">${fit.fields.map(([label, v, min]) => `<label>${label}<input type="number" min="${min ?? 0.01}" max="10000" step="any" required inputmode="decimal" value="${v}"></label>`).join("")}</div><output aria-live="polite">${fit.calculate(fit.fields.map((f) => f[1]))}</output><p>${fit.note}</p><button type="button">Reset example</button>${toolPick(d.url + "#fit")}</section><script type="module" src="/fit.mjs?v=${version}"></script>`;
}
const pins = JSON.parse(read("pins.json"));
function savePin(slug) {
  const pin = pins.find((p) => p.slug === slug);
  const query = new URLSearchParams({
    url: pin.destination,
    media: origin + "/pins/" + slug + ".jpg?v=2",
    description:
      pin.title +
      ". " +
      pin.description +
      " Concept. This guide contains affiliate links.",
  });
  return (
    '<a target="_blank" rel="noopener" class="pin-save" href="https://www.pinterest.com/pin/create/button/?' +
    esc(query.toString()) +
    '">Save to Pinterest</a>'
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
const inventory = new Map();
if (
  Object.keys(setupTags).some(
    (s) => !trackingId || !data.some((d) => d.slug === s),
  )
)
  throw Error("Setup tracking needs a default tag and valid slug");
for (const tag of [trackingId, ...Object.values(setupTags)])
  if (tag && !/^[a-zA-Z0-9_-]+-20$/.test(tag))
    throw Error("Invalid US tracking ID");

// All shopping surfaces share the destination, disclosure and tracking rules.
function shoppingItem({ name, asin, query, publisher }, tag = trackingId) {
  if (publisher) {
    if (publisher !== "https://fieldandstream.com/1871-club" || asin || query)
      throw Error("Invalid publisher link: " + name);
    tag = "";
  }
  if (
    !name?.trim() ||
    (!publisher && (asin ? !/^[A-Z0-9]{10}$/.test(asin) : !query?.trim()))
  )
    throw Error("Invalid shopping pick: " + name);
  const url = new URL(
    publisher ||
      (asin ? "https://www.amazon.com/dp/" + asin : "https://www.amazon.com/s"),
  );
  if (!asin && !publisher) url.searchParams.set("k", query);
  if (tag) url.searchParams.set("tag", tag);
  const attrs = `target="_blank" rel="noopener nofollow${tag ? " sponsored" : ""}" href="${esc(url.href)}"`;
  const action = publisher
    ? "Subscribe at Field &amp; Stream"
    : (asin ? "View on Amazon" : "Search Amazon") + (tag ? " (paid link)" : "");
  return {
    name,
    href: url.href,
    photoLink: image => `<a class="photo-link" ${attrs}>${image}<span>${action} ↗</span></a>`,
    link: `<a class="buy" ${attrs}>${action}</a>`,
    compact: `<a class="shop-pick" ${attrs}><span>${esc(name)}</span><small>${action} ↗</small></a>`,
  };
}
for (const d of data)
  for (const item of d.items) {
    const key = d.slug + "/" + item.key;
    if (inventory.has(key)) throw Error("Duplicate item: " + key);
    const pick = shoppingItem(
      { ...item, asin: products[key] },
      setupTags[d.slug] || trackingId,
    );
    inventory.set(key, pick);
    item.link = pick.link;
  }
for (const key of Object.keys(products))
  if (!inventory.has(key)) throw Error(key);
const guidePicks = (d) =>
  d.items.map((t) => inventory.get(d.slug + "/" + t.key));
for (const b of books)
  for (const t of b.topics) {
    t.shop = t.shop.map((item) => {
      if (item.ref) {
        const pick = inventory.get(item.ref);
        if (!pick) throw Error("Unknown gear reference: " + item.ref);
        return pick;
      }
      return shoppingItem(item);
    });
    if (
      t.shop.length < 2 ||
      new Set(t.shop.map((p) => p.href)).size !== t.shop.length
    )
      throw Error("Missing or duplicate picks: " + t.collection);
  }
const ideasIndex = books.flatMap((b) =>
  b.topics.map((t) => [
    pathOf(b) + "#" + topicID(t.collection),
    t.heading,
    t.collection,
    b.picks[0],
    t.shop.map((item) => item.name).join(" "),
  ]),
);

function quickShop(d) {
  return `<details class="quick-shop"><summary>Shop ${d.items.length} items<span class="shop-context"> for ${esc(d.topic)}</span></summary><div class="shop-list"><small>Similar gear for this setup. ${disclosure}</small>${guidePicks(
    d,
  )
    .map((p) => p.compact)
    .join("")}</div></details>`;
}
// Match each calculator to the item it actually measures.
function toolPick(href) {
  const tool = tools.find((t) => t[0] === href);
  const d = data[tool[3]];
  const index = { "pour-over": 2, "small-apartment-home-gym": 2 }[d.slug] ?? 0;
  return guidePicks(d)[index].compact;
}
function page(path, name, description, img, body) {
  const guide = data.find((d) => d.url === path);
  const schema = {
    "@context": "https://schema.org",
    "@type": path === "/" || path === "/tools/" ? "CollectionPage" : "WebPage",
    url: origin + path,
    name,
    description,
    image: origin + img,
    isPartOf: { "@type": "WebSite", name: "BuyTheSetup", url: origin + "/" },
  };
  Object.assign(schema, teamSchema(path, origin), editorialSchema(path, origin));
  if (path === "/tools/")
    schema.mainEntity = {
      "@type": "ItemList",
      itemListElement: tools.map(([url, name], i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: origin + url,
        name,
      })),
    };
  if (routes.includes(path)) {
    schema["@type"] = "CollectionPage";
    const b = books.find((b) => pathOf(b) === path);
    const list = b
      ? b.topics.map((t) => [path + "#" + topicID(t.collection), t.heading])
      : books.map((b) => [pathOf(b), b.name]);
    schema.mainEntity = {
      "@type": "ItemList",
      itemListElement: list.map(([url, name], i) => ({
        "@type": "ListItem",
        position: i + 1,
        name,
        url: origin + url,
      })),
    };
    if (b)
      schema.breadcrumb = {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Setup ideas",
            item: origin + "/ideas/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: b.name,
            item: origin + path,
          },
        ],
      };
  }
  if (guide || path === "/") {
    const list = guide ? guide.items : data;
    schema.mainEntity = {
      "@type": "ItemList",
      name: guide ? guide.topic + " gear" : "Setup guides",
      itemListElement: list.map((item, j) => ({
        "@type": "ListItem",
        position: j + 1,
        name: guide ? item.name : item.topic,
        url: origin + (guide ? path + "#gear-" + j : item.url),
      })),
    };
  }
  if (tools.slice(0, 3).some((t) => t[0] === path))
    schema.breadcrumb = {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "BuyTheSetup",
          item: origin + "/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Tools",
          item: origin + "/tools/",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: tools.find((t) => t[0] === path)[1],
          item: origin + path,
        },
      ],
    };
  if (guide)
    schema.breadcrumb = {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "All setups",
          item: origin + "/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: guide.topic,
          item: origin + path,
        },
      ],
    };
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(name)} | BuyTheSetup</title><meta name="description" content="${esc(description)}">
<link rel="canonical" href="${origin + path}"><meta property="og:url" content="${origin + path}"><meta property="og:title" content="${esc(name)}"><meta property="og:description" content="${esc(description)}"><meta property="og:image" content="${origin + img}"><meta name="twitter:card" content="summary_large_image"><meta property="og:site_name" content="BuyTheSetup"><meta property="og:type" content="${path.startsWith("/setups/") || schema["@type"] === "Article" ? "article" : "website"}">
<meta name="robots" content="max-image-preview:large">
<script type="application/ld+json">${JSON.stringify(schema).replaceAll("<", "\\u003c")}</script>
<link rel="icon" href="/icon.svg"><link rel="stylesheet" href="/site.css?v=${version}"></head><body id="top">${header}${body}
${disclosure ? '<p class="notice">' + disclosure + "</p>" : ""}${footer}
<script src="/catalog.js?v=${version}"></script><script src="/site.js?v=${version}"></script><script defer src="/visits.js?v=1"></script></body></html>`;
}
function card(i) {
  let d = data[i];
  return `<article data-idx="${i}"><a class="card" href="${d.url}"><div class="photo"><img loading="lazy" src="${d.img}" alt="${esc(d.caption)}"></div><div class="legend"><div><h3>${d.name}</h3><span>${d.topic}</span></div></div></a>${quickShop(d)}<button class="circle save" aria-label="Save ${d.name}" onclick="toggle(${i})"></button></article>`;
}
write(
  "index.html",
  page(
    "/",
    "Home setup ideas and gear checklists for small spaces",
    "Shop home office, fitness, coffee and photography setups. Check what fits, compare essentials and plan a budget for the gear you still need.",
    data[0].img,
    `
<section class="hero" id="hero" aria-label="Featured setups">
<div id="scene"><img fetchpriority="high" src="/images/0.webp" alt="Walnut home office"></div>
<div class="copy"><div class="kicker">Featured setup</div><h1 id="headline">The Forest<br>Office</h1>
<p id="featureLine">${data[0].topic} · ${data[0].items.length} pieces</p><div class="actions"><a class="pill" id="explore" href="/setups/forest-office/">Shop the setup</a><button class="circle" id="featureSave" onclick="toggle(slide)" aria-label="Save featured setup"></button></div></div>
<div class="foot"><div id="steps"></div><div class="actions"><button class="circle" id="prev" aria-label="Previous setup" onclick="feature(-1)"></button><button class="circle" id="next" aria-label="Next setup" onclick="feature(1)"></button></div></div></section>
<main id="gallery">${highlights}<div class="heading"><h2 id="title">Explore setups</h2><a class="all-ideas" href="/ideas/">Browse ${ideasIndex.length} setup ideas</a><nav id="filters" aria-label="Filter setups"></nav></div><p class="gallery-summary" id="summaryLine">${data.length} setups · ${data.reduce((n, d) => n + d.items.length, 0)} gear picks</p><div class="grid" id="cards">${[
      23,
      24,
      14,
      21,
      22,
      15,
      1,
      18,
      17,
      19,
      12,
      16,
      20,
      10,
      2,
      13,
      11,
      3,
      9,
      5,
      6,
      4,
      7,
      8,
      0,
      ...data.slice(25).map((_, i) => i + 25),
    ]
      .map(card)
      .join(
        "",
      )}</div><p id="empty" hidden>Tap a bookmark to save a setup on this device.</p>
      <section class="methods"><h2><a href="/tools/">Plan your setup</a></h2>
      <div class="tool-list">${tools.map(([url, name]) => `<a href="${url}">${name}</a>`).join("")}</div></section></main>`,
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
  <section class="brew" id="coffee-ratio" aria-label="Coffee ratio calculator">
   <h2>V60 coffee ratio calculator</h2>
   <div class="tabset"><button id="byCoffee" aria-pressed="true">Start with coffee</button><button id="byWater" aria-pressed="false">Start with water</button></div>
   <div class="recipe">
    <label><span id="doseLabel">Coffee (g)</span><input id="dose" type="number" inputmode="decimal" min="1" max="100" step="any" value="18"></label>
    <label>Water ratio<select id="ratio"><option value="15">1:15 · Richer</option><option value="16" selected>1:16 · Balanced</option><option value="17">1:17 · Lighter</option></select></label>
   </div>
   <div id="recipeOutput" aria-live="polite">
    <div class="recipe"><div>First pour<strong id="bloom">36 g</strong></div><div><span id="brewLabel">Total water</span><strong id="water">288 g</strong></div></div>
    <p id="directions">Zero the scale with the grounds in place. Wet the grounds with the first pour, wait 45 seconds, then pour slowly up to the total. The first pour counts toward it.</p>
   </div>
   <a class="buy" href="#gear-2">Compare your scale with the Hario</a>
   ${toolPick(d.url + "#coffee-ratio")}
   <table><caption>Grams of coffee by water weight</caption>
   <thead><tr><th>Water</th><th>1:15</th><th>1:16</th><th>1:17</th></tr></thead>
   <tbody>${[200, 250, 300, 350, 400, 500].map((n) => `<tr><th scope="row">${n} g</th>${[15, 16, 17].map((r) => `<td>${(n / r).toFixed(1)} g</td>`).join("")}</tr>`).join("")}</tbody></table>
   <p>For 250 g of water at 1:16, divide 250 by 16 and weigh out 15.6 g of coffee. Water weight includes the first pour. The grounds retain some water, so the coffee in your cup will weigh less.</p>
  </section>`
      : d.slug === "espresso-bar"
        ? '<a class="cross" href="/setups/pour-over/">Prefer filter coffee? Explore the V60 setup →</a>'
        : "";
  const deskLink = [0, 2, 5].includes(i)
    ? `<a class="cross" href="/desk-size-calculator/${i === 5 ? "?screen=dell&sound=none" : i === 2 ? "?sound=none" : ""}">Check the fit on your desk →</a>`
    : "";
  const measure =
    d.slug === "small-apartment-home-gym"
      ? `
  <section class="brew estimator" id="tiles">
   <h2>Gym floor tile calculator</h2>
   <p>Measure the area you want to cover. This estimate rounds up each side to whole 24-inch square tiles.</p>
   <div class="recipe"><label>Width (ft)<input type="number" min="0.1" max="200" step="any" inputmode="decimal" value="6"></label>
   <label>Length (ft)<input type="number" min="0.1" max="200" step="any" inputmode="decimal" value="8"></label></div>
   <output aria-live="polite">12 tiles · 3 across by 4 long</output>
   <p>Check the installed tile size. This count assumes no reuse of cut pieces and excludes spares.</p>
   <a class="buy" href="#gear-2">Compare rubber floor tiles</a>
   ${toolPick(d.url + "#tiles")}
  </section>`
      : d.slug === "overhead-phone-filming"
        ? `
  <section class="brew estimator" id="heightTool">
   <h2>Overhead camera height calculator</h2>
   <p>In video mode, hold the lens 12 inches above the desk. Measure the width you see with a ruler. Keep the same lens, orientation and zoom.</p>
   <div class="recipe"><label>Visible width (in)<input type="number" min="0.1" max="200" step="any" inputmode="decimal" value="16"></label>
   <label>Desired width (in)<input type="number" min="0.1" max="200" step="any" inputmode="decimal" value="24"></label></div>
   <output aria-live="polite">About 18 inches above the desk</output>
   <p>Allow room for your hands in the desired width. Test the framing at this height before choosing a stand.</p>
   <a class="buy" href="#gear-0">Check the overhead stand</a>
   ${toolPick(d.url + "#heightTool")}
  </section>`
        : "";
  const book = books.find((b) => b.picks.includes(i));
  const companion = d.url === scene
    ? [comparison, "SpinDuo 2 vs. SpinPlay", "Read Travis’s comparison and see why he recommends this bundle →"]
    : { 3: tools[2], 4: tools[1] }[i];
  const pianoGuide = [14, 24].includes(i)
    ? `<section class="piano-compare">
        <h2>Yamaha P-45 vs. Arius YDP-S55</h2>
        <table><caption>Two ways to fit 88 keys into a small room</caption>
        <thead><tr><th scope="col">Feature</th><th scope="col">P-45</th><th scope="col">YDP-S55</th></tr></thead>
        <tbody>${[
          ["Best fit", "First lessons, shared space", "Regular practice, permanent spot"],
          ["Width", "52.2 in", "53¼ in"],
          ["Depth", "11.6 in keyboard only", "15.04 in including anti-fall brackets"],
          ["Amplifiers", "2 × 6 W (12 W total)", "2 × 20 W (40 W total)"],
          ["Speakers", "Two 12 cm", "Two 12 cm"],
          ["Weighted action", "GHS", "GH3"],
          ["Max. polyphony", "64 notes", "192 notes"],
          ["Pedals", "One footswitch", "Three fixed pedals"],
          ["Headphone jacks", "One", "Two"],
        ].map(([k,a,b]) => `<tr><th scope="row">${k}</th><td>${a}</td><td>${b}</td></tr>`).join("")}</tbody></table>
        <p>Both use a pair of 12 cm speakers. The Arius has more amplifier power in reserve for loud passages. Wattage alone can’t tell you how loud a piano will sound. With headphones on, try the same quiet, repeated notes on both keyboards and listen to how smoothly you can play them.</p>
        <small>Yamaha specifications · <a href="${data[14].reference[1]}">P-45</a> · <a href="${data[24].reference[1]}">YDP-S55</a></small>
        <a class="companion" href="${data[i===14?24:14].url}">${i===14 ? "Explore the upgrade in the Compact Piano Studio" : "See the P-45 in the Starter Piano Corner"} →</a>
      </section>`
    : "";
  const body = `<main id="story" data-i="${i}"><div class="bar"><a href="/#gallery">← All setups</a><button onclick="shareGuide(this)">Share ↗</button><button id="saveBtn" onclick="toggle(${i})">Save setup</button></div>
 <div class="spread"><section class="editorial"><div class="visual"><img src="${d.img}" ${d.imageSize ? `width="${d.imageSize[0]}" height="${d.imageSize[1]}"` : ""} alt="${esc(d.caption)}" fetchpriority="high"><div id="pins"></div></div>
 <div class="caption"><span>Concept · Select a marker or <a href="#shop" onclick="revealGear()">see all ${d.items.length} items</a></span>${savePin(d.slug)}</div>
 <div class="intro"><div class="role"><a href="/#${d.cat}">${d.cat}</a> / ${d.topic}</div><h1>${d.name}</h1><p>${d.n}</p><a class="jump" href="#shop">Shop the setup ↓</a></div>
 ${companion ? `<a class="companion" href="${companion[0]}"><strong>${companion[1]}</strong><span>${companion[2]}</span></a>` : ""}${d.url === scene ? `<a class="cross" href="${holiday}">Our 2026 holiday gift guide →</a>` : ""}${deskLink}${extra}${measure}${fitBlock(d)}${pianoGuide}${d.question ? `<section class="answer"><h2>${d.question}</h2><p>${d.answer}</p>${d.slug === "garage-ping-pong" ? garagePlans() : ""}</section>` : ""}<details><summary>Plan the space</summary><p>${d.plan}</p><p><a class="buy" href="${d.reference[1]}" target="_blank" rel="noopener">${d.reference[0]}</a></p>${(d.sources || []).map(([name, url]) => `<p><a class="buy" href="${esc(url)}">${name}</a></p>`).join("")}</details>
 <details><summary>Where to save</summary><p>${d.tip}</p></details>${book ? `<a class="cross book-link" href="${pathOf(book)}">More ideas for ${book.name.toLowerCase()}</a>` : ""}</section>
 <section class="check" id="shop"><h2>Shop the setup</h2><div class="tabset"><button id="everything" aria-pressed="true" onclick="scopeList(false)">All items (${d.items.length})</button><button id="essential" aria-pressed="false" onclick="scopeList(true)">Essentials (${d.items.filter((x) => x.core).length})</button></div>
 <div class="remaining"><label><input id="hideOwned" type="checkbox"> Hide items I own</label><span id="leftCount" aria-live="polite"></span></div>
 <small>Product picks may differ from the image. ${disclosure}</small><p id="complete" hidden>You own everything in this list. Uncheck the filter to review your gear.</p>${rows}
 <details class="budget"><summary>Plan my budget <span id="count"></span></summary><p>Enter a limit for each item you still need. Saved on this device in USD.</p>${plan}<output id="sum"></output></details></section></div>
 <h2>Keep exploring</h2><div class="grid more">${d.related.map(card).join("")}</div></main>`;
  fs.mkdirSync("docs" + d.url, { recursive: true });
  write(
    d.url.slice(1) + "index.html",
    page(
      d.url,
      d.searchTitle || d.topic + " — " + d.name,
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
      .replace(
        "ACCESSORIES",
        [guidePicks(data[0])[3], guidePicks(data[5])[2]]
          .map((p) => p.compact)
          .join(""),
      )
      .replace("RELATED", [0, 5, 2].map(card).join("")),
  ),
);
for (const story of stories) fs.mkdirSync("docs" + story.url, { recursive: true });
writeStories({ page, write, inventory, shoppingItem, disclosure, esc });
for (const route of teamPaths)
  fs.mkdirSync("docs" + route, { recursive: true });
teamPages({ page, write, card, data, disclosure, quickShop, comparison, brushReview });
for (const route of routes) fs.mkdirSync("docs" + route, { recursive: true });
ideaPages({ books, data, page, card, write, disclosure });
for (const route of ["/tools/", tools[1][0], tools[2][0]])
  fs.mkdirSync("docs" + route, { recursive: true });
toolPages({
  data,
  page,
  card,
  write,
  savePin,
  disclosure,
  pins,
  version,
  toolPick,
  shoppingItem,
});
write(
  "catalog.js",
  "const disclosure=" +
    JSON.stringify(disclosure) +
    ",storyLinks=" +
    JSON.stringify(stories.map(s => [s.url,s.heading,s.keywords,s.img])) +
    ",teamLinks=" +
    JSON.stringify(teamSearch) +
    ",ideaLinks=" +
    JSON.stringify(ideasIndex) +
    ",toolLinks=" +
    JSON.stringify(tools) +
    ",data=" +
    JSON.stringify(
      data.map(
        ({
          plan,
          tip,
          n,
          question,
          answer,
          reference,
          sources,
          imageSize,
          ...rest
        }) => rest,
      ),
    ) +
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
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">' +
    [
      "/",
      "/tools/",
      ...routes,
      ...teamPaths,
      ...stories.map(s => s.url),
      ...tools.slice(0, 3).map((t) => t[0]),
      ...data.map((d) => d.url),
    ]
      .map((p) => {
        const guide = data.find((d) => d.url === p) || stories.find(s => s.url === p);
        const image = guide
          ? (guide.images || [guide.img]).map(img => `<image:image><image:loc>${origin + img}</image:loc></image:image>`).join("")
          : "";
        const modified = [scene, comparison, holiday, brushReview, data[14].url, data[24].url, "/tools/", "/influencers/jon/", "/", "/ideas/", "/ideas/music-and-hobbies/", "/influencers/travis/", "/turntable-speaker-setup/", "/setups/vinyl-listening/"].includes(p)
          ? "<lastmod>2026-12-16</lastmod>" : "";
        return `<url><loc>${origin + p}</loc>${modified}${image}</url>`;
      })
      .join("") +
    "</urlset>",
);
write(
  "404.html",
  '<!doctype html><title>Page missing | BuyTheSetup</title><link rel="stylesheet" href="/site.css"><main><h2>This setup is missing.</h2><p><a href="/">Explore all setups →</a></p></main>',
);
