(() => {
  const el = (id) => document.getElementById(id);
  const desk = el("surface"),
    unit = el("unit"),
    monitor = el("monitor"),
    audio = el("audio"),
    gap = el("extra"),
    panel = el("customWidth"),
    box = el("audioWidth"),
    chart = el("elevation");
  const controls = [desk, panel, box, gap],
    bounds = controls.map((e) => [+e.min, +e.max]);
  let mm = 25.4;
  const rounded = (n) => +n.toFixed(6),
    fmt = (n) => +(n / mm).toFixed(2) + " " + unit.value;
  function changeUnits() {
    const next = unit.value === "cm" ? 10 : 25.4;
    controls.forEach((e, i) => {
      if (e.value !== "") e.value = rounded((+e.value * mm) / next);
      e.min = rounded((bounds[i][0] * 25.4) / next);
      e.max = rounded((bounds[i][1] * 25.4) / next);
    });
    mm = next;
    el("sizes").innerHTML = (
      mm === 10 ? [100, 120, 150, 180] : [40, 48, 60, 72]
    )
      .map(
        (n) =>
          '<button type="button" data-size="' +
          n +
          '">' +
          n +
          (mm === 10 ? " cm" : "″") +
          "</button>",
      )
      .join("");
  }
  function front(width, screen, count, speaker, free) {
    const scale = 678 / Math.max(width, screen * count + speaker * 2);
    const edge = (width * scale) / 2,
      w = screen * scale,
      b = speaker * scale,
      space = Math.max(0, width - screen * count - speaker * 2) * scale;
    const sep = speaker ? Math.min(space / 2, 25.4 * scale) : 0;
    const tone = free < -0.0001 ? "#b54921" : "#276352";
    let s = `<defs><linearGradient id="panelPaint" x2="0.9" y2="1"><stop stop-color="#27363e"/><stop offset=".55" stop-color="#496a71"/><stop offset="1" stop-color="#bcd1c3"/></linearGradient>
 <linearGradient id="timber"><stop stop-color="#9a603d"/><stop offset=".45" stop-color="#d1a47b"/><stop offset="1" stop-color="#926044"/></linearGradient></defs>
 <g transform="translate(380,213)" stroke="none">
 <rect x="${-edge}" width="${edge * 2}" height="15" rx="3" fill="url(#timber)"/>
 <path d="M${-edge} 27v12m0-6H${edge}m0-6v12" stroke="#686868"/>
 <text y="63" text-anchor="middle" fill="#222" font-weight="600" font-size="22">${fmt(width)} desk</text>`;
    for (let i = 0; i < count; i++) {
      let center = (i - (count - 1) / 2) * w,
        h = Math.min(153, w * (monitor.value === "lg" ? 0.42 : 0.565)),
        stand = Math.min(60, w * 0.23);
      s += `<g transform="translate(${center},0)"><rect x="${-stand / 5}" y="-54" width="${stand * 0.4}" height="52" fill="#878684"/><rect x="${-stand / 2}" width="${stand}" y="-5" height="5" rx="2" fill="#3a3937"/><rect x="${-w / 2}" width="${w}" y="${-h - 31}" height="${h}" fill="#151516" rx="5"/><rect x="${-w / 2 + 4}" width="${Math.max(0, w - 8)}" y="${-h - 27}" height="${Math.max(0, h - 10)}" rx="2" fill="url(#panelPaint)"/>${w > 110 ? '<text text-anchor="middle" y="' + (-h / 2 - 25) + '" font-size="20" font-weight="500" fill="white">' + fmt(screen) + "</text>" : ""}</g>`;
    }
    if (b)
      for (let dir of [-1, 1]) {
        let h = Math.min(142, b * 1.6),
          r = Math.min(b, h * 0.62);
        s += `<g transform="translate(${dir * ((w * count) / 2 + sep + b / 2)},0)"><rect x="${-b / 2}" y="${-h}" width="${b}" height="${h}" rx="4" fill="#60442e"/><rect x="${-b * 0.43}" y="${-h}" width="${0.86 * b}" height="${h}" fill="#302f2d"/><circle cy="${-h * 0.75}" r="${r * 0.15}" fill="#111"/><circle cy="${-h * 0.34}" r="${r * 0.33}" fill="#141414"/><circle cy="${-h * 0.34}" r="${r * 0.24}" fill="#54504a"/><circle cy="${-h * 0.34}" r="${r * 0.12}" fill="#141414"/></g>`;
      }
    s += `<path d="M${-edge} -3v-184M${edge} -3v-184" stroke="${tone}" stroke-width="2" stroke-dasharray="5 6"/></g>`;
    chart.innerHTML = s;
  }
  function refresh() {
    const own = monitor.value === "manual",
      custom = audio.value === "own";
    panel.disabled = el("customLabel").hidden = !own;
    box.disabled = el("audioLabel").hidden = !custom;
    const bad = controls.find(
      (e) => !e.disabled && (!e.value || !e.validity.valid),
    );
    el("shareDesk").disabled = !!bad;
    document
      .querySelectorAll("[data-size]")
      .forEach((b) =>
        b.setAttribute("aria-pressed", +b.dataset.size === +desk.value),
      );
    el("seeMatches").hidden = true;
    if (bad) {
      el("verdict").textContent = "Check the measurements";
      el("advice").textContent =
        "Enter a value from " +
        bad.min +
        " to " +
        bad.max +
        " " +
        unit.value +
        ".";
      chart.innerHTML = "";
      el("pickList").hidden = true;
      el("customHint").hidden = true;
      return;
    }
    const W = +desk.value * mm,
      M = own ? +panel.value * mm : monitor.value === "lg" ? 809 : 611.6,
      N = monitor.value === "dual" ? 2 : 1,
      B = custom ? +box.value * mm : audio.value === "none" ? 0 : 146;
    const total = M * N + B * 2 + +gap.value * mm,
      free = W - total,
      tooSmall = free < -0.0001;
    const verdict = el("verdict");
    verdict.textContent =
      Math.abs(free) < 0.0001
        ? "Exact fit"
        : Math.abs(free / mm) < 0.005
          ? tooSmall
            ? "Just short"
            : "Just fits"
          : fmt(Math.abs(free)) + (tooSmall ? " short" : " to spare");
    verdict.style.color = tooSmall ? "#a83c1c" : "#21564d";
    el("advice").textContent =
      fmt(total) +
      " required, including " +
      fmt(+gap.value * mm) +
      " reserved." +
      (tooSmall ? " Try a wider desk or move an accessory." : "");
    front(W, M, N, B, free);
    el("pickList").hidden = false;
    const picks = Array.from(document.querySelectorAll("[data-model]"));
    for (const p of picks)
      p.hidden =
        tooSmall ||
        !(
          p.dataset.model === monitor.value ||
          p.dataset.model === audio.value ||
          (N === 2 && p.dataset.model === "dell")
        );
    el("matchTitle").textContent = tooSmall
      ? "Adjust the layout"
      : "Gear in this layout";
    el("customHint").hidden = picks.some((p) => !p.hidden);
    el("seeMatches").hidden = !el("customHint").hidden;
    el("customHint").textContent = tooSmall
      ? "Your selected pieces need more width than you have. Change the layout above before choosing gear."
      : "Choose a preset to see its shopping link. Custom measurements stay in your shared layout.";
    el("quantity").textContent = N === 2 ? "Two displays" : "One display";
    const q = new URLSearchParams({
      unit: unit.value,
      desk: desk.value,
      screen: monitor.value,
      sound: audio.value,
      extra: gap.value,
    });
    if (own) q.set("panel", panel.value);
    if (custom) q.set("box", box.value);
    el("shareDesk").onclick = () =>
      shareGuide(
        el("shareDesk"),
        location.origin + location.pathname + "?" + q,
      );
  }
  function load() {
    const q = new URLSearchParams(location.search);
    for (const [key, e] of [
      ["unit", unit],
      ["screen", monitor],
      ["sound", audio],
    ])
      if (Array.from(e.options).some((o) => o.value === q.get(key)))
        e.value = q.get(key);
    changeUnits();
    for (const [key, e] of [
      ["desk", desk],
      ["panel", panel],
      ["box", box],
      ["extra", gap],
    ]) {
      const n = Number(q.get(key));
      if (q.has(key) && Number.isFinite(n) && n >= +e.min && n <= +e.max)
        e.value = rounded(n);
    }
    refresh();
  }
  el("dimensions").onsubmit = (e) => e.preventDefault();
  el("dimensions").oninput = (e) => {
    if (e.target === unit) changeUnits();
    refresh();
  };
  el("sizes").onclick = (e) => {
    if (e.target.dataset.size) {
      desk.value = e.target.dataset.size;
      refresh();
    }
  };
  el("resetDesk").onclick = () => location.assign(location.pathname);
  document.querySelectorAll("[data-example]").forEach(
    (b) =>
      (b.onclick = () => {
        const sample = b.dataset.example;
        unit.value = "in";
        changeUnits();
        monitor.value = sample === "lamp" ? "dell" : sample;
        audio.value = "edifier";
        desk.value = sample === "dual" ? 60 : 48;
        gap.value = sample === "lamp" ? 8 : 2;
        refresh();
        document.querySelector(".workbench").scrollIntoView({ block: "start" });
      }),
  );
  load();
})();
