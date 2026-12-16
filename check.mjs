// Run the generator in isolation so the test tag never reaches the deployed files.
import {
  readFileSync,
  writeFileSync,
  mkdtempSync,
  copyFileSync,
  rmSync,
  mkdirSync,
} from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
import { connections, throwValues } from "./docs/tool-math.mjs";
import { fits } from "./docs/fit.mjs";
import { pathOf, topicID } from "./ideas.mjs";
import { tools } from "./tools.mjs";
for (const aspect of ["16:9", "16:10", "4:3"])
  for (const ratio of [0.25, 1, 1.2, 1.5, 2, 3.5])
    for (const size of [80, 100, 110, 120, 135, 150]) {
      const x = throwValues({ aspect, ratio, size, solve: "distance" });
      assert(Math.abs((x.distance * 12) / x.width - ratio) < 1e-9);
      assert(Math.abs(Math.hypot(x.width, x.height) - size) < 1e-9);
      for (const solve of ["size", "ratio"]) {
        const y = throwValues({
          aspect,
          ratio,
          size,
          distance: x.distance,
          [solve]: undefined,
          solve,
        });
        assert(Math.abs(y[solve] - x[solve]) < 1e-9);
      }
    }
assert.equal(
  Math.round(
    throwValues({ aspect: "16:9", ratio: 1.5, size: 100, solve: "distance" })
      .distance * 12,
  ),
  131,
);
for (const output of ["switch", "phono", "line"])
  for (const speakers of ["powered", "passive"])
    for (const amp of speakers === "passive"
      ? ["both", "aux", "none"]
      : [undefined]) {
      const { path, parts } = connections({ output, speakers, amp });
      assert.equal(parts.includes("receiver"), amp === "none");
      assert.equal(
        parts.includes("preamp"),
        output === "phono" && (!amp || amp === "aux"),
      );
      assert.equal(
        path.some((p) => p.includes("Amp ·")),
        speakers === "passive",
      );
      assert.equal(
        path[0].includes("LINE"),
        output === "line" || (output === "switch" && (!amp || amp === "aux")),
      );
    }
assert.equal(
  fits["garage-ping-pong"].calculate([20, 14, 3]),
  "5.5 ft at each end · 3 ft on each side",
);
assert.match(fits["garage-ping-pong"].calculate([8, 10, 1]), /exceeds/);
assert.match(
  fits["dorm-storage"].calculate([76, 36, 8, 29.375, 18, 6]),
  /^4 with short ends facing out · 2 /,
);
assert.match(
  fits["dorm-storage"].calculate([80, 35, 6, 29, 18, 6]),
  /No height/,
);
assert.match(
  fits["dorm-storage"].calculate([80, 25, 8, 29, 18, 6]),
  /^0 with short/,
);
assert.equal(
  fits["ps5-desk"].calculate([40, 24.08, 0]),
  "Flat · 1.83″ left / Upright · 9.82″ left",
);
assert.equal(fits["model-y-groceries"].calculate([36, 14, 9]), "1″ short");
assert.equal(fits["backpack-station"].calculate([48, 15, 16]), "2″ left");
assert.equal(fits["apartment-piano"].calculate([48, 52.2]), "4.2″ short");
assert.match(fits["closet-office"].calculate([24, 20, 2]), /^2″ left/);
const seatCheck = fits["porcelain-throne-room"].calculate;
assert.match(seatCheck([18.5, 2, 5.5]), /match the chart/);
assert.match(seatCheck([18.5, 1.75, 5.5]), /0.25″ short/);
assert.match(seatCheck([16.5, 2, 5.5]), /round bowl/);
assert.match(seatCheck([18.5, 2, 6]), /Check your model/);
assert.match(fits["compact-piano-studio"].calculate([53, 15]), /0.25″ short .*0.04″ short/);
assert.match(fits["closet-office"].calculate([20, 20, 2]), /^2″ short/);
assert.match(fits["espresso-bar"].calculate([30, 6, 8, 6]), /^10″ left/);
assert.match(
  fits["sim-racing"].calculate([72, 58, 28, 30]),
  /14″ left .*2″ short/,
);
const folder = mkdtempSync(join(tmpdir(), "setup-"));
const json = (name) => JSON.parse(readFileSync(name, "utf8"));
const guides = json("setups.json"),
  conf = json("amazon.json");
