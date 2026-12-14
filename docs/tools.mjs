import { throwValues, connections } from "./tool-math.mjs?v=1";
const id = (x) => document.getElementById(x);
const form = document.querySelector(".tool-form");
const fields = form.elements;
const query = new URLSearchParams(location.search);
const share = id("shareTool");
const value = (name) => fields.namedItem(name).value;
const toggle = (name, off) => {
  const input = fields.namedItem(name);
  input.disabled = input.parentElement.hidden = off;
};
for (const e of fields) {
  if (!query.has(e.name)) continue;
  const safe = e.value;
  e.disabled = false;
  e.value = query.get(e.name);
  if (!e.value || !e.validity.valid) e.value = safe;
}
function showBeam({ size, ratio, distance, width, height }, solve) {
  const inches = Math.round(distance * 12);
  const feet =
    inches < 1
      ? "Under 1 inch"
      : Math.floor(inches / 12) + " ft " + (inches % 12) + " in";
  const meters = (distance * 0.3048).toFixed(2) + " m";
  const ratioLabel = +ratio.toFixed(3) + " : 1";
  id("answer").textContent =
    solve === "distance"
      ? feet
      : solve === "ratio"
        ? ratioLabel
        : size.toFixed(1) + "″ diagonal";
  id("explain").textContent =
    solve === "distance"
      ? meters + " from lens to screen"
      : solve === "ratio"
        ? "Check whether the projector’s zoom range includes this ratio."
        : feet + " from lens to screen · " + meters;
  id("imageSize").textContent =
    "Image size · " +
    width.toFixed(1) +
    " × " +
    height.toFixed(1) +
    " in (" +
    (width * 2.54).toFixed(1) +
    " × " +
    (height * 2.54).toFixed(1) +
    " cm)";
  const scale = Math.min(360 / ratio, 215);
  const half = scale / 2,
    length = scale * ratio;
  const x = 293 - length / 2,
    end = x + length;
  id("lens").setAttribute("transform", `translate(${x} 135)`);
  id("cone").setAttribute("d", `M${x} 135L${end} ${135 - half}v${scale}Z`);
  id("screenEdge").setAttribute("d", `M${end} ${135 - half}v${scale}`);
  id("beamWidth").setAttribute("x", end + 62);
  id("beamWidth").textContent = width.toFixed(1) + "″";
  const label = id("beamText"),
    inside = length >= 190 && scale >= 65;
  label.setAttribute("fill", inside ? "#1d2f31" : "#fff");
  label.setAttribute("x", inside ? x + length * 0.65 : 293);
  label.setAttribute("y", inside ? 141 : 19);
  label.textContent = ratioLabel;
  id("throwPlot").setAttribute(
    "aria-label",
    `Top view. Lens ${meters} from a ${width.toFixed(1)} inch wide screen.`,
  );
}
function update() {
  const isThrow = form.id === "throwForm";
  if (isThrow)
    for (const key of ["size", "ratio", "distance"])
      toggle(key, value("solve") === key);
  else toggle("amp", value("speakers") === "powered");
  const invalid = Array.from(fields).find(
    (e) => !e.disabled && !e.validity.valid,
  );
  share.disabled = !!invalid;
  if (isThrow)
    id("throwPlot").style.visibility = invalid ? "hidden" : "visible";
  if (invalid) {
    id("answer").textContent = "Check your measurement";
    id("explain").textContent =
      "Enter a value between " + invalid.min + " and " + invalid.max + ".";
    id("imageSize").textContent = "";
    return;
  }
  const args = Object.fromEntries(new FormData(form));
  if (isThrow) {
    showBeam(
      throwValues({
        ...args,
        size: +args.size,
        distance: +args.distance,
        ratio: +args.ratio,
      }),
      args.solve,
    );
  } else {
    const result = connections(args);
    id("answer").textContent = result.title;
    id("explain").textContent = result.message;
    id("signalPath").replaceChildren(
      ...result.path.map((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        return li;
      }),
    );
    document
      .querySelectorAll("[data-part]")
      .forEach((e) => (e.hidden = !result.parts.includes(e.dataset.part)));
  }
  share.onclick = () =>
    window.shareGuide(
      share,
      location.origin + location.pathname + "?" + new URLSearchParams(args),
    );
}
form.onsubmit = (e) => e.preventDefault();
form.oninput = update;
document.querySelectorAll("[data-screen]").forEach(
  (b) =>
    (b.onclick = () => {
      fields.namedItem("aspect").value = "16:9";
      fields.namedItem("solve").value = "distance";
      fields.namedItem("size").value = b.dataset.screen;
      update();
      document.querySelector(".workbench").scrollIntoView();
    }),
);
update();
