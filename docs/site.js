const icon = (p) => '<svg viewBox="0 0 24 24"><path d="' + p + '"/></svg>',
  mark = icon("M5 21V4Q5 3 6 3H18Q19 3 19 4V21L12 16Z"),
  arrow = icon("M3 12H21M14 5L21 12 14 19");
search.innerHTML =
  icon("M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5") +
  "<span>Search</span>";
let favorites = [],
  owned = {},
  cat = "All",
  slide = 0;
try {
  favorites = JSON.parse(localStorage.bts || "[]");
  owned = JSON.parse(localStorage.gear || "{}");
} catch {}
function persist() {
  try {
    localStorage.bts = JSON.stringify(favorites);
    localStorage.gear = JSON.stringify(owned);
  } catch {}
}
const cats = [
  ...new Set([
    "All",
    "Fitness",
    "Coffee",
    "Photography",
    ...data.map((d) => d.cat),
  ]),
];
const planner = document.querySelector("#deskTool, .tool-page");
const story = document.querySelector("#story");
const plus = icon("M5 12H19M12 5V19");
function pin(i, j, x, y) {
  const t = data[i].items[j];
  return `<button class="pin" aria-label="${t.role}" style="left:${x}%;top:${y}%" onclick="pick(${i},${j})">${plus}</button>`;
}
function showPins() {
  if (story) {
    let i = +story.dataset.i;
    pins.innerHTML = data[i].items
      .map((t, j) => (t.pos ? pin(i, j, ...t.pos) : ""))
      .join("");
    return;
  }
  let image = scene.querySelector("img");
  if (!image.naturalWidth) return;
  scene.querySelectorAll(".pin").forEach((p) => p.remove());
  const w = scene.clientWidth,
    h = scene.clientHeight,
    s = Math.max(w / image.naturalWidth, h / image.naturalHeight),
    offset = parseFloat(getComputedStyle(image).objectPosition) / 100;
  data[slide].items.forEach((t, j) => {
    if (!t.pos || j >= 3) return;
    let x =
        offset * 100 + ((t.pos[0] - offset * 100) * s * image.naturalWidth) / w,
      y = 50 + ((t.pos[1] - 50) * s * image.naturalHeight) / h;
    if (x > (w <= 700 ? 5 : 39) && x < 95 && y > 6 && y <= (w <= 700 ? 50 : 87))
      scene.insertAdjacentHTML("beforeend", pin(slide, j, x, y));
  });
}
function pick(i, j) {
  const d = data[i],
    t = d.items[j],
    [x, y] = t.pos;
  show(
    `<div class="focusPhoto"><img src="${d.img}" alt="${d.name} concept" style="object-position:${x}% ${y}%; transform-origin:${x}% ${y}%"></div><div class="inner focus"><div class="role">${t.role}</div><h2>${t.name}</h2><p>${t.note}</p><small>Concept · Product may differ from the image. ${disclosure}</small>${t.link}<a class="see" href="${d.url}#gear-${j}" onclick="modal.close();if(story)revealGear()">See in setup ${arrow}</a></div>`,
  );
}
function feature(step = 0) {
  slide = (slide + step + 3) % 3;
  const d = data[slide];
  if (step !== 0) {
    scene.innerHTML =
      '<img fetchpriority="high" src="' + d.img + '" alt="' + d.topic + '">';
  }
  const img = scene.querySelector("img");
  img.onload = showPins;
  showPins();
  headline.innerHTML = d.name.replace(/ (\S+)$/, "<br>$1");
  explore.href = d.url;
  document.getElementById("featureLine").textContent =
    d.topic + " · " + d.items.length + " pieces";
  steps.innerHTML = data
    .slice(0, 3)
    .map(
      (t, i) =>
        `<button aria-label="${t.name}" onclick="feature(${i}-slide)" aria-pressed="${slide === i}"></button>`,
    )
    .join("");
  featureSave.innerHTML = mark;
  featureSave.setAttribute("aria-pressed", favorites.includes(slide));
}
function revealGear() {
  document.getElementById("hideOwned").checked = false;
  scopeList(false);
}
function scopeList(core) {
  essential.setAttribute("aria-pressed", core);
  everything.setAttribute("aria-pressed", !core);
  for (const input of story.querySelectorAll("[data-budget]"))
    input.disabled =
      core &&
      data[+story.dataset.i].items[+input.dataset.budget.split("-")[1]].core ===
        false;
  sync();
}
async function shareGuide(
  btn,
  url = document.querySelector('link[rel="canonical"]').href,
) {
  try {
    if (navigator.share) {
      await navigator.share({ url, title: document.title });
      return;
    }
    await navigator.clipboard.writeText(url);
    const label = btn.dataset.original || btn.textContent;
    btn.dataset.original = label;
    btn.textContent = "Copied ✓";
    setTimeout(() => (btn.textContent = label), 2000);
  } catch (e) {
    if (e.name !== "AbortError") prompt("Copy this guide link", url);
  }
}
function show(html) {
  panel.innerHTML = html;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}
