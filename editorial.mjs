export const comparison = "/reviews/andover-spinduo-2-vs-spinplay/";
export const holiday = "/holiday-gift-guide-2026/";
export const scene = "/setups/andover-spinduo-2/";
const duoImage = "/images/andover-spinduo-2.webp";
const travis = "/influencers/travis/";
const published = "2026-12-16";
const products = "https://www.andoveraudio.com/products/";
const picks = [
  {
    category: "Music", id: "spinduo", name: "Andover SpinDuo 2",
    ref: "andover-spinduo-2/SpinDuo 2 bundle",
    who: "For the person with a stack of records and nowhere to play them",
    copy: "Start with a record you both know all the words to. Wrap that first, then let them open the SpinDuo 2. The turntable sits on its own powered speaker, and both come in one bundle. When the last song ends, the arm goes home on its own.",
    check: "Look for 18 inches of width, more than 13½ inches of depth for the cables and space to lift the lid. If they already have a turntable they love, give them the album on its own.",
  },
  {
    category: "Beauty", id: "brush", name: "Wet Brush detangling brush in pink", asin: "B0797BD6PC",
    who: "For the swimmer who always packs a towel and forgets the brush",
    copy: "A second brush that lives in the swim bag saves a trip back to the bathroom on the way out. The flexible bristles give a little when they meet a knot, and the pink handle is easy to find under a pile of dark gear.",
    check: "Check their routine first. Someone who detangles curls with a wide-tooth comb may want another comb instead.",
  },
  {
    category: "Wellness", id: "mask", name: "MZOO contoured sleep mask", asin: "B07KC5DWCC",
    who: "For the light sleeper who shares a room with a reader",
    copy: "The shape is the point. Recesses over the eyes leave room to blink while a partner finishes one more chapter. Tuck it into a carry-on pocket before an early flight.",
    check: "The raised sides take up more space against a pillow than a flat fabric mask. Fit around the nose matters, so keep the gift receipt.",
  },
  {
    category: "Reading", id: "light", name: "Glocusent rechargeable neck reading light", asin: "B07WNRN9WQ",
    who: "For the other half of that bedtime arrangement",
    copy: "Two bendable arms put a light on each page of a paperback without weighing down the cover. Start with the warmest setting and point both beams down into the fold.",
    check: "It’s also handy for dark yarn on a winter evening. Skip it for someone who dislikes wearing anything around the neck.",
  },
  {
    category: "Health & fitness", id: "bands", name: "Fit Simplify resistance loops", ref: "small-apartment-home-gym/Fit Simplify loop bands",
    who: "For the regular at the gym who spends half the month in hotels",
    copy: "Five resistance levels fold into a pouch that fits inside a sneaker. That makes this an easy gift for someone who already uses short loops in a warm-up and misses them on the road.",
    check: "These are short latex loops. If they use long bands with handles or avoid latex, leave this set on the shelf.",
    more: ["/setups/small-apartment-home-gym/", "Plan a small home gym"],
  },
  {
    category: "Tech", id: "speaker", name: "JBL Go 4 Bluetooth speaker", ref: "porcelain-throne-room/Bluetooth speaker",
    who: "For the friend who takes the playlist from room to room",
    copy: "A small speaker with a built-in loop can hang from a daypack or sit on the windowsill while dinner comes together. Make a playlist of songs from a trip you took together and put the link in the card.",
    check: "Think one kitchen or a picnic table. For a dance party in a big room, go larger.",
  },
  {
    category: "Coffee", id: "coffee", name: "Hario V60 ceramic dripper 02", ref: "pour-over/Hario V60 Ceramic",
    who: "For the first person awake in the house",
    copy: "The white ceramic cone sits right on a mug, so making coffee for one doesn’t mean washing a whole pot. Give them a bag from a local roaster and write your favorite brewing ratio on the bag.",
    check: "Check for size 02 V60 filters. The flat-bottom papers they use in a drip machine won’t fit the cone.",
    more: ["/setups/pour-over/#coffee-ratio", "Find filters and calculate a first pour"],
  },
  {
    category: "Kitchen", id: "zester", name: "Microplane Classic zester", asin: "B00004S7V8",
    who: "For the cook who asks what the sauce is missing",
    copy: "Wrap it with a lemon and a handwritten recipe for lemon butter pasta. A few passes over the fine teeth put fragrant zest straight into the butter. It earns its drawer space again the next morning with nutmeg over coffee.",
    check: "This is the fine grater. A cook who needs a pile of shredded cheddar will be happier with a box grater.",
  },
  {
    category: "Art", id: "paper", name: "Canson XL watercolor pad, 9 × 12 inches", ref: "overhead-phone-filming/Cold-press watercolor pad",
    who: "For the painter saving the good paper for later",
    copy: "Thirty sheets give them room to try a sky three different ways. Slip a photo of a place you visited together under the cover as a first prompt.",
    check: "A pad is a good refill for someone who already has paints and brushes. For a beginner, bring your own supplies and paint together.",
    more: ["/setups/overhead-phone-filming/", "Set up a phone to film a painting"],
  },
  {
    category: "Family games", id: "game", name: "Gamewright Sushi Go!", asin: "B00J57VU44",
    who: "For the host with fifteen minutes between dinner and dessert",
    copy: "Everyone picks a card, then passes the rest of their hand around the table. The fun starts when you realize exactly who’s been hanging on to the dumplings.",
    check: "The original game seats two to five. Count the regulars around the table before you buy it.",
  },
  {
    category: "Creative tech", id: "headphones", name: "Sony MDR-7506 wired headphones", ref: "podcast-studio/Sony MDR-7506",
    who: "For the person who just recorded a first podcast",
    copy: "A closed-back pair lets a new host listen to the microphone feed while recording. The long coiled cable leaves room to reach across the desk for the controls. Offer to be the first guest.",
    check: "Look for a headphone jack on their interface or recorder. For a Bluetooth-only commute, pass on these.",
    more: ["/setups/podcast-studio/", "See the two-person podcast setup"],
  },
];

