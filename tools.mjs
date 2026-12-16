export const tools = [
  [
    "/desk-size-calculator/",
    "Desk size calculator",
    "Compare a 34-inch ultrawide with two 27-inch monitors. Include speakers, a lamp and space for gaps.",
    0,
  ],
  [
    "/projector-throw-distance-calculator/",
    "Projector throw distance calculator",
    "Find the lens position for a screen, or use your available space to work out which throw ratio you need.",
    4,
  ],
  [
    "/turntable-speaker-setup/",
    "Turntable and speaker setup",
    "Choose a turntable output and speaker type. Find the right switch position and see where a receiver fits.",
    3,
  ],
  [
    "/setups/pour-over/#coffee-ratio",
    "V60 coffee ratio calculator",
    "Start with coffee or water and get the first pour and total water weight.",
    9,
  ],
  [
    "/setups/small-apartment-home-gym/#tiles",
    "Gym floor tile calculator",
    "Estimate the number of 24-inch rubber tiles for a rectangular workout space.",
    10,
  ],
  [
    "/setups/overhead-phone-filming/#heightTool",
    "Overhead camera height calculator",
    "Use a ruler and your phone to frame a sketchbook or craft table.",
    12,
  ],
  [
    "/setups/garage-ping-pong/#fit",
    "Ping-pong room size calculator",
    "Check the space beside and behind a regulation table after allowing for seating.",
    15,
  ],
  [
    "/setups/dorm-storage/#fit",
    "Under-bed storage calculator",
    "Compare how many bins fit in one row when you turn them sideways.",
    19,
  ],
  [
    "/setups/apartment-piano/#fit",
    "Piano wall width calculator",
    "Measure the wall space left beside an 88-key digital piano.",
    14,
  ],
  [
    "/setups/ps5-desk/#fit",
    "PS5 desk width calculator",
    "Compare an upright console with a horizontal layout beside your monitor.",
    18,
  ],
  [
    "/setups/model-y-groceries/#fit",
    "Grocery tote width calculator",
    "Check two shopping bags and a cooler against your own cargo measurements.",
    17,
  ],
  [
    "/setups/backpack-station/#fit",
    "Backpack station width calculator",
    "Fit two baskets and a shoe tray along a clear entry wall.",
    20,
  ],
  [
    "/setups/closet-office/#fit",
    "Closet desk depth calculator",
    "Check the gap between your desk and closed doors after allowing for cables.",
    21,
  ],
  [
    "/setups/espresso-bar/#fit",
    "Espresso counter space calculator",
    "Leave room to grind, steam milk and set down a pitcher.",
    1,
  ],
  [
    "/setups/sim-racing/#fit",
    "Sim rig floor space calculator",
    "Compare the driving footprint with the space for a folded rig.",
    2,
  ],
  [
    "/setups/porcelain-throne-room/#fit",
    "TOTO S7A bidet seat fit check",
    "Compare three measurements on your toilet with TOTO’s elongated seat chart.",
    22,
  ],
  [
    "/setups/compact-piano-studio/#fit",
    "Arius piano cabinet fit check",
    "Check cabinet width and depth with the YDP-S55 anti-fall brackets in place.",
    24,
  ],
];

