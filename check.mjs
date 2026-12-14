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
const folder = mkdtempSync(join(tmpdir(), "setup-"));
const json = (name) => JSON.parse(readFileSync(name, "utf8"));
const guides = json("setups.json"),
  conf = json("amazon.json");
try {
  mkdirSync(join(folder, "docs"));
  for (const f of [
    "setups.json",
    "header.html",
    "footer.html",
    "planner.html",
    "pins.json",
    "build.mjs",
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
          /<a class="buy"[^>]*href="(https:\/\/www.amazon.com[^"]+)">([^<]+)<\/a>/g,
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
