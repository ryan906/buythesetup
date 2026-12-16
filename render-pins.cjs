const sharp = require("sharp"),
  guides = require("./setups.json"),
  pins = require("./pins.json");
const designs = [
  ["A warmer", "home office", "Five pieces for a walnut desk setup", 65],
  [
    "Small counter,",
    "real espresso",
    "A coffee bar built around the Bambino",
    72,
  ],
  ["Race night,", "folded away", "A compact wheel, pedal and seat guide", 80],
  ["Your first", "vinyl corner", "How to pair a turntable with speakers", 44],
  ["Backyard", "movie night", "Plan the screen, projector and seating", 61],
  [
    "A desk with",
    "room to write",
    "Make space for a screen and an open book",
    52,
  ],
  ["Two voices,", "one table", "The two-person podcast gear checklist", 53],
  ["Backyard", "stargazing", "What to bring for a first look at the Moon", 43],
  ["First guitar,", "small room", "A practice corner for late sessions", 55],
  [
    "Your first",
    "pour-over",
    "A V60 starter kit and coffee ratio calculator",
    50,
  ],
  [
    "Will a 34″ screen",
    "fit a 48″ desk?",
    "Measure your setup with the desk planner",
    60,
  ],
  ["A gym that", "folds away", "Plan your bench, weights and floor tiles", 34],
  ["Ride indoors", "in a small space", "Fit a smart trainer, mat and fan", 67],
  ["Film art", "from above", "Calculate the right height for your phone", 48],
  [
    "Photograph",
    "jewelry at home",
    "A phone, a light box and a few simple props",
    59,
  ],
  [
    "A 100″ screen",
    "How far back?",
    "Calculate your projector throw distance",
    62,
    4,
  ],
  ["PHONO", "or LINE?", "Connect a turntable to your speakers", 43, 3],
  ["The starter", "piano corner", "A first piano for a small room", 48],
  ["Ping-pong", "in the garage", "Check the space for play and seating", 48],
  ["Backyard", "baseball", "A portable net and tee checklist", 40],
  ["A tidier", "Model Y trunk", "Measure two grocery totes and a cooler", 50],
  ["A PS5 on a", "40-inch desk", "Compare upright and horizontal layouts", 59],
  ["Under the", "Twin XL", "Calculate how many bins fit in your dorm", 42],
  ["A place for", "every bag", "Measure a no-drill school drop zone", 47],
  ["A desk behind", "closed doors", "Check the depth of a closet office", 50],
  ["The Porcelain", "Throne Room", "Will a TOTO S7A fit your toilet?", 88],
  ["The compact", "vinyl room", "A turntable and speaker on one shelf", 49],
  ["The compact", "piano studio", "An upgrade for experienced players", 44],
];
(async () => {
  for (const [i, pin] of pins.entries()) {
    if (process.argv[2] && pin.slug !== process.argv[2]) continue;
    let d = guides.find((d) => d.slug === pin.slug),
      [a, b, sub, pos, source = 0] = designs[i];
    const font = Math.min(122, Math.floor(1420 / Math.max(a.length, b.length)));
    const src = sharp("docs" + (d || guides[source]).img.split("?")[0]);
    const { width, height } = await src.metadata();
    const w = Math.floor((height * 2) / 3);
    const layer =
      Buffer.from(`<svg width="1000" height="1500" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="shade" x2="0" y2="1"><stop stop-color="#120c08" stop-opacity=".62"/><stop offset=".23" stop-color="#120c08" stop-opacity=".03"/><stop offset=".4" stop-color="#120c08" stop-opacity=".06"/><stop offset=".65" stop-color="#100d09" stop-opacity=".73"/><stop offset="1" stop-color="#090808" stop-opacity=".99"/></linearGradient></defs><rect width="1000" height="1500" fill="url(#shade)"/>
 <g fill="white" font-family="Helvetica Neue, Helvetica, sans-serif">
 <path transform="translate(68 65) scale(1.55)" d="M0 9 16 1 32 9 16 17ZM0 16l4-2 12 6 12-6 4 2-16 8ZM0 23l4-2 12 6 12-6 4 2-16 8Z"/>
 <text x="133" y="104" font-size="42" font-weight="bold" letter-spacing="-1.8">BuyTheSetup</text>
 <text x="68" y="907" font-size="24" letter-spacing="4" font-weight="bold">${d ? d.cat.toUpperCase() + "   /   " + d.items.length + " PIECES" : source === 3 ? "CONNECTION GUIDE" : "FREE CALCULATOR"}</text>
 <g font-size="${font}" font-weight="bold" letter-spacing="-4"><text x="62" y="${1190 - font}">${a}</text><text x="62" y="1190">${b}</text></g>
 <text x="68" y="1265" font-size="36" letter-spacing="-.65">${sub}</text>
 <path d="M68 1345H932" stroke="white" opacity=".55" stroke-width="2"/>
 <text x="68" y="1412" font-size="31">buythesetup.com</text><text x="932" text-anchor="end" y="1412" font-size="31">Concept</text></g></svg>`);
    const file = "docs/pins/" + pin.slug + ".jpg";
    await src
      .extract({
        left: Math.round(((width - w) * pos) / 100),
        top: 0,
        width: w,
        height,
      })
      .resize(1000, 1500)
      .composite([{ input: layer }])
      .jpeg({ quality: 91 })
      .toFile(file);
  }
})();