modal.onclick = (e) => {
  if (e.target === modal) modal.close();
};
function categories() {
  show(
    "<div class=inner><h2>Categories</h2>" +
      cats
        .slice(1)
        .map(
          (c) =>
            `<button class=result onclick="choose('${c}')"><img alt="" src="${data.find((d) => d.cat === c).img}">${c} ${arrow}</button>`,
        )
        .join("") +
      "</div>",
  );
}
function searchBox() {
  show(
    '<div class=inner><input id=query type=search placeholder="Search setups or gear" oninput="findSetups(this.value)"><div id=results></div></div>',
  );
  query.focus();
  window.findSetups("");
}
window.findSetups = (q) => {
  const terms = q.toLowerCase().trim().split(/\s+/);
  const matches = (words) =>
    terms.every((term) => words.toLowerCase().includes(term));
  const rows = [];
  for (const d of data) {
    const title = [d.name, d.topic, d.cat, d.keywords, d.searchTitle].join(" ");
    const item = d.items.findIndex((t) =>
      matches([t.name, t.role, t.key].join(" ")),
    );
    if (
      item < 0 &&
      !matches(
        title +
          " " +
          d.items.map((t) => [t.name, t.role, t.key].join(" ")).join(" "),
      )
    )
      continue;
    const pick = q.trim() && item >= 0;
    rows.push(
      `<a class="result" href="${d.url}${pick ? "#gear-" + item : ""}" onclick="modal.close();if(story)revealGear()"><img alt="" src="${d.img}"><span>${pick ? d.items[item].name : d.name}<small>${d.topic}</small></span></a>`,
    );
  }
  const toolResults = toolLinks
    .filter(
      ([url, name, note, i]) =>
        q.trim() &&
        matches(
          name +
            " " +
            note +
            " " +
            data[i].keywords +
            " " +
            (i === 0
              ? "fit monitor dual planner"
              : i === 3
                ? "AT-LP60X phono line vinyl receiver powered speakers"
                : ""),
        ),
    )
    .map(
      ([url, name, note, i]) =>
        `<a class="result" href="${url}" onclick="modal.close()"><img alt="" src="${data[i].img}"><span>${name}<small>Planning tool</small></span></a>`,
    );
  if (q.trim())
    for (const [href, heading, collection, i] of ideaLinks)
      if (matches(collection + " " + heading))
        rows.push(
          `<a class="result" href="${href}" onclick="modal.close()"><img src="${data[i].img}" alt=""><span>${heading}<small>${collection} · Idea</small></span></a>`,
        );
  rows.unshift(...toolResults);
  results.innerHTML =
    rows.join("") || "<p>No matches. Try coffee, tripod or dumbbells.</p>";
};
function about() {
  show(
    '<div class="inner"><h2>About BuyTheSetup</h2><p>Explore ideas for the spaces where you work, play and practice. We use image generation to illustrate design concepts. The shopping links help you find similar items and do not imply hands-on testing.</p><h3>Privacy</h3><p>Bookmarks, budget entries and checklists stay in this browser. Clear site data to remove them. We use no analytics scripts. Our host, GitHub Pages, processes visitor requests. We may earn a commission on qualifying purchases. When you follow a paid link, Amazon receives our affiliate tag and may use cookies to attribute the order.</p><a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub privacy statement ↗</a> · <a href="https://www.amazon.com/gp/help/customer/display.html?nodeId=GX7NJQ4ZB8MHFRNJ">Amazon privacy notice ↗</a></div>',
  );
}
function filterBy(x) {
  modal.close();
  if (story || planner) {
    location.href = "/#" + encodeURIComponent(x);
    return;
  }
  cat = x;
  document.querySelector("#title").textContent =
    x === "Saved" ? "Saved setups" : "Explore setups";
  filters.innerHTML = cats
    .map(
      (c) =>
        `<button class="${cat === c ? "active" : ""}" onclick="choose('${c}')">${c}</button>`,
    )
    .join("");
  let visible = 0;
  document.querySelectorAll("article").forEach((el) => {
    let i = +el.dataset.idx;
    el.hidden = !(
      x === "All" ||
      data[i].cat === x ||
      (x === "Saved" && favorites.includes(i))
    );
    if (!el.hidden) visible++;
  });
  document.querySelector("#empty").hidden = !!visible;
  const total = [...document.querySelectorAll("article:not([hidden])")].reduce(
    (sum, el) => sum + data[+el.dataset.idx].items.length,
    0,
  );
  document.getElementById("summaryLine").textContent =
    visible +
    " setup" +
    (visible === 1 ? "" : "s") +
    " · " +
    total +
    " gear picks";
}
function toggle(i) {
  favorites = favorites.includes(i)
    ? favorites.filter((x) => x !== i)
    : [...favorites, i];
  persist();
  sync();
}
function sync() {
  saved.innerHTML =
    mark +
    "<span>Saved" +
    (favorites.length ? " (" + favorites.length + ")" : "") +
    "</span>";
  document.querySelectorAll("article").forEach((el) => {
    let i = +el.dataset.idx,
      b = el.querySelector(".save"),
      on = favorites.includes(i);
    b.innerHTML = mark;
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", on);
  });
  if (planner) return;
  if (!story)
    featureSave.setAttribute("aria-pressed", favorites.includes(slide));
  if (story) {
    saveBtn.setAttribute("aria-pressed", favorites.includes(+story.dataset.i));
    saveBtn.innerHTML =
      mark + (favorites.includes(+story.dataset.i) ? "Saved" : "Save setup");
    const checkboxes = [...story.querySelectorAll("input[data-key]")];
    for (let c of checkboxes) {
      c.checked = !!owned[c.dataset.key];
      c.onchange = () => {
        owned[c.dataset.key] = c.checked;
        persist();
        sync();
      };
    }
    const remaining = document.getElementById("hideOwned");
    remaining.onchange = sync;
    let left = 0;
    for (const c of checkboxes) {
      const row = c.closest(".item");
      const included =
        essential.getAttribute("aria-pressed") !== "true" ||
        row.dataset.core === "true";
      if (included && !c.checked) left++;
      row.hidden = !included || (remaining.checked && c.checked);
    }
    document.getElementById("leftCount").textContent = left + " left";
    document.getElementById("complete").hidden = !!left || !remaining.checked;
    const amounts = [...story.querySelectorAll("[data-budget]")];
    function updateBudget() {
      let cents = 0;
      for (const el of amounts) {
        const key = el.dataset.budget;
        el.parentElement.hidden = !!owned[key] || el.disabled;
        if (!el.disabled && !owned[key] && el.validity.valid && el.value)
          cents += Math.round(el.valueAsNumber * 100);
      }
      document.querySelector("#sum").textContent =
        "Total planned · " +
        (cents / 100).toLocaleString("en-US", {
          style: "currency",
          currency: "USD",
        });
    }
    for (const el of amounts) {
      const key = "limit-" + el.dataset.budget;
      el.value = owned[key] || "";
      el.oninput = () => {
        owned[key] = el.validity.valid ? el.value : "";
        persist();
        updateBudget();
      };
    }
    updateBudget();
    document.querySelector("#count").textContent = left + " left";
  } else filterBy(cat);
}
function choose(x) {
  filterBy(x);
  if (!story && !planner) {
    history.replaceState(null, "", "#" + x);
    gallery.scrollIntoView();
  }
}
if (!story && !planner) {
  let h = location.hash.slice(1);
  if ([...cats, "Saved"].includes(h)) {
    cat = h;
    requestAnimationFrame(() => gallery.scrollIntoView());
  }
  prev.innerHTML = icon("M15 5L8 12L15 19");
  next.innerHTML = icon("M9 5L16 12L9 19");
  feature();
  new ResizeObserver(showPins).observe(scene);
  let start;
  hero.addEventListener(
    "touchstart",
    (e) => {
      start = e.touches[0];
    },
    { passive: true },
  );
  hero.addEventListener(
    "touchend",
    (e) => {
      if (!start) return;
      const end = e.changedTouches[0],
        dx = end.clientX - start.clientX;
      if (
        Math.abs(dx) > 60 &&
        Math.abs(dx) > Math.abs(end.clientY - start.clientY) * 2
      )
        feature(dx < 0 ? 1 : -1);
      start = null;
    },
    { passive: true },
  );
}
if (story) showPins();
window.addEventListener("pageshow", () => {
  try {
    favorites = JSON.parse(localStorage.bts || "[]");
    owned = JSON.parse(localStorage.gear || "{}");
  } catch {}
  sync();
});
sync();
const dose = document.querySelector("#dose");
if (dose) {
  const ratio = document.querySelector("#ratio");
  let waterFirst = false;
  const coffeeBtn = document.getElementById("byCoffee"),
    waterBtn = document.getElementById("byWater");
  const round = (n) => +n.toFixed(1);
  function updateRecipe() {
    const ok = dose.value !== "" && dose.validity.valid;
    const grams = waterFirst
      ? dose.valueAsNumber / +ratio.value
      : dose.valueAsNumber;
    const total = waterFirst ? dose.valueAsNumber : grams * +ratio.value;
    document.querySelector("#bloom").textContent = ok
      ? round(2 * grams) + " g"
      : "—";
    document.querySelector("#water").textContent = ok
      ? round(waterFirst ? grams : total) + " g"
      : "—";
    document.querySelector("#directions").textContent = ok
      ? `Weigh out ${round(grams)} g of coffee. Zero the scale with the grounds in place. Wet them with the first pour, wait 45 seconds, then pour gradually until the scale reads ${round(total)} g. Split large batches if your brewer is small.`
      : "Enter " + dose.min + " to " + dose.max + " grams.";
  }
  function changeMode(next) {
    if (next === waterFirst) return;
    const current = dose.valueAsNumber;
    waterFirst = next;
    dose.min = next ? 15 : 1;
    dose.max = next ? 1700 : 100;
    dose.value = Number.isFinite(current)
      ? round(next ? current * +ratio.value : current / +ratio.value)
      : "";
    document.getElementById("doseLabel").textContent = next
      ? "Water (g)"
      : "Coffee (g)";
    document.getElementById("brewLabel").textContent = next
      ? "Coffee dose"
      : "Total water";
    coffeeBtn.setAttribute("aria-pressed", !next);
    waterBtn.setAttribute("aria-pressed", next);
    updateRecipe();
  }
  coffeeBtn.onclick = () => changeMode(false);
  waterBtn.onclick = () => changeMode(true);
  dose.oninput = ratio.onchange = updateRecipe;
  updateRecipe();
}

