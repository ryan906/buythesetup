export const comparison = "/reviews/andover-spinduo-2-vs-spinplay/";
export const holiday = "/holiday-gift-guide-2026/";
export const scene = "/setups/andover-spinduo-2/";
export const brushReview = "/reviews/wet-brush-original-detangler/";
const jon = "/influencers/jon/";
const photo = id => "/images/products/" + id + ".webp";
const brandBrush = "https://wetbrush.com/products/original-detangler-frost-pink";
// Each product has a small, local editorial image and a visible source credit.
const photos = {
  spinduo: ["Andover Audio", "https://www.andoveraudio.com/products/spinduo-record-player-system", "SpinDeck 2 on its black SpinBase 2 speaker, with the clear lid raised."],
  play: ["Andover Audio", "https://www.andoveraudio.com/products/spinplay-all-in-one-record-player", "Black SpinPlay with its integrated turntable, solid cover and remote."],
  brush: ["Wet Brush", brandBrush, "Wet Brush Original Detangler in Frost Pink in its retail box."],
  mask: ["MZOO", "https://mzoostore.com/products/mzoo-contoured-sleep-mask", "Black contoured eye mask with recessed eye cups and carrying pouch."],
  light: ["Glocusent", "https://glocusent.com/products/glocusent-eyecaring-led-neck-reading-light-gray", "Gray rechargeable reading light with two flexible arms."],
  bands: ["Fit Simplify", "https://www.fitsimplify.com/product/best-resistance-loop-band-set/", "Five color-coded resistance loops and their carrying pouch."],
  speaker: ["JBL", "https://www.jbl.com/JBLGO4BLKAM.html", "Black JBL Go 4 speaker with its fabric loop."],
  coffee: ["Hario USA", "https://www.hario-usa.com/collections/drippers/products/v60-ceramic-coffee-dripper-02-classic", "White Hario V60 ceramic cone with a handle and round base."],
  zester: ["Microplane", "https://microplane.com/products/black-classic-stainless-steel-zester-and-grater", "A cook zesting a lemon on a Microplane Classic grater."],
  paper: ["Canson", "https://us.canson.com/xl-watercolor-usa", "Blue cover of the 9 × 12 inch wirebound Canson XL watercolor pad."],
  game: ["Gamewright", "https://www.gamewright.com/product/Sushi-Go", "Sushi Go! tin and illustrated cards."],
  headphones: ["Sony", "https://www.sony.co.jp/en/Products/proaudio/en/headphones/", "Sony MDR-7506 black wired studio headphones."],
};
function figure(id, priority = false, item) {
  const [brand, source, alt] = photos[id];
  const img = `<img src="${photo(id)}" width="480" height="480" alt="${alt}" ${priority ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
  const model = priority && id !== "brush" ? `<strong>${id === "play" ? "SpinPlay" : "SpinDuo 2"}</strong>` : "";
  return `<figure class="product-photo">${item ? item.photoLink(img) : img}<figcaption>${model}Photo · <a href="${source}">${brand}</a></figcaption></figure>`;
}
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
    category: "Beauty", id: "brush", name: "Wet Brush Original Detangler in Frost Pink", asin: "B0DMZXFBR3",
    who: "For the parent on hair duty",
    copy: "Jon calls the Wet Brush a lifesaver for brushing his little girl’s hair. The flexible bristles bend as they meet a knot, and the brush works on wet or dry hair. It’s small enough to tuck into a stocking.",
    check: "Choose the full-size Original Detangler. The compact travel brush and the vented styling brush are different models.",
    more: [brushReview, "Read Jon’s Wet Brush review"],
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
    category: "Art", id: "paper", name: "Canson XL wirebound watercolor pad, 9 × 12 inches", asin: "B01GTR6GHS",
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
    url: holiday, img: photo("spinduo"), images: picks.map(p => photo(p.id)),

    label: "Holiday 2026", title: "2026 Holiday Gift Guide · 11 Picks for Music, Tech & Wellness",
    heading: "The 2026 holiday gift guide", teaser: "11 gifts for the people on your list",
    description: "Our top holiday gift is the Andover SpinDuo 2. Find ten more picks for beauty, wellness, fitness, tech, coffee, art and game night.",
    keywords: picks.map(p => p.category + " " + p.name).join(" "),
  },
  {
    url: comparison, img: photo("play"), images: [photo("spinduo"), photo("play")],
    author: "Travis", profile: travis,
    label: "Travis’s pick", title: "Andover SpinDuo 2 vs. SpinPlay | Travis’s Pick",
    heading: "Andover SpinDuo 2 vs. SpinPlay", teaser: "Which record player would Travis buy?",
    description: "Travis compares sound quality, bass, stereo separation, setup and price on the Andover SpinDuo 2 and SpinPlay. See when two separate speakers are worth it.",
    keywords: "Travis spin duo 2 vinyl sound quality bass stereo speakers record player turntable comparison review",
  },
  {
    url: brushReview, img: photo("brush"), author: "Jon", profile: jon,
    label: "Jon’s pick", title: "Wet Brush Original Detangler Review | A Dad’s Pick",
    heading: "Wet Brush Original Detangler review", teaser: "A dad’s take on the Wet Brush",
    description: "Jon reviews the Wet Brush Original Detangler and explains why it’s been a lifesaver for brushing his daughter’s hair. A practical stocking stuffer for parents.",
    keywords: "Jon hair brush detangler pink original wetbrush family dad mom kids stocking stuffer holiday gift review",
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
    author: story.author ? { "@type": "Person", name: story.author, url: origin + story.profile } : publisher,
    image: (story.images || [story.img]).map(src => origin + src),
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
        "@type": "ListItem", position: i+1, name: p.name, image: origin + photo(p.id), url: origin + path + "#" + p.id,
      })),
    }} : path === brushReview ? { about: { "@type": "Thing", name: "Wet Brush Original Detangler" } } : { about: ["SpinDuo 2","SpinPlay"].map(name => ({ "@type": "ProductModel", name: "Andover " + name })) }),
  };
}

export function writeStories({ page, write, inventory, shoppingItem, disclosure, esc }) {
  const itemFor = p => p.ref ? inventory.get(p.ref) : shoppingItem(p);
  const shop = p => itemFor(p).compact;
  const duo = shop(picks[0]);
  const play = shop({ name: "Andover SpinPlay all-in-one record player", asin: "B0G2CQKB11" });
  const review = `
    <section class="story-shop" aria-label="Shop the comparison">${duo}${play}</section>
    <h2>Which sounds better?</h2>
    <p><strong>I’d call it a draw for everyday listening.</strong> Both are unusually convincing for a record player that fits on one shelf. What I care about in a shared room is whether I can still follow the singer and the bass line when I get up from the couch. That’s where these two have the same advantage.</p>
    <p><a href="https://www.andoveraudio.com/blogs/andover-audio-blog/the-ultimate-guide-to-buying-an-andover-audio-spin-system">Andover confirms that the SpinPlay uses the same speaker design as the SpinBase 2</a> in the standard SpinDuo 2 bundle. Each has two oval woofers and two soft-dome tweeters, 70 watts of amplification in total and a 270° spread. The idea is to cover a broad area, so you can move around and still hear the vocal clearly.</p>
    <h3>What reviewers heard on the SpinDuo 2’s speaker</h3>
    <p>In <a href="https://www.techhifi.com/post/hands-on-with-the-andover-audio-spinbase-2-our-demo-unit-just-made-us-fall-in-love-with-vinyl-all-o">Tech HiFi’s SpinBase 2 demo</a>, the retailer’s staff could hear the texture of the upright bass on Oliver Nelson’s “Stolen Moments.” With Fleetwood Mac’s <em>Rumours</em> playing, Stevie Nicks’ voice stayed clear when they moved off to the side. That’s a useful test for a speaker that might spend its life on a dining room sideboard.</p>
    <h3>What reviewers heard on the SpinPlay</h3>
    <p><a href="https://www.popularmechanics.com/technology/gear/a73963431/andover-spinplay-record-player-review/">Tom Price at Popular Mechanics</a> heard a warm, powerful sound with clear piano notes and a remarkably expressive vocal on Billy Joel’s “New York State of Mind.” <a href="https://www.ecoustics.com/reviews/andover-spinplay/">Ian White at eCoustics</a> found that voices held their place in the center and the music reached beyond the cabinet. On electronic tracks he wanted sharper definition between bass notes.</p>
    <p>Those are separate listening reports. The SpinBase 2 demo tells us about the speaker in the bundle, and the SpinPlay reviews cover the whole player. The shared hardware makes a close match plausible. I wouldn’t claim the two turntables sound identical without hearing them side by side at the same volume.</p>
    <h3>When would I buy separate speakers?</h3>
    <p>Try a familiar live album. If the thrill for you is hearing the piano well to the left and the guitar several feet to the right, give yourself <a href="/setups/vinyl-listening/">two speakers you can move apart</a>. Wide coverage and precise stereo placement are different things. Andover lists a 60 Hz lower limit for both systems, so I’d also budget for a subwoofer if feeling the lowest synth notes is essential.</p>
    <p>For most people playing records in a bedroom, study or shared living room, I’d be comfortable recommending either one on sound. I’d make the final choice on what happens before and after the music.</p>
    <h2>What happens when dinner interrupts side A?</h2>
    <p>That’s my tie-breaker. Put on a record while you make dinner and there’s a good chance the last song will end just as everyone sits down. The SpinDeck 2 lifts the arm and takes it back to its rest. The SpinPlay stops the platter, and you return the arm yourself. Neither one flips the record for you.</p>
    <p>I’d happily spend a few extra minutes setting up the SpinDuo 2 once to get that small convenience every time I play a side.</p>
    <table><caption>SpinDuo 2 and SpinPlay at a glance</caption>
    <thead><tr><th scope="col">What matters</th><th scope="col">SpinDuo 2</th><th scope="col">SpinPlay</th></tr></thead>
    <tbody>${[
      ["Andover US price", "$588", "$729"],
      ["Speaker system", "SpinBase 2 · 4 drivers, 70 W", "Same design · 4 drivers, 70 W"],
      ["Rated frequency range", "60 Hz–20 kHz", "60 Hz–20 kHz"],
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
    <p><a href="${scene}">Visit the Compact Vinyl Room and check your shelf →</a></p>
    <h2>What does the extra $141 buy?</h2>
    <p>With the SpinPlay, you pay for a turntable and speakers in one cabinet. That’s appealing if you’re giving it to someone who wants to plug in one cord, put on a record and lower the needle. The SpinDuo 2 needs power for both pieces, an audio connection and tonearm setup.</p>
    <p>Both play 33⅓ and 45 rpm records, support two-way Bluetooth and have an optical input. One detail for fans of long album sides is that Price found the SpinPlay’s auto-stop occasionally cut the final song short.</p>
    <h2>My pick for a first system</h2>
    <p>I’d take the SpinDuo 2 and put the savings toward records. If the vinyl collection grows into a serious hobby, the deck and speaker can go their separate ways. Even if they stay together for years, I get the automatic return from day one.</p>
    <p>Already have a turntable you like? Start with <a href="/turntable-speaker-setup/">the speaker connection guide</a>. You may only need powered speakers.</p>
    ${duo}
    <p class="story-note">How I chose · This comparison draws on published specifications, manufacturer pricing and independent listening reports. The verdict is an editorial judgment based on that research.</p>
    <a class="story-next" href="${holiday}">Explore all 11 holiday gift picks →</a>`;

  const brush = `
    ${shop(picks[1])}
    <h2>What I like about it</h2>
    <p>When I’m brushing my little girl’s hair, I’m on the wrong end of the brush to know exactly how hard a knot is pulling. That’s the tricky part for me as a dad. I can feel the brush catch, but she’s the one who feels the tug.</p>
    <p>What I like about the Original Detangler is the give in the bristles. A little flex lets me slow down and work on one spot at a time. It’s a small thing that makes a big difference when somebody else is trusting you with her hair.</p>
    <h2>A stocking stuffer for either parent</h2>
    <p>I’d get the regular, full-size brush. <a href="${brandBrush}">Wet Brush says its IntelliFlex bristles work on both wet and dry hair</a>, so it’s one brush either parent can reach for after a bath or before heading out the door.</p>
    <p>Here’s the part I think my wife might appreciate most. If I’m giving her a brush for our daughter, I’d put a note on it that says, “I’ve got hair duty.” Then I’d make good on it. The gift is a little better when it comes with a few minutes back.</p>
    <h2>Would I buy it again?</h2>
    <p>Yes. If you’ve already got a brush your child likes, keep using it. If you’re the parent standing there with a knot to work out and you’re wondering which one to try, this is the one I’d hand you.</p>
    <p class="story-note">The shopping link is for the Original Detangler in Frost Pink. You can also <a href="${brandBrush}">check the exact model at Wet Brush</a>.</p>
    <a class="story-next" href="${holiday}#brush">Back to the 2026 holiday gift guide →</a>`;

  const gifts = `
    <nav class="gift-jumps" aria-label="Find a gift by interest">${picks.map(p => `<a href="#${p.id}">${esc(p.category)}</a>`).join("")}</nav>
    ${picks.map((p,i) => `<section class="gift" id="${p.id}">
      <div class="story-label">${String(i+1).padStart(2,"0")} · ${i ? esc(p.category) : "Top gift of 2026"}</div>
      <h2>${esc(p.name)}</h2>
      <div class="gift-detail">${figure(p.id, false, itemFor(p))}
      <div><h3>${p.who}</h3>
      <p>${p.copy}</p><p><strong>Before you buy</strong> · ${p.check}</p>
      ${i ? "" : `<p><a href="${comparison}">Read Travis’s SpinDuo 2 vs. SpinPlay comparison</a> or <a href="${scene}">visit the Compact Vinyl Room</a>.</p>`}
      ${shop(p)}
      ${p.more ? `<p class="story-note"><a href="${p.more[0]}">${p.more[1]} →</a></p>` : ""}
      </div></div>
    </section>`).join("")}
    <a class="story-next" href="/#gallery">Explore all setups →</a>`;
  const gallery = `<div class="gift-gallery">${["spinduo","coffee","brush","speaker","game","mask"].map(id =>
    `<a href="#${id}"><img src="${photo(id)}" width="160" height="160" alt="${photos[id][2]}"></a>`).join("")}</div>`;
  const intros = {
    [comparison]: ["Record players · Editorial comparison", "I’d buy the <strong>SpinDuo 2</strong>. The two systems share a speaker design, and I’d happily recommend either for sound in a small room. The SpinDuo 2 returns the tonearm for you and saves $141 at Andover’s published prices.", `<div class="player-pair">${figure("spinduo",true)}${figure("play",true)}</div>`, review],
    [brushReview]: ["Family · Holiday gift review", "I didn’t expect a hairbrush to make my Christmas list. But the <strong>Wet Brush</strong> has been a lifesaver for me when I’m brushing my little girl’s hair.", figure("brush",true), brush],
    [holiday]: ["BuyTheSetup recommends · 11 picks", `Travis picked the <a href="#spinduo">Andover SpinDuo 2</a> for the whole room. Jon’s favorite fits in a stocking. Here are 11 ideas for music lovers, busy parents, night owls and the people who cook for all of us.`, gallery, gifts],
  };
  for (const s of stories) {
    const [label, intro, visual, copy] = intros[s.url];
    const body = `<main class="story-page"><article>
      <div class="story-top"><div>
      <div class="story-label">${label}</div>
      <h1>${s.heading.replace("SpinDuo 2", "<span>SpinDuo 2</span>")}</h1>
      <div class="byline">By <a href="${s.profile || '/about/'}">${s.author || 'BuyTheSetup'}</a> · <time datetime="${published}">December 16, 2026</time></div>
      <p>${intro}</p>
      </div>${visual}</div>
      <div class="story-copy${s.url === holiday ? ' holiday-copy' : ''}">${disclosure ? `<small>${disclosure}</small>` : ""}${copy}</div>
      </article></main>`;
    write(s.url.slice(1)+"index.html",page(s.url,s.title,s.description,s.img,body.replace(/^ +$/gm, "")));
  }
}
