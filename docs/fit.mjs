const round = (n) => +n.toFixed(2);
function margin(value) {
  if (Math.abs(value) < 1e-8) return "Exact fit, no margin";
  if (Math.abs(value) < 0.005)
    return value > 0 ? "Under 0.01″ left" : "Under 0.01″ short";
  return round(Math.abs(value)) + (value < 0 ? "″ short" : "″ left");
}
export const fits = {
  "porcelain-throne-room": {
    title: "TOTO S7A bidet seat fit check",
    intro:
      "Lift the seat. Measure from the line through the bolt centers to the front edge of the bowl, then back to the tank face. Measure between the bolt centers too.",
    fields: [
      ["Bolts to rim (in)", 18.5],
      ["Bolts to tank (in)", 2.25, 0],
      ["Bolt spacing (in)", 5.5],
    ],
    calculate: ([length, gap, spacing]) => {
      if (gap < 2)
        return "Tank clearance is " + margin(gap - 2) + " of the 2″ minimum.";
      if (length === 16.5)
        return "Likely a round bowl. Check round seats instead.";
      if (length !== 18.5 || spacing !== 5.5)
        return "Check your model against TOTO’s chart. Typical elongated measurements are 18½″ to the rim and 5½″ between bolts.";
      return "Measurements match the chart. Check the tank shape and toilet model before ordering.";
    },
    note: "The elongated S7A needs at least 2″ behind the bolts. Bowl length and bolt spacing are approximate. See Plan the space for TOTO’s diagrams.",
  },
  "closet-office": {
    title: "Closet desk depth calculator",
    intro:
      "Measure from the rear wall to the nearest part of the closed doors. Include the baseboard and cable bend in the rear gap.",
    fields: [
      ["Clear depth (in)", 24],
      ["Desk depth (in)", 20],
      ["Rear gap (in)", 2, 0],
    ],
    calculate: ([space, desk, gap]) =>
      Math.abs(space - desk - gap) < 1e-8
        ? "No space left at the front"
        : margin(space - desk - gap) + " at the front",
    note: "This checks depth only. Test the door swing, legs and any drawer pulls with a cardboard outline.",
  },
  "espresso-bar": {
    title: "Espresso counter space calculator",
    intro:
      "Measure the usable counter, grinder and machine across the front. Reserve room for the wand and your hands. The example uses hypothetical widths. Use your own measurements.",
    fields: [
      ["Counter (in)", 30],
      ["Grinder (in)", 6],
      ["Machine (in)", 8],
      ["Working gaps (in)", 6, 0],
    ],
    calculate: ([counter, grinder, machine, gaps]) =>
      margin(counter - grinder - machine - gaps),
    note: "Set a towel and pitcher in the space left over. If the pitcher covers the towel, try moving the grinder to a nearby shelf and grinding there.",
  },
  "sim-racing": {
    title: "Sim rig floor space calculator",
    intro:
      "Check two spaces separately. Measure the full length in driving position and the folded depth with accessories. Replace the sample dimensions with your own.",
    fields: [
      ["Floor length (in)", 72],
      ["Rig length (in)", 58],
      ["Storage depth (in)", 28],
      ["Folded depth (in)", 30],
    ],
    calculate: ([floor, rig, storage, folded]) =>
      "Driving · " +
      margin(floor - rig) +
      " / Stored · " +
      margin(storage - folded),
    note: "Check width, height and room to climb in separately.",
  },
  "apartment-piano": {
    title: "Piano wall width calculator",
    intro:
      "Enter the clear wall width and the width of your keyboard. The example uses the Yamaha P-45.",
    fields: [
      ["Wall (in)", 60],
      ["Keyboard (in)", 52.2],
    ],
    calculate: ([wall, piano]) =>
      wall < piano
        ? margin(wall - piano)
        : margin(wall - piano) +
          (wall > piano
            ? " · " + round((wall - piano) / 2) + "″ per side when centered"
            : ""),
    note: "Check the stand, plug depth and bench separately.",
  },
  "compact-piano-studio": {
    title: "Will the Arius fit against your wall?",
    intro: "Measure the usable width and depth for the cabinet. The YDP-S55 needs 53¼ inches across and just over 15 inches of depth with brackets.",
    fields: [["Clear width (in)", 60], ["Cabinet space (in)", 17]],
    calculate: ([width, depth]) =>
      "Width · " + margin(width - 53.25) + " / Depth · " + margin(depth - 15.04),
    note: "Leave additional space for plugs, the bench and the person playing.",
  },
  "garage-ping-pong": {
    title: "Ping-pong room size calculator",
    intro:
      "Measure the clear room. Enter the depth reserved for seating along a long wall, including legroom. Use zero for an empty room.",
    fields: [
      ["Length (ft)", 20],
      ["Width (ft)", 14],
      ["Seating (ft)", 3, 0],
    ],
    calculate: ([length, width, seating]) => {
      const ends = (length - 9) / 2,
        sides = (width - seating - 5) / 2;
      if (ends < 0 || sides < 0)
        return "The table footprint exceeds the available space.";
      if (!ends || !sides)
        return "The table leaves no room to play on at least one side.";
      return (
        round(ends) + " ft at each end · " + round(sides) + " ft on each side"
      );
    },
    note: "This shows open floor around a centered 9 × 5 ft table. Allow extra space for players, doors, posts and net clamps.",
  },
  "dorm-storage": {
    title: "Under-bed storage calculator",
    intro:
      "Measure one open bay in inches. Use the first three fields for the bed and the last three for one bin. The example uses Sterilite 4260 dimensions.",
    fields: [
      ["Open span (in)", 76],
      ["Usable depth (in)", 36],
      ["Rail height (in)", 8],
      ["Bin length (in)", 29.375],
      ["Bin width (in)", 18],
      ["Bin height (in)", 6],
    ],
    calculate: ([span, depth, height, l, w, h]) => {
      if (h >= height)
        return h === height
          ? "No height allowance. Try a lower bin."
          : "The bin is too tall for this opening.";
      const row = (face, back) => (back <= depth ? Math.floor(span / face) : 0);
      const narrow = row(Math.min(l, w), Math.max(l, w)),
        wide = row(Math.max(l, w), Math.min(l, w));
      if (!narrow && !wide)
        return "Neither orientation fits. Try a smaller base.";
      return (
        narrow +
        " with short ends facing out · " +
        wide +
        " with long sides facing out"
      );
    },
    note: "One row only. Counts are geometric limits. Allow for handles, posts and pulling a full bin into the aisle.",
  },
  "model-y-groceries": {
    title: "Grocery tote width calculator",
    intro:
      "Replace the example numbers with measurements from your car and packed bags. This checks a single row of two equal totes and a cooler.",
    fields: [
      ["Usable width (in)", 38],
      ["One tote (in)", 14],
      ["Cooler (in)", 9, 0],
    ],
    calculate: ([width, tote, cooler]) => margin(width - 2 * tote - cooler),
    note: "The starting width is hypothetical. Check lid access, cargo security and hatch clearance separately.",
  },
  "ps5-desk": {
    title: "PS5 desk width calculator",
    intro:
      "Compare the 358 mm disc console lying flat with a 155 mm vertical stand. Reserve a strip for other accessories.",
    fields: [
      ["Desk (in)", 40],
      ["Monitor (in)", 24.08],
      ["Accessories (in)", 0, 0],
    ],
    calculate: ([w, m, a]) =>
      "Flat · " +
      margin(w - m - a - 358 / 25.4) +
      " / Upright · " +
      margin(w - m - a - 155 / 25.4),
    note: "Width only. Include the actual stand and check wall clearance and ventilation before placing the console.",
  },
  "backpack-station": {
    title: "Backpack station width calculator",
    intro:
      "Reserve space for two equal baskets and one shoe tray. Measure the clear wall outside the door swing.",
    fields: [
      ["Wall (in)", 48],
      ["One basket (in)", 15],
      ["Shoe tray (in)", 16, 0],
    ],
    calculate: ([wall, box, tray]) => margin(wall - box * 2 - tray),
    note: "Use the widest outside edges. Check the packed bags for overhang and keep the walking route clear.",
  },
};
if (typeof document !== "undefined") {
  const block = document.querySelector("[data-fit]");
  if (block) {
    const model = fits[block.dataset.fit],
      output = block.querySelector("output"),
      fields = [...block.querySelectorAll("input")];
    const update = () =>
      (output.textContent = fields.every(
        (e) => e.value !== "" && e.validity.valid,
      )
        ? model.calculate(fields.map((e) => e.valueAsNumber))
        : "Check the highlighted measurements.");
    block.addEventListener("input", update);
    block.querySelector("button").onclick = () => {
      fields.forEach((e) => (e.value = e.defaultValue));
      update();
    };
    update();
  }
}