const estimator = document.querySelector(".estimator");
if (estimator) {
  const fields = [...estimator.querySelectorAll("input")];
  const output = estimator.querySelector("output");
  function calculate() {
    if (fields.some((el) => !el.value || !el.validity.valid)) {
      output.textContent = "Enter two measurements from 0.1 to 200.";
      return;
    }
    const [width, length] = fields.map((el) => el.valueAsNumber);
    if (estimator.id === "tiles") {
      const across = Math.ceil(width / 2),
        rows = Math.ceil(length / 2);
      output.textContent = `${across * rows} ${across * rows === 1 ? "tile" : "tiles"} · ${across} across by ${rows} long`;
    } else {
      const height = Math.round((120 * length) / width) / 10;
      output.textContent =
        height < 0.1
          ? "Less than 0.1 inch above the desk"
          : `About ${height} ${height === 1 ? "inch" : "inches"} above the desk`;
    }
  }
  estimator.oninput = calculate;
  calculate();
}
document
  .querySelectorAll(".brew a[href^='#gear-']")
  .forEach((el) => (el.onclick = revealGear));

const ideaFilter = document.getElementById("ideaFilter");
if (ideaFilter) {
  const links = [...document.querySelectorAll("#ideaIndex .tool-list a")];
  const simplify = (s) =>
    s.toLowerCase().replace(/[’']/g, "").replaceAll("-", " ");
  ideaFilter.oninput = () => {
    const terms = simplify(ideaFilter.value.trim()).split(/\s+/);
    let count = 0;
    links.forEach((a, i) => {
      a.hidden = !terms.every((t) =>
        simplify(ideaLinks[i][1] + " " + ideaLinks[i][2]).includes(t),
      );
      if (!a.hidden) count++;
    });
    document
      .querySelectorAll("#ideaIndex section")
      .forEach(
        (section) =>
          (section.hidden = !section.querySelector(
            ".tool-list a:not([hidden])",
          )),
      );
    document.getElementById("ideaGroups").hidden = !!ideaFilter.value.trim();
    document.getElementById("ideaCount").textContent = ideaFilter.value.trim()
      ? count
        ? count + " matching idea" + (count === 1 ? "" : "s")
        : "No matches. Try desk, car or dorm."
      : "";
  };
  ideaFilter.oninput();
}
