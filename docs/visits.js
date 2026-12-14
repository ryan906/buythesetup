// Aggregate referral totals only. Never change the Amazon destination.
(() => {
  if (location.hostname !== "buythesetup.com" || typeof fetch !== "function")
    return;
  const endpoint =
    "https://buythesetup-counts.pearlyloom2048.chatgpt.site/count";
  const key = "bts-visit";
  const idle = 30 * 60 * 1000;
  const valid = (s) => s === "travis" || s === "jon";
  function count(source, action) {
    fetch(endpoint, {
      method: "POST",
      body: source + ":" + action,
      keepalive: true,
      credentials: "omit",
      referrerPolicy: "no-referrer",
      mode: "cors",
    }).catch(() => {});
  }
  let last;
  function visit(arrival) {
    const now = Date.now();
    const via = arrival && new URLSearchParams(location.search).get("via");
    try {
      last = JSON.parse(sessionStorage.getItem(key)) || last;
    } catch {}
    const active = last && now - last.time < idle;
    // Keep the source through internal navigation. A fresh external referral starts over.
    const external =
      arrival &&
      document.referrer &&
      !document.referrer.startsWith(location.origin + "/");
    const source = valid(via)
      ? via
      : active && !external && !via && valid(last.source)
        ? last.source
        : "site";
    if (!active || source !== last.source) count(source, "visit");
    last = { source, time: now };
    try {
      sessionStorage.setItem(key, JSON.stringify(last));
    } catch {}
    return source;
  }
  visit(true);
  function shopping(event) {
    if (
      !event.isTrusted ||
      (event.type === "auxclick" ? event.button !== 1 : event.button !== 0)
    )
      return;
    const link = event.target.closest('a[rel~="sponsored"]');
    if (link && link.hostname === "www.amazon.com")
      count(visit(false), "click");
  }
  document.addEventListener("click", shopping, true);
  document.addEventListener("auxclick", shopping, true);
})();
