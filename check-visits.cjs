const fs = require("node:fs"),
  vm = require("node:vm"),
  assert = require("node:assert/strict");
const js = fs.readFileSync("docs/visits.js", "utf8");
let stored,
  now = 1,
  counts = [];
function page(search, referrer = "") {
  const listeners = {};
  vm.runInNewContext(js, {
    Date: { now: () => now },
    location: {
      hostname: "buythesetup.com",
      origin: "https://buythesetup.com",
      search,
    },
    URLSearchParams,
    sessionStorage: { getItem: () => stored, setItem: (_, v) => (stored = v) },
    fetch: (_, opts) => {
      counts.push(opts.body);
      assert.equal(opts.credentials, "omit");
      assert.equal(opts.referrerPolicy, "no-referrer");
      return Promise.resolve();
    },
    document: { referrer, addEventListener: (k, f) => (listeners[k] = f) },
  });
  return (button = 0, hostname = "www.amazon.com") => {
    const type = button === 0 ? "click" : "auxclick";
    listeners[type]({
      button,
      type,
      isTrusted: true,
      target: { closest: () => ({ hostname }) },
    });
  };
}
page("?via=travis");
page("", "https://buythesetup.com/")();
page("?via=travis")();
page("?via=jon")(1);
page("")(2);
page("")(0, "another.example");
page("", "https://www.google.com/")();
stored = undefined;
page("?via=unrecognized")();
stored = undefined;
page("")();
page("?via=travis");
now += 31 * 60000;
page("")();
assert.deepEqual(counts, [
  "travis:visit",
  "travis:click",
  "travis:click",
  "jon:visit",
  "jon:click",
  "site:visit",
  "site:click",
  "site:visit",
  "site:click",
  "site:visit",
  "site:click",
  "travis:visit",
  "site:visit",
  "site:click",
]);
console.log("Referral visits and shopping clicks passed");
