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
const cats = ["All", ...new Set(data.map((d) => d.cat))];
function feature(step = 0) {
  slide = (slide + step + 3) % 3;
  let d = data[slide],
    words = d.name.split(" "),
    end = words.pop();
  hero.innerHTML = `<img alt="${d.name}" src="${d.img}"><div class=shade></div><div class=copy><div class=eyebrow>Featured setup</div><h1>${words.join(" ")}<br>${end}</h1><a class=pill href="${d.url}">View setup ${arrow}</a></div><div class="row controls"><button class=circle aria-label=Previous onclick="feature(-1)" style="transform:rotate(180deg)">${arrow}</button><button class=circle aria-label=Next onclick="feature(1)">${arrow}</button><span>0${slide + 1}</span><div class=line><i style="margin-left:${slide * 33.33}%"></i></div>03</div>`;
  let img = hero.querySelector("img");
  img.onload = () => {
    if (img !== hero.firstChild) return;
    let w = hero.clientWidth,
      h = hero.clientHeight,
      s = Math.max(w / img.naturalWidth, h / img.naturalHeight);
    d.items.forEach(([name, v, x, y], i) => {
      if (!x) return;
      let top = h / 2 + ((y - 50) * s * img.naturalHeight) / 100,
        left = w / 2 + ((x - 50) * s * img.naturalWidth) / 100;
      if (top > 25 && top < h - 25)
        hero.insertAdjacentHTML(
          "beforeend",
          `<button class=pin style="left:${left}px;top:${top}px" aria-label="${name}" onclick="detail(slide,${i})">${icon("M5 12H19M12 5V19")}</button>`,
        );
    });
  };
}
let lastWidth = innerWidth;
window.onresize = () => {
  if (!story && innerWidth !== lastWidth) {
    lastWidth = innerWidth;
    feature();
  }
};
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
window.findSetups = (q) =>
  (results.innerHTML =
    data
      .map((d, i) =>
        [d.name, d.topic, d.cat, d.items]
          .join(" ")
          .toLowerCase()
          .includes(q.toLowerCase().trim())
          ? `<button class=result onclick="detail(${i})"><img alt="" src="${d.img}">${d.name}</button>`
          : "",
      )
      .join("") || "<p>No matches. Try coffee, guitar or desk.</p>");
const story = document.querySelector("#story");
function detail(i, k = -1) {
  location.href = data[i].url + (k >= 0 ? "#gear-" + k : "");
}
function about() {
  show(
    '<div class="inner"><h2>About BuyTheSetup</h2><p>Explore ideas for the spaces where you work, play and practice. Our images are AI-generated design concepts. The shopping links help you find similar items and do not imply hands-on testing.</p><h3>Privacy</h3><p>Bookmarks, budget entries and checklists stay in this browser. Clear site data to remove them. We use no analytics scripts. Our host, GitHub Pages, processes visitor requests. Amazon receives your visit when you follow a shopping link.</p><a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub privacy statement ↗</a></div>',
  );
}
function filterBy(x) {
  modal.close();
  if (story) {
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
  if (story) {
    saveBtn.innerHTML =
      mark + (favorites.includes(+story.dataset.i) ? "Saved" : "Save setup");
    const checkboxes = [...story.querySelectorAll("input[type=checkbox]")];
    for (let c of checkboxes) {
      c.checked = !!owned[c.dataset.key];
      c.onchange = () => {
        owned[c.dataset.key] = c.checked;
        persist();
        sync();
      };
    }
    const amounts = [...story.querySelectorAll("[data-budget]")];
    function updateBudget() {
      let cents = 0;
      for (const el of amounts) {
        const key = el.dataset.budget;
        el.parentElement.hidden = !!owned[key];
        if (!owned[key] && el.validity.valid && el.value)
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
    document.querySelector("#count").textContent =
      checkboxes.filter((c) => !c.checked).length + " left";
  } else filterBy(cat);
}
function choose(x) {
  filterBy(x);
  if (!story) {
    history.replaceState(null, "", "#" + x);
    gallery.scrollIntoView();
  }
}
if (!story) {
  let h = location.hash.slice(1);
  if ([...cats, "Saved"].includes(h)) {
    cat = h;
    requestAnimationFrame(() => gallery.scrollIntoView());
  }
  feature();
}
window.addEventListener("pageshow", () => {
  try {
    favorites = JSON.parse(localStorage.bts || "[]");
    owned = JSON.parse(localStorage.gear || "{}");
  } catch {}
  sync();
});
sync();
