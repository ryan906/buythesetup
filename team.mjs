export const people = [
  {
    name: "Travis",
    path: "/influencers/travis/",
    focus: "Lifestyle, wellness & waterskiing",
    portrait: "travis",
    portraitAlt: "Travis in glasses and a dark polo",
    portraitCredit: "Portrait courtesy of Travis",
    scene: "travis-lake",
    sceneAlt: "Travis slalom waterskiing on Lake Washington",
    sceneCredit: "Slalom on Lake Washington",
    intro:
      "Travis helps families fit more movement into the week, from a quick workout at home to a morning on the lake.",
    bio: "Travis is a lifestyle, wellness and waterskiing influencer based in the United States. He loves slalom waterskiing and spending time with his wife and kids. When a family has half an hour together, how much of it goes to getting the gear out and putting it away? That’s the question he brings to each setup.",
    angle:
      "Take a folding exercise bench. If putting it away means clearing the hallway and digging through a closet, a short workout turns into a project. For Travis, finding a spot within easy reach is as important as choosing the bench.",
    exercise: "Try a dry run",
    action:
      "Set a timer and take out everything you need for your next workout. Then put it all back. If one step takes longer than the rest, change that part first. Sometimes moving the mat to the front of the closet is enough.",
    relatedTitle: "Make time for movement",
    picks: [10, 11, 16],
  },
  {
    name: "Jon",
    path: "/influencers/jon/",
    focus: "Financial wellness",
    portrait: "jon-dinner",
    portraitAlt: "Jon enjoying crab legs in a restaurant booth",
    portraitCredit: "Crab dinner",
    scene: "jon-desk",
    sceneVersion: 2,
    sceneAlt:
      "Jon in glasses and a navy blazer reviewing budget spreadsheets at his desk",
    sceneCredit: "A budget check at home",
    intro:
      "Jon helps people work out what they already have, what’s worth buying first and what can wait.",
    bio: "Jon is a financial wellness influencer based in the United States. He loves spending time with his wife and kids. His take on a household budget starts with the experiences a family wants to make room for, whether that’s dinner out together or a new hobby at home.",
    angle:
      "A coffee setup is a good example. You might already have a kettle, a mug and a scale tucked into three different cupboards. Put them together and the shopping list gets shorter. That’s the part of financial wellness Jon brings to BuyTheSetup, one everyday decision at a time.",
    exercise: "Build a smaller shopping list",
    action:
      "Open a setup, choose Essentials and check “I own this” for anything you can reuse. Under “Plan my budget,” enter the most you’d spend on each remaining item. Compare that total with the cost of trying the hobby once using borrowed gear.",
    relatedTitle: "Start with what you own",
    picks: [9, 22, 21],
  },
];
const img = (id) => "/images/team/" + id + ".webp";
export const teamPaths = [
  "/about/",
  "/influencers/",
  ...people.map((p) => p.path),
];
export const teamSearch = people.map((p) => [
  p.path,
  p.name,
  p.focus,
  img(p.portrait),
]);
export function teamSchema(path, origin) {
  const person = (p) => ({
    "@type": "Person",
    name: p.name,
    url: origin + p.path,
    image: origin + img(p.portrait),
    description: p.intro,
  });
  if (path === "/about/")
    return {
      "@type": "AboutPage",
      mainEntity: {
        "@type": "Organization",
        name: "BuyTheSetup",
        url: origin + "/",
      },
    };
  if (path === "/influencers/")
    return {
      "@type": "CollectionPage",
      mainEntity: {
        "@type": "ItemList",
        itemListElement: people.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: person(p),
        })),
      },
    };
  const p = people.find((p) => p.path === path);
  if (p) return { "@type": "ProfilePage", mainEntity: person(p) };
}
function photos(p) {
  return `<div class="portraits">
  <figure><img width="800" height="600" src="${img(p.portrait)}" alt="${p.portraitAlt}"><figcaption>${p.portraitCredit}</figcaption></figure>
  <figure><img width="1536" height="1024" src="${img(p.scene)}${p.sceneVersion ? "?v=" + p.sceneVersion : ""}" alt="${p.sceneAlt}"><figcaption>${p.sceneCredit}</figcaption></figure>
  </div>`;
}
export function teamPages({ page, write, card, data, disclosure, quickShop, comparison, brushReview }) {
  const put = (route, title, desc, cover, body) =>
    write(
      route.slice(1) + "index.html",
      page(route, title, desc, cover, `<main class="team-page">${body}</main>`),
    );
  put(
    "/about/",
    "About us",
    "Meet the small team of influencers behind BuyTheSetup and learn how our gear checklists, planning tools and affiliate links work.",
    data[0].img,
    `
    <div class="about-grid">
    <div><div class="team-label">BuyTheSetup</div><h1>About us</h1>
    <p class="team-lead">We’re a small team of influencers who love helping people find their next setup.</p>
    <p>Maybe it’s a coffee bar on the only free stretch of kitchen counter. Maybe it’s a home gym that has to disappear before dinner. We start with the space you have, the things you already own and what you’d like to do more often.</p>
    <a class="team-link" href="/influencers/">Meet Travis and Jon <span>→</span></a></div>
    <a class="about-photo" href="/influencers/">${people.map((p) => `<figure><img src="${img(p.portrait)}" alt="${p.portraitAlt}"><figcaption>${p.name}</figcaption></figure>`).join("")}</a></div>
    <div class="about-details">
    <section><h2>How to use a guide</h2><p>Pick <a href="/ideas/">an idea</a> and try the first step before buying anything. Use <a href="/tools/">a planning tool</a> to check your measurements. In a shopping list, select Essentials, mark what you own and set a spending limit for what’s left.</p><div class="guide-example">Already have a kettle and scale? Open the <a href="${data[9].url}">pour-over guide</a> and cross them off your list.${quickShop(data[9])}</div></section>
    ${disclosure ? `<section><h2>How we earn money</h2><p>We earn commissions from qualifying purchases through our Amazon links. We label paid shopping links. When you follow one, Amazon receives our affiliate tag and may use cookies to attribute a purchase.</p></section>` : ""}
    <section id="privacy"><h2>Privacy</h2><p>Saved setups, budget entries and checklists stay in your browser. Clear this site’s browser data to remove them. GitHub Pages hosts the pages you visit.</p><p>We count visits and paid shopping link clicks by referral source. We use tab storage to remember the source and the time of your last page view or shopping click. Credit expires after 30 minutes of inactivity. Our counter on ChatGPT Sites receives the source and event type and saves monthly totals. We don’t assign visitor IDs or send the counter your shopping list, the product you clicked or any purchase details.</p><p><a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub privacy statement ↗</a> &nbsp; <a href="https://www.amazon.com/gp/help/customer/display.html?nodeId=GX7NJQ4ZB8MHFRNJ">Amazon privacy notice ↗</a></p></section>
    </div>`,
  );
  put(
    "/influencers/",
    "Our influencers",
    "Meet Travis and Jon, the people behind BuyTheSetup’s approach to active family life, wellness and everyday spending.",
    img("travis-lake"),
    `
    <div class="team-heading"><div class="team-label"><a href="/about/">About us</a></div><h1>Our influencers</h1></div>
    <div class="team-pair">${people.map((p) => `<section class="team-entry"><a href="${p.path}">${photos(p)}<div class="name-line"><h2>${p.name}</h2><span aria-hidden="true">↗</span></div></a><div class="specialty">${p.focus}</div><p>${p.intro}</p><a class="team-link" href="${p.path}">Meet ${p.name} <span>→</span></a></section>`).join("")}</div>
    <section class="team-guides"><h2>Explore related setups</h2><div class="grid more">${[10, 9, 21].map(card).join("")}</div></section>`,
  );
  for (const p of people) {
    const next = people.find((x) => x !== p);
    put(
      p.path,
      p.name + " | " + p.focus,
      p.intro,
      img(p.portrait),
      `
    <div class="bar"><a href="/influencers/">← All influencers</a><a class="next-person" href="${next.path}">Meet ${next.name} →</a></div>
    <div class="profile-title"><h1>${p.name}</h1><div class="specialty">${p.focus}</div></div>
    ${photos(p)}
    <div class="bio-row"><div class="bio"><h2>About ${p.name}</h2><p>${p.bio}</p><p>${p.angle}</p></div>
    <aside><h2>${p.exercise}</h2><p>${p.action}</p><a class="team-link" href="${data[p.picks[0]].url}${p.name === "Jon" ? "#shop" : ""}">${data[p.picks[0]].topic} <span>→</span></a></aside></div>
${p.name === "Travis" ? `<a class="companion" href="${comparison}"><strong>Travis’s record player pick</strong><span>Andover SpinDuo 2 vs. SpinPlay →</span></a>` : `<a class="companion" href="${brushReview}"><strong>Jon’s holiday gift pick</strong><span>Read his Wet Brush Original Detangler review →</span></a>`}
    <h2>${p.relatedTitle}</h2><div class="grid more">${p.picks.map(card).join("")}</div>`,
    );
  }
}
