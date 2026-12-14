export const topicID = (s) =>
  s
    .toLowerCase()
    .replaceAll("’", "")
    .replace(/[^a-z0-9]+/g, "-");
export const pathOf = (book) => "/ideas/" + book.slug + "/";
export function directory(books, data) {
  return books
    .map(
      (b) =>
        `<a class="idea-photo" href="${pathOf(b)}"><div class="photo"><img src="${data[b.picks[0]].img}" alt="" loading="lazy"></div><div><h3>${b.name}</h3><small>${b.topics.length} ideas</small></div></a>`,
    )
    .join("");
}
const guidance = {
  "kids-and-family": `<aside class="guidance"><strong>Before choosing children’s products</strong><p>Check age labels, the manufacturer’s instructions and the exact model in <a href="https://www.cpsc.gov/Recalls">CPSC recalls</a>. Review <a href="https://www.cpsc.gov/SafeSleep">infant sleep guidance</a>, <a href="https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/Toys">toy safety</a> and <a href="https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/AnchorItgov">furniture anchoring</a> for the room you’re planning.</p></aside>`,
  "cars-and-travel": `<aside class="guidance"><strong>Check your vehicle first</strong><p>Use these layouts to plan while parked. Check the owner’s manual for your year, model, trim and seating configuration. Secure cargo and keep sight lines, controls and seating clear before driving.</p></aside>`,
};
export function ideaPages({ books, data, write, page, card, disclosure }) {
  const total = books.reduce((n, b) => n + b.topics.length, 0);
  write(
    "ideas/index.html",
    page(
      "/ideas/",
      "Setup Ideas by Room, Hobby and Routine",
      `Explore ${total} ideas for small spaces, work, hobbies, family life and travel. Find a measurement or a quick test to try before buying gear.`,
      data[15].img,
      `<main class="tool-page ideas"><div class="tool-head"><h1>Setup ideas</h1><p>${total} ways to make a space work better. Pick a collection or search for a project.</p></div>
 <label class="idea-search">Find an idea or product<input type="search" id="ideaFilter" placeholder="Try nursery, garage or joystick"></label>
 <p id="ideaCount" aria-live="polite"></p><div class="grid" id="ideaGroups">${directory(books, data)}</div>
 <small class="shop-note">${disclosure}</small><div id="ideaIndex">${books.map((b) => `<section class="methods"><h2><a href="${pathOf(b)}">${b.name}</a></h2><div class="tool-list">${b.topics.map((t) => `<div class="idea-entry"><a href="${pathOf(b)}#${topicID(t.collection)}"><small>${t.collection}</small>${t.heading}</a>${t.shop[0].compact}</div>`).join("")}</div></section>`).join("")}</div></main>`,
    ),
  );
  for (const b of books) {
    const d = data[b.picks[0]];
    write(
      pathOf(b).slice(1) + "index.html",
      page(
        pathOf(b),
        b.title,
        b.intro,
        d.img,
        `<main class="tool-page ideas">
  <div class="bar"><a href="/ideas/">All setup ideas</a><button onclick="shareGuide(this)">Share collection</button></div>
  <div class="idea-hero"><div><div class="role">${b.name} · ${b.topics.length} ideas</div><h1>${b.title}</h1><p>${b.intro}</p></div>
  <a href="${d.url}"><div class="photo"><img src="${d.img}" alt="${d.caption}" fetchpriority="high"></div><small>Concept · ${d.topic}</small></a></div>
${guidance[b.slug] || ""}
  <div class="topic-jumps">${b.topics.map((t) => `<a href="#${topicID(t.collection)}">${t.collection}</a>`).join("")}</div>
  <small class="shop-note">${disclosure}</small><div class="idea-grid">${b.topics.map((t) => `<section id="${topicID(t.collection)}"><div class="role">${t.collection}</div><h2>${t.heading}</h2><p>${t.copy}</p><div class="idea-shop">${t.shop.map((item) => item.compact).join("")}</div>${t.guide !== null ? `<a class="cross" href="${data[t.guide].url}">${data[t.guide].topic}</a>` : ""}</section>`).join("")}</div>
  <h2>Shop related setups</h2><div class="grid more">${b.picks.map(card).join("")}</div>
  <section class="methods"><h2>More collections</h2><div class="tool-list">${books
    .filter((v) => v !== b)
    .map((v) => `<a href="${pathOf(v)}">${v.name}</a>`)
    .join("")}</div></section></main>`,
      ),
    );
  }
}