export const stories = [
  {
    url: holiday, img: "/images/holiday-gift-guide-2026.webp",
    alt: "A ribbon-wrapped record, ceramic coffee dripper, resistance bands and a painted evergreen card on green linen.",
    label: "Holiday 2026", title: "2026 Holiday Gift Guide · 11 Picks for Music, Tech & Wellness",
    heading: "The 2026 holiday gift guide", teaser: "11 gifts for the people on your list",
    description: "Our top holiday gift is the Andover SpinDuo 2. Find ten more picks for beauty, wellness, fitness, tech, coffee, art and game night.",
    keywords: picks.map(p => p.category + " " + p.name).join(" "),
  },
  {
    url: comparison, img: duoImage,
    alt: "SpinDuo 2 concept with the turntable stacked on its powered speaker and an LP playing.",
    label: "Travis’s pick", title: "Andover SpinDuo 2 vs. SpinPlay | Travis’s Pick",
    heading: "Andover SpinDuo 2 vs. SpinPlay", teaser: "Which record player would Travis buy?",
    description: "Travis compares the Andover SpinDuo 2 bundle and SpinPlay on price, shelf space, setup and tonearm return. See which record player fits your home.",
    keywords: "Travis spin duo 2 vinyl record player turntable comparison review",
  },
];

export const highlights = `<nav class="highlights" aria-label="Latest buying guides">${stories.map(s =>
  `<a href="${s.url}"><img width="132" height="88" src="${s.img}" alt=""><div><small>${s.label}</small><strong>${s.teaser} →</strong></div></a>`).join("")}</nav>`;