export function toolPages({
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
}) {
  const [, projector, vinyl] = tools;
  const listings = tools
    .map(
      ([href, name, note, i]) =>
        `<div class="tool-entry"><a class="tool-link" href="${href}"><div class="photo"><img src="${data[i].img}" alt=""></div><h2>${name}</h2><p>${note}</p></a>${toolPick(href)}</div>`,
    )
    .join("");
  write(
    "tools/index.html",
    page(
      "/tools/",
      "Free Setup Calculators and Gear Guides",
      "Plan screen sizes, speakers, coffee recipes, flooring and overhead filming with interactive tools. See the measurements and products behind each layout.",
      data[0].img,
      `<main class="tool-page"><div class="tool-head"><h1>Setup calculators and guides</h1><p>Start with what you own. Check measurements and connections before you shop.</p><small class="shop-note">${disclosure}</small></div><div class="grid">${listings}</div>
  <section class="methods"><h2>How we choose gear</h2><p>We start with a room constraint or a connection question, then check manufacturer dimensions, manuals and what comes in the box. We distinguish essential pieces from optional upgrades. The guides are based on published specifications and worked examples. We don’t claim hands-on testing.</p>
  <p>Images illustrate a concept. Check the exact model, variant and pack size on the listing. Prices and stock can change. ${disclosure}</p></section></main>`,
    ),
  );
  const gear = (guide, item, note, when = "") => {
    const t = data[guide].items[item];
    return `<div class="item" ${when}><h3>${t.name}</h3><p>${note}</p><div class="lineup">${t.link}</div></div>`;
  };
  function publish(tool, title, intro, content, related) {
    const [url, name, , idx] = tool,
      slug = url.split("/")[1];
    write(
      slug + "/index.html",
      page(
        url,
        title,
        pins.find((p) => p.slug === slug).description,
        data[idx].img,
        `
      <main class="tool-page">
        <div class="bar"><a href="/tools/">All tools</a><a class="reset-tool" href="${url}">Reset</a><button id="shareTool">Share result</button></div>
        <div class="tool-head"><h1>${name}</h1><p>${intro}</p></div>
${content}
        <div class="pin-row">${savePin(slug)}</div>
        <h2>Explore the setups</h2><div class="grid more">${related.map(card).join("")}</div>
      </main><script type="module" src="/tools.mjs?v=${version}"></script>`,
      ),
    );
  }
  publish(
    projector,
    "Projector Throw Distance Calculator for 16:9 and 16:10",
    "Measure from the front of the lens to the screen. Use the visible image diagonal, leaving out the frame.",
    `
    <div class="workbench">
      <section class="draft throw-draft">
        <div class="readout" aria-live="polite"><h2 id="answer">10 ft 11 in</h2><p id="explain">A 100-inch 16:9 image at a 1.5 throw ratio needs about 3.32 m.</p></div>
        <svg id="throwPlot" role="img" aria-label="Top view of the projector beam and image width" viewBox="0 0 600 270">
          <defs><linearGradient id="beam"><stop stop-color="#ffbe6c" stop-opacity=".85"/><stop offset="1" stop-color="#fff0bf" stop-opacity=".5"/></linearGradient></defs>
          <g stroke="none" fill="#f5ede3" font-size="17" text-anchor="middle">
            <path id="cone" d="M135 135L465 25V245Z" fill="url(#beam)"/>
            <g id="lens" transform="translate(135 135)"><rect x="-61" y="-25" width="55" height="50" rx="7" fill="#d4d8d7"/><path d="M-45 -14v28m6-28v28m6-28v28" stroke="#626969" stroke-width="3"/><rect x="-16" y="-12" width="16" height="24" rx="3" fill="#fff4ca"/></g>
            <path id="screenEdge" d="M465 25V245" stroke="#fff" stroke-width="6"/>
            <text id="beamText" x="355" y="141" fill="#1d2f31" font-weight="600">1.5 : 1</text>
            <text id="beamWidth" x="516" y="141">87.2″</text>
          </g>
        </svg><small id="imageSize">Image size · 87.2 × 49.0 inches</small>
      </section>
      <form id="throwForm" class="tool-form">
        <label>Calculate<select name="solve"><option value="distance">Lens distance</option><option value="ratio">Required throw ratio</option><option value="size">Screen diagonal</option></select></label>
        <label>Aspect ratio<select name="aspect"><option>16:9</option><option>16:10</option><option>4:3</option></select></label>
        <label>Screen diagonal (inches)<input name="size" inputmode="decimal" type="number" required min="10" max="600" step="any" value="100"></label>
        <label>Throw ratio<input name="ratio" type="number" inputmode="decimal" required min="0.1" max="10" step="any" value="1.5"></label>
        <label hidden>Lens distance (feet)<input name="distance" inputmode="decimal" type="number" required min="0.1" max="500" step="any" value="11" disabled></label>
        <small>For a zoom range, try each end separately. Use a model’s installation chart for final placement, especially for ultra-short-throw projectors.</small>
      </form>
    </div>
    <div class="plan-lower">
      <section><h2>How far back for a 100-inch screen?</h2>
      <p>A 100-inch 16:9 picture spans 87.2 inches. At a throw ratio of 1.2, the lens goes about 8 ft 9 in from the screen. At 1.5, it goes about 10 ft 11 in away. If you can only place the lens 9 feet back, look for a range that includes 1.24.</p>
      <table><caption>Lens distance for a 16:9 screen</caption><thead><tr><th>Diagonal</th><th>Ratio 1.2</th><th>Ratio 1.5</th></tr></thead><tbody>
      ${[80, 100, 110, 120, 135, 150]
        .map(
          (n) =>
            `<tr><th scope="row"><button type="button" data-screen="${n}">${n}″</button></th>${[
              1.2, 1.5,
            ]
              .map((r) => {
                const x = Math.round(((n * 16) / Math.hypot(16, 9)) * r);
                return `<td>${Math.floor(x / 12)}′ ${x % 12}″</td>`;
              })
              .join("")}</tr>`,
        )
        .join("")}</tbody></table>
      <small>Choose a diagonal to try it above. Distances round to the nearest inch.</small>
      <h3>How the math works</h3><p>Multiply the diagonal by 16 and divide by the square root of 16² + 9² to get the width for a 16:9 screen. Multiply that width by the throw ratio to get the lens distance. Keep the units the same throughout.</p>
      <p>Measure the depth of the projector and leave space for cables behind it. If a shelf is 11 feet from the screen, the lens at its front edge may be much closer. Mark the lens position with tape and test the image there before fixing the shelf.</p>
      <p><a href="https://www.benq.com/en-us/golf-simulator-projector/knowledge/measure-screen-size-and-distance.html">BenQ’s explanation of throw ratio</a></p></section>
      <section><h2>Example for the Epson CO-W01</h2><p>For a 100-inch 16:9 picture, Epson lists a lens distance of 111 to 150 inches (9 ft 3 in to 12 ft 6 in). At 11 feet you’re inside that range. The same projector needs 108 to 146 inches for a 100-inch 16:10 image.</p>
      <p><a href="https://files.support.epson.com/docid/cpd6/cpd62244.pdf#page=25">Epson placement tables, pages 25–26</a></p><small>${disclosure}</small>
      ${gear(4, 0, "Use the model table for zoom limits. The calculator above uses your own ratio.")}
      ${gear(4, 1, "Check the 100-inch 16:9 version and leave room for the frame and legs beyond the picture.")}
      <a class="cross" href="${data[4].url}">Plan a backyard movie night</a></section>
    </div>`,
    [4, 2, 3],
  );

  publish(
    vinyl,
    "Turntable Speaker Setup Guide | PHONO vs LINE on AT-LP60X",
    "Pick the connections on your equipment to see where the phono preamp and amplifier belong.",
    `
    <div class="workbench">
      <section class="draft signal" aria-live="polite"><div class="readout"><h2 id="answer">Set the switch to LINE</h2><p id="explain">Connect the turntable to a line input on the powered speakers.</p></div>
      <ol id="signalPath"><li>Turntable · LINE</li><li>Powered speakers</li></ol><small>Signal path from record to speakers</small></section>
      <form id="signalForm" class="tool-form">
        <label>Turntable output<select name="output"><option value="switch">PHONO / LINE switch</option><option value="phono">PHONO only</option><option value="line">LINE only</option></select></label>
        <label>Speakers<select name="speakers"><option value="powered">Powered with a line input</option><option value="passive">Passive with speaker terminals</option></select></label>
        <label hidden>Amplifier or receiver<select name="amp" disabled><option value="both">PHONO and line inputs</option><option value="aux">Line inputs only</option><option value="none">I need one</option></select></label>
        <small>This guide covers analog stereo connections. For USB, Bluetooth or speakers with digital inputs only, check the device manual.</small>
      </form>
    </div>
    <div class="plan-lower"><section><h2>Does the AT-LP60X need a receiver?</h2>
    <p>With Edifier R1280T powered speakers, you can skip the receiver. Set the AT-LP60X to LINE and connect its audio cable to a pair of RCA inputs on the powered cabinet. Connect the two cabinets with the included speaker cable.</p>
    <p>With passive speakers like the Sony SS-CS5, you need a power amplifier or receiver. The turntable’s built-in phono preamp brings the signal up to line level. It cannot drive passive speakers on its own.</p>
    <table><caption>AT-LP60X switch settings</caption><thead><tr><th>Where the cable goes</th><th>Switch</th></tr></thead><tbody>
    <tr><td>Powered speaker RCA line input</td><td>LINE</td></tr><tr><td>Receiver AUX or CD input</td><td>LINE</td></tr><tr><td>Receiver PHONO input</td><td>PHONO</td></tr><tr><td>External phono preamp input</td><td>PHONO</td></tr>
    </tbody></table>
    <h3>Why is the sound quiet or distorted?</h3><p>A PHONO signal sent straight to a line input can sound thin and quiet. A LINE signal sent into a phono input can sound overloaded. Turn down the volume, check the labels at both ends and use one phono stage in the chain.</p>
    <p>Check the <a href="${data[3].reference[1]}">Audio-Technica switch diagram</a>, <a href="https://us.edifier.com/products/r1280t">Edifier inputs</a> and <a href="https://www.sony.com/electronics/support/audio-components-receivers-amplifiers/str-dh190/specifications">Sony receiver specifications</a>.</p></section>
    <section><h2>Gear for this connection</h2><small>${disclosure}</small>
    ${gear(3, 0, "A switchable turntable for either a phono input or a line input.", 'data-part="switch"')}
    ${gear(0, 4, "A powered pair with RCA inputs. The amplifier is built into one cabinet.", 'data-part="powered"')}
    <div class="item" data-part="preamp" hidden><h3>External phono preamp</h3><p>Match the preamp to the cartridge type. Check whether the cartridge is moving magnet or moving coil before ordering.</p><div class="lineup">${shoppingItem({ name: "External phono preamp", query: "turntable phono preamp MM MC switchable" }).link}</div></div>
    ${gear(3, 1, "A receiver with both line and phono inputs. Check cartridge compatibility before choosing the phono input.", 'data-part="receiver" hidden')}
    ${gear(3, 2, "Passive speakers need a compatible amplifier and speaker wire.", 'data-part="passive" hidden')}
    ${gear(3, 5, "Measure both runs from the amplifier to the speakers, allowing for the cable route along the walls.", 'data-part="passive" hidden')}
    <a class="cross" href="/setups/andover-spinduo-2/">Visit the Compact Vinyl Room</a>
    <a class="cross" href="${data[3].url}">Plan the full vinyl listening corner</a></section>
    </div>`,
    [3, 0, 6],
  );
}