try {
  mkdirSync(join(folder, "docs"));
  copyFileSync("docs/fit.mjs", join(folder, "docs", "fit.mjs"));
  for (const f of [
    "setups.json",
    "header.html",
    "footer.html",
    "planner.html",
    "pins.json",
    "build.mjs",
    "tools.mjs",
    "ideas.mjs",
    "team.mjs",
    "editorial.mjs",
    "ideas.json",
  ])
    copyFileSync(f, join(folder, f));
  for (const { trackingId, setupTags, production } of [
    { trackingId: "", setupTags: {} },
    {
      trackingId: "test-only-20",
      setupTags: { [guides[0].slug]: "other-test-20" },
    },
    { ...conf, production: true },
  ]) {
    writeFileSync(
      join(folder, "amazon.json"),
      JSON.stringify({ ...conf, trackingId, setupTags }),
    );
    execFileSync(process.execPath, ["build.mjs"], { cwd: folder });
    const read = (f) => readFileSync(join(folder, "docs", f), "utf8");
    assert(read("icon.svg").includes("M0 9"));
    let total = 0;
    const compareFile = (file) => {
      if (production)
        assert.equal(
          read(file),
          readFileSync(join("docs", file), "utf8"),
          "Stale production file: " + file,
        );
    };
    for (const file of [
      "index.html",
      "catalog.js",
      "sitemap.xml",
      "desk-size-calculator/index.html",
    ])
      compareFile(file);
    for (const route of [
      "/about/",
      "/influencers/",
      "/influencers/travis/",
      "/influencers/jon/",
    ]) {
      const file = route.slice(1) + "index.html";
      compareFile(file);
      const html = read(file);
      assert(
        read("sitemap.xml").includes("https://buythesetup.com" + route + "<"),
      );
      if (route.startsWith("/influencers/") && route !== "/influencers/") {
        const meta = JSON.parse(
          html.split('application/ld+json">')[1].split("</script>")[0],
        );
        assert.equal(meta["@type"], "ProfilePage");
        assert.equal(
          "/influencers/" + meta.mainEntity.name.toLowerCase() + "/",
          route,
        );
      }
      for (const [figure] of html.matchAll(/<figure>.*?<\/figure>/gs))
        if (figure.includes("/images/team/"))
          assert.doesNotMatch(figure, /concept|recreated portrait/i);
      for (const [, image] of html.matchAll(/src="(\/images\/team\/[^"]+)"/g))
        assert(readFileSync("docs" + image.split("?")[0]).length > 5000);
    }
    const books = json("ideas.json");
    const directory = read("ideas/index.html");
    const homepage = read("index.html");
    const picksIn = (html) =>
      [...html.matchAll(/<a class="shop-pick" [^>]*href="([^"]+)"/g)].map(
        (m) => m[1],
      );
    function checkDestination(href, key, spec) {
      const url = new URL(href.replaceAll("&amp;", "&"));
      if (spec.publisher) {
        assert.equal(url.href, "https://fieldandstream.com/1871-club");
        return;
      }
      const tag = (key && setupTags[key.split("/")[0]]) || trackingId || null;
      const asin = key ? conf.products[key] : spec.asin;
      assert.equal(url.origin, "https://www.amazon.com");
      assert.equal(url.searchParams.get("tag"), tag);
      assert.equal(url.pathname, asin ? "/dp/" + asin : "/s");
      if (!asin)
        assert.equal(url.searchParams.get("k"), spec.query || spec.key);
    }
    const expected = new Map();
    const cards = [
      ...homepage.matchAll(/<article data-idx="(\d+)">([\s\S]*?)<\/article>/g),
    ];
    assert.equal(new Set(cards.map((m) => m[1])).size, guides.length);
    for (const [, index, body] of cards) {
      const d = guides[index],
        links = picksIn(body);
      assert.equal(links.length, d.items.length, d.slug);
      d.items.forEach((t, j) => {
        const key = d.slug + "/" + t.key;
        checkDestination(links[j], key, t);
        expected.set(key, links[j]);
      });
    }
    const jonPath = "/reviews/wet-brush-original-detangler/";
    const jonFile = jonPath.slice(1) + "index.html";
    compareFile(jonFile);
    const jon = read(jonFile);
    assert(jon.includes('href="/influencers/jon/"'));
    assert(read("influencers/jon/index.html").includes('href="' + jonPath + '"'));
    assert.equal(picksIn(jon).length, 1);
    assert(jon.includes("/dp/B0DMZXFBR3") && !jon.includes("B0797BD6PC"));
    assert(read("sitemap.xml").includes("https://buythesetup.com" + jonPath));
    const comparison = "/reviews/andover-spinduo-2-vs-spinplay/";
    const holiday = "/holiday-gift-guide-2026/";
    const scene = "/setups/andover-spinduo-2/";
    for (const [path, count] of [[holiday, 11], [comparison, 2]]) {
      const file = path.slice(1) + "index.html";
      compareFile(file);
      const html = read(file);
      const meta = JSON.parse(html.split('application/ld+json">')[1].split("</script>")[0]);
      assert.equal(meta["@type"], "Article");
      assert.equal(meta.url, "https://buythesetup.com" + path);
      assert.equal(meta.author.name, path === comparison ? "Travis" : "BuyTheSetup");
      assert(read("sitemap.xml").includes("<loc>" + meta.url + "</loc>"));
      for (const img of meta.image) {
        assert(read("sitemap.xml").includes("<image:loc>" + img + "</image:loc>"));
        assert(readFileSync("docs" + new URL(img).pathname).length > 5000);
      }
      assert(homepage.includes('href="' + path + '"'));
      assert(html.includes('href="' + scene + '"'));
      assert(html.includes('href="' + (path === holiday ? comparison : holiday) + '"'));
      const links = picksIn(html);
      assert.equal(new Set(links).size, count);
      assert(links.every(href => href.includes("/dp/")));
      assert.equal(links[0], expected.get("andover-spinduo-2/SpinDuo 2 bundle"));
      assert.equal(html.includes("As an Amazon Associate"), !!trackingId);
      if (path === holiday) {
        assert.equal(links.length, 11);
        assert.equal(links[1],picksIn(jon)[0]);
        assert(html.includes('href="' + jonPath + '"'));
        assert.equal(new Set(meta.image).size,11);
        const sections = html.split('<section class="gift"').slice(1);
        assert.equal(sections.length,11);
        sections.forEach((part,i) => {
          const section = part.split("</section>")[0];
          assert(section.includes('src="' + new URL(meta.image[i]).pathname + '"'));
          assert.equal(picksIn(section).length,1);
          assert.equal(section.match(/class="photo-link"[^>]*href="([^"]+)"/)[1], links[i]);
        });
        assert.equal(meta.mainEntity.itemListElement.length, 11);
        for (const gift of meta.mainEntity.itemListElement)
          assert(html.includes('id="' + gift.url.split("#")[1] + '"'));
      }
    }
    for (const page of [
      ...read("sitemap.xml").matchAll(
        /<loc>https:\/\/buythesetup\.com(.*?)<\/loc>/g,
      ),
    ]) {
      const html = read(page[1].slice(1) + "index.html");
      assert.match(
        html,
        /href="https:\/\/www\.amazon\.com\/(?:dp\/|s\?)/,
        page[1],
      );
      for (const [a, href] of html.matchAll(
        /<a [^>]*href="(https:\/\/www\.amazon\.com\/(?:dp\/|s\?)[^"]*)"[^>]*>.*?<\/a>/gs,
      )) {
        const u = new URL(href.replaceAll("&amp;", "&"));
        assert.equal(a.includes("paid link"), !!trackingId);
        assert.equal(a.includes("sponsored"), !!trackingId);
        assert(a.includes("nofollow") && a.includes("noopener"));
        assert.equal(!!u.searchParams.get("tag"), !!trackingId);
        if (trackingId)
          assert(
            [trackingId, ...Object.values(setupTags)].includes(
              u.searchParams.get("tag"),
            ),
          );
        assert(
          /^\/dp\/[A-Z0-9]{10}$/.test(u.pathname) ||
            (u.pathname === "/s" && u.searchParams.get("k")?.trim()),
        );
      }
      for (const item of html.split('<div class="item"').slice(1))
        assert.match(
          item.split("</div></div>")[0],
          /href="https:\/\/(?:www\.amazon\.com\/|fieldandstream\.com\/1871-club")/,
          page[1],
        );
      for (const [link] of html.matchAll(
        /<a [^>]*href="https:\/\/fieldandstream\.com\/1871-club"[^>]*>.*?<\/a>/g,
      )) {
        assert.doesNotMatch(link, /paid link|sponsored|tag=/);
        assert.match(link, /Subscribe at Field/);
      }
    }
    const primary = picksIn(directory);
    let topicCount = 0,
      direct = 0,
      totalPicks = 0;

    compareFile("ideas/index.html");
    assert(read("sitemap.xml").includes("https://buythesetup.com/ideas/<"));
    assert.equal(books.length, 6);
    const topics = books.flatMap((b) => b.topics);
    assert.equal(new Set(topics.map((t) => t.collection)).size, 54);
    const covers = new Set();
    for (const b of books) {
      const url = pathOf(b),
        file = url.slice(1) + "index.html";
      compareFile(file);
      assert(
        read("sitemap.xml").includes("https://buythesetup.com" + url + "<"),
      );
      const html = read(file);
      for (const t of b.topics) {
        const id = topicID(t.collection);
        assert(directory.includes('href="' + url + "#" + id + '"'));
        assert(html.includes('id="' + id + '"') && html.includes(t.copy));
        if (t.guide !== null) assert(guides[t.guide]);
        const section = html
          .split('<section id="' + id + '">')[1]
          .split("</section>")[0];
        const picks = picksIn(section);
        assert.equal(picks.length, t.shop.length);
        assert.equal(primary[topicCount++], picks[0]);
        assert(picks.length >= 2);
        picks.forEach((href, i) => {
          const pick = t.shop[i];
          if (pick.ref) assert.equal(href, expected.get(pick.ref));
          else checkDestination(href, null, pick);
          if (href.includes("/dp/")) direct++;
          totalPicks++;
        });
      }
      for (const i of b.picks) {
        covers.add(i);
        assert(html.includes('href="' + guides[i].url + '"'));
      }
    }
    assert.equal(covers.size, guides.length);
    const hub = read("tools/index.html");
    assert.equal(topicCount, primary.length);
    assert.equal(picksIn(hub).length, tools.length);
    if (production)
      console.log(
        topicCount,
        "ideas,",
        totalPicks,
        "picks,",
        direct,
        "direct;",
        tools.length,
        "planner cards",
      );
    compareFile("tools/index.html");
    assert(read("sitemap.xml").includes("https://buythesetup.com/tools/<"));
    for (const [link] of tools) {
      assert(
        read("index.html").includes('href="' + link + '"') &&
          hub.includes('href="' + link + '"'),
      );
      const [page, hash] = link.split("#");
      const file = page.slice(1) + "index.html";
      compareFile(file);
      const html = read(file);
      assert(
        read("sitemap.xml").includes("https://buythesetup.com" + page + "<"),
      );
      if (hash) {
        assert(html.includes('id="' + hash + '"'));
        assert.equal(
          picksIn(html.split('id="' + hash + '"')[1].split("</section>")[0])
            .length,
          1,
        );
      }
      assert(html.includes('href="/tools/"'));
    }
    for (const pin of json("pins.json")) {
      const route = new URL(pin.destination).pathname;
      const html = read(route.slice(1) + "index.html");
      const href = html
        .match(/href="(https:\/\/www.pinterest.com[^"]+)"/)[1]
        .replaceAll("&amp;", "&");
      const q = new URL(href).searchParams;
      assert.equal(q.get("url"), pin.destination);
      assert(!/ai[ +]concept/i.test(html + q.get("description")));
      assert(q.get("description").includes("Concept."));
      assert.equal(
        q.get("media"),
        "https://buythesetup.com/pins/" + pin.slug + ".jpg?v=2",
      );
      assert(readFileSync("docs/pins/" + pin.slug + ".jpg").length > 5000);
      assert.equal(
        JSON.parse(html.split('application/ld+json">')[1].split("</script>")[0])
          .url,
        pin.destination,
      );
    }
    const catalog = JSON.parse(
      read("catalog.js").split(",data=")[1].slice(0, -1),
    );
    assert.equal(catalog.length, guides.length);
    for (const [n, items] of [
      [
        1,
        [
          [4, 0],
          [4, 1],
        ],
      ],
      [
        2,
        [
          [3, 0],
          [0, 4],
          [3, 1],
          [3, 2],
        ],
      ],
    ]) {
      const page = read(tools[n][0].slice(1) + "index.html");
      for (const [i, j] of items)
        assert(page.includes(catalog[i].items[j].link));
      assert.equal(
        page.includes(
          "As an Amazon Associate I earn from qualifying purchases.",
        ),
        !!trackingId,
      );
    }
    const planner = read("desk-size-calculator/index.html");
    for (const [g, i] of [
      [0, 0],
      [0, 4],
      [5, 1],
    ])
      assert(planner.includes(catalog[g].items[i].link));
    assert.equal(
      planner.includes(
        "As an Amazon Associate I earn from qualifying purchases.",
      ),
      !!trackingId,
    );
    assert(
      read("sitemap.xml").includes(
        "https://buythesetup.com/desk-size-calculator/",
      ),
    );
    for (const guide of guides) {
      assert(read("index.html").includes('href="' + guide.url + '"'));
      assert(
        read("sitemap.xml").includes(
          "https://buythesetup.com" + guide.url + "<",
        ),
      );
      compareFile(guide.url.slice(1) + "index.html");
      assert(
        read("sitemap.xml").includes(
          "<image:loc>https://buythesetup.com" + guide.img + "</image:loc>",
        ),
      );
      assert(readFileSync("docs" + guide.img.split("?")[0]).length > 5000);
      const meta = JSON.parse(
        read(guide.url.slice(1) + "index.html")
          .split('application/ld+json">')[1]
          .split("</script>")[0],
      );
      assert.deepEqual(
        meta.mainEntity.itemListElement.map((t) => t.name),
        guide.items.map((t) => t.name),
      );
    }
    for (const d of guides) {
      const page = read(d.url.slice(1) + "index.html");
      assert.equal(
        page.includes(
          "As an Amazon Associate I earn from qualifying purchases.",
        ),
        !!trackingId,
      );
      const links = [
        ...page.matchAll(
          /<a class="buy"[^>]*href="(https:\/\/(?:www\.amazon\.com\/[^"]+|fieldandstream\.com\/1871-club))">([^<]+)<\/a>/g,
        ),
      ];
      assert.equal(links.length, d.items.length);
      links.forEach(([full, href, label], j) => {
        const url = new URL(href.replaceAll("&amp;", "&"));
        assert.equal(
          catalog.find((g) => g.slug === d.slug).items[j].link,
          full,
        );
        const item = d.items[j],
          asin = conf.products[d.slug + "/" + item.key];
        if (item.publisher) {
          checkDestination(href, null, item);
          assert.doesNotMatch(full, /paid link|sponsored/);
          return;
        }
        assert.equal(url.pathname, asin ? "/dp/" + asin : "/s");
        assert.equal(
          url.searchParams.get("tag"),
          setupTags[d.slug] || trackingId || null,
        );
        if (!asin)
          assert.equal(url.searchParams.get("k"), item.query || item.key);
        assert.equal(label.includes("paid link"), !!trackingId);
        assert.equal(full.includes("sponsored"), !!trackingId);
        total++;
      });
    }
    assert.equal(read("catalog.js").split("www.amazon.com/").length - 1, total);
    console.log(total, trackingId ? "tagged" : "untagged", "links OK");
  }
} finally {
  rmSync(folder, { recursive: true, force: true });
}