export function editorialSchema(path, origin) {
  const story = stories.find(s => s.url === path);
  if (!story) return {};
  const publisher = { "@type": "Organization", name: "BuyTheSetup", url: origin + "/" };
  return {
    "@type": "Article", headline: story.heading,
    mainEntityOfPage: origin + path, datePublished: published, dateModified: published,
    author: path === comparison ? { "@type": "Person", name: "Travis", url: origin + travis } : publisher,
    publisher,
    breadcrumb: {
      "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "BuyTheSetup", item: origin + "/" },
        { "@type": "ListItem", position: 2, name: story.heading, item: origin + path },
      ],
    },
    ...(path === holiday ? { mainEntity: {
      "@type": "ItemList", numberOfItems: picks.length,
      itemListElement: picks.map((p,i) => ({
        "@type": "ListItem", position: i+1, name: p.name, url: origin + path + "#" + p.id,
      })),
    }} : { about: ["SpinDuo 2","SpinPlay"].map(name => ({ "@type": "ProductModel", name: "Andover " + name })) }),
  };
}

export function writeStories({ page, write, inventory, shoppingItem, disclosure, esc }) {
  const shop = p => (p.ref ? inventory.get(p.ref) : shoppingItem(p)).compact;
  const duo = shop(picks[0]);
  const play = shop({ name: "Andover SpinPlay all-in-one record player", asin: "B0G2CQKB11" });
  const review = `
    <section class="story-shop" aria-label="Shop the comparison">${duo}${play}</section>
    <h2>What happens when dinner interrupts side A?</h2>
    <p>That’s my tie-breaker. Put on a record while you make dinner and there’s a good chance the last song will end just as everyone sits down. The SpinDeck 2 lifts the arm and takes it back to its rest. The SpinPlay stops the platter, and you return the arm yourself. Neither one flips the record for you.</p>
    <p>I’d happily spend a few extra minutes setting up the SpinDuo 2 once to get that small convenience every time I play a side.</p>
    <table><caption>SpinDuo 2 and SpinPlay at a glance</caption>
    <thead><tr><th scope="col">What matters</th><th scope="col">SpinDuo 2</th><th scope="col">SpinPlay</th></tr></thead>
    <tbody>${[
      ["Andover US price", "$588", "$729"],
      ["Footprint", "18 × 13½ in", "18 × 13½ in"],
      ["Closed height", "About 8 in stacked", "6¾ in"],
      ["First setup", "Connect deck to base and set tonearm", "One power cord, preset tracking force"],
      ["End of side", "Arm lifts and returns", "Platter stops"],
      ["Changing turntables", "Keep the speaker base", "Deck is built in"],
    ].map(([a,b,c])=>`<tr><th scope="row">${a}</th><td>${b}</td><td>${c}</td></tr>`).join("")}</tbody></table>
    <p class="story-note">Prices from <a href="https://www.andoveraudio.com/pages/complete-systems">Andover’s US lineup</a>, checked December 16, 2026. Retail prices and stock can change. Stacked height uses the sum of the two published component heights.</p>
    <h2>One footprint, two ways to use it</h2>
    <p>Andover calls the bundle the <a href="${products}spinduo-record-player-system">SpinDuo System</a>. Look for <strong>SpinDuo 2</strong> with the SpinDeck 2 and standard SpinBase 2 in the listing. You buy them together. The speaker is also the platform, so there’s no need to make room for a receiver or find a shelf for a second speaker.</p>
    <p>Here’s where I’d take out a tape measure. On a 24-inch-wide cabinet, either player leaves six inches total at the sides. Switching to the <a href="${products}spinplay-all-in-one-record-player">SpinPlay</a> saves about an inch and a quarter in height. If the lid hits a shelf above, even that shorter cabinet may be awkward. I’d use an open top and give the cables space at the back.</p>
    <p><a href="${scene}">See the SpinDuo 2 scene and check your shelf →</a></p>
    <h2>What does the extra $141 buy?</h2>
    <p>With the SpinPlay, you pay for a turntable and speakers in one cabinet. That’s appealing if you’re giving it to someone who wants to plug in one cord, put on a record and lower the needle. The SpinDuo 2 needs power for both pieces, an audio connection and tonearm setup.</p>
    <p>Both play 33⅓ and 45 rpm records, support two-way Bluetooth and have an optical input. <a href="https://www.andoveraudio.com/blogs/andover-audio-blog/the-ultimate-guide-to-buying-an-andover-audio-spin-system">Andover describes the same speaker design</a> in the SpinPlay and SpinBase 2. I wouldn’t spend the difference expecting a jump in sound quality on that evidence alone.</p>
    <p>There’s a good case for the SpinPlay on its own merits. <a href="https://www.popularmechanics.com/technology/gear/a73963431/andover-spinplay-record-player-review/">Tom Price at Popular Mechanics</a> liked its warmth and volume, though auto-stop sometimes cut a song short in his testing. <a href="https://www.ecoustics.com/reviews/andover-spinplay/">eCoustics’ review</a> also explains how the arm behaves at the end of a side.</p>
    <h2>My pick for a first system</h2>
    <p>I’d take the SpinDuo 2 and put the savings toward records. If the vinyl collection grows into a serious hobby, the deck and speaker can go their separate ways. Even if they stay together for years, I get the automatic return from day one.</p>
    <p>Already have a turntable you like? Start with <a href="/turntable-speaker-setup/">the speaker connection guide</a>. You may only need powered speakers.</p>
    ${duo}
    <p class="story-note">How I chose · This comparison draws on published specifications, manufacturer pricing and independent listening reports. The verdict is an editorial judgment based on that research.</p>
    <a class="story-next" href="${holiday}">Explore all 11 holiday gift picks →</a>`;

  const gifts = `
    <nav class="gift-jumps" aria-label="Find a gift by interest">${picks.map(p => `<a href="#${p.id}">${esc(p.category)}</a>`).join("")}</nav>
    ${picks.map((p,i) => `<section class="gift" id="${p.id}">
      <div class="story-label">${String(i+1).padStart(2,"0")} · ${i ? esc(p.category) : "Top gift of 2026"}</div>
      <h2>${esc(p.name)}</h2>
      ${i ? "" : `<a href="${scene}"><img src="${duoImage}" width="1536" height="1024" alt="${stories[1].alt}" loading="lazy"></a>`}
      <h3>${p.who}</h3>
      <p>${p.copy}</p><p><strong>Before you buy</strong> · ${p.check}</p>
      ${i ? "" : `<p><a href="${comparison}">Read Travis’s SpinDuo 2 vs. SpinPlay comparison</a> or <a href="${scene}">shop the listening setup</a>.</p>`}
      ${shop(p)}
      ${p.more ? `<p class="story-note"><a href="${p.more[0]}">${p.more[1]} →</a></p>` : ""}
    </section>`).join("")}
    <a class="story-next" href="/#gallery">Explore all setups →</a>`;
  for (const s of stories) {
    const isReview = s.url === comparison;
    const body = `<main class="story-page"><article>
      <div class="story-top"><div>
      <div class="story-label">${isReview ? "Record players · Editorial comparison" : "BuyTheSetup recommends · 11 picks"}</div>
      <h1>${s.heading.replace("SpinDuo 2", "<span>SpinDuo 2</span>")}</h1>
      <div class="byline">By ${isReview ? `<a href="${travis}">Travis</a>` : '<a href="/about/">BuyTheSetup</a>'} · <time datetime="${published}">December 16, 2026</time></div>
      <p>${isReview ? 'I’d buy the <strong>SpinDuo 2</strong>. It takes up the same space on a sideboard, returns the tonearm for you and saves $141 at Andover’s published prices. I’d choose the SpinPlay for someone who wants one power cord and the easiest first play.' : 'Our top gift is the <a href="#spinduo">Andover SpinDuo 2</a>. For everyone else, start with a small detail you’ve noticed. Who keeps borrowing a hairbrush? Who’s still reading when the lights go out?'}</p>
      </div><figure><img src="${s.img}" width="1536" height="1024" alt="${s.alt}" fetchpriority="high"><figcaption>Concept · ${isReview ? "The SpinDuo 2 setup" : "Holiday picks"} · Products may differ from the illustration.</figcaption></figure></div>
      <div class="story-copy">${disclosure ? `<small>${disclosure}</small>` : ""}${isReview ? review : gifts}</div>
      </article></main>`;
    write(s.url.slice(1)+"index.html",page(s.url,s.title,s.description,s.img,body.replace(/^ +$/gm, "")));
  }
}
