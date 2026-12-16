(() => {
  const S = window.SITE, T = window.T, $ = id => document.getElementById(id);
  const nav = (navigator.language || "fr").slice(0, 2);
  let L = localStorage.getItem("lang") || (S.langs.includes(nav) ? nav : S.langs[0]);
  let cat = "", sel = { service: "", day: "", slot: "" };
  const tx = o => (o && typeof o === "object") ? (o[L] || o.fr || o.en || "") : (o || "");
  const wa = m => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(m)}`;
  const money = p => p == null ? T[L].ask : `${p} ${S.currency}`;
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const isImg = s => /\.(svg|png|jpe?g|webp|gif)$/i.test(s || "");

  function logo(node) { node.textContent = ""; if (isImg(S.logo)) { const i = el("img"); i.src = S.logo; i.alt = ""; i.height = 28; node.append(i); } else node.textContent = S.logo; }

  function card(item, isProduct) {
    const c = el("article", "card" + (item.available === false ? " sold" : ""));
    if (item.img) { const i = el("img", "thumb"); i.src = item.img; i.alt = tx(item.name); i.loading = "lazy"; c.append(i); }
    else c.append(el("div", "thumb", isProduct ? "✦" : "✂"));
    if (item.available === false) c.append(el("span", "tag out", T[L].out));
    else if (item.badge) c.append(el("span", "tag", tx(item.badge)));
    const b = el("div", "b");
    b.append(el("h3", "", tx(item.name)));
    if (item.desc) b.append(el("p", "", tx(item.desc)));
    b.append(el("span", "price", money(item.price) + (item.duration ? " · " + item.duration : "")));
    if (isProduct && item.available !== false) {
      const a = el("a", "btn", T[L].order); a.target = "_blank"; a.rel = "noopener"; a.href = wa(T[L].hello + tx(item.name)); b.append(a);
    }
    c.append(b); return c;
  }

  function chips(parent, list, key, getV) {
    list.forEach(v => { const b = el("button", "chip" + (sel[key] === v ? " on" : ""), v); b.type = "button";
      b.onclick = () => { sel[key] = v; renderBook(); }; parent.append(b); });
  }

  function renderBook() {
    const box = $("book"), ok = S.services.length && S.booking.days.length;
    $("s-book").hidden = !ok; if (!ok) return;
    const who = $("who") ? $("who").value : ""; box.textContent = "";
    [["pickService", S.services.map(s => tx(s.name)), "service"], ["pickDay", S.booking.days, "day"], ["pickSlot", S.booking.slots, "slot"]].forEach(([lab, arr, key]) => {
      box.append(el("b", "", T[L][lab])); const r = el("div", "row"); chips(r, arr, key); box.append(r); });
    const inp = el("input"); inp.id = "who"; inp.placeholder = T[L].yourName; inp.maxLength = 40; inp.value = who; box.append(inp);
    const send = el("button", "btn", T[L].send); send.type = "button"; send.style.width = "100%";
    send.onclick = () => { if (!sel.service || !sel.day || !sel.slot) return alert(T[L].fill);
      window.open(wa(T[L].bookMsg + sel.service + T[L].on + sel.day + T[L].at + sel.slot + "." + (inp.value ? T[L].me + inp.value : "")), "_blank"); };
    box.append(send);
  }

  function renderProducts() {
    const cats = [...new Set(S.products.map(p => tx(p.category)).filter(Boolean))];
    const f = $("filters"); f.textContent = "";
    if (cats.length > 1) [""].concat(cats).forEach(c => { const b = el("button", "chip" + (cat === c ? " on" : ""), c || T[L].all); b.type = "button"; b.onclick = () => { cat = c; renderProducts(); }; f.append(b); });
    const g = $("products"); g.textContent = "";
    S.products.filter(p => !cat || tx(p.category) === cat).forEach(p => g.append(card(p, true)));
  }

  function render() {
    document.documentElement.lang = L; localStorage.setItem("lang", L);
    document.title = S.name;
    const r = document.documentElement.style; r.setProperty("--accent", S.accent); r.setProperty("--accent2", S.accent2 || S.accent);
    if (S.theme && S.theme !== "auto") document.documentElement.dataset.theme = S.theme;
    logo($("navLogo")); $("navName").textContent = S.name; $("name").textContent = S.name;
    $("heroPill").textContent = tx(S.pill); $("heroPill").hidden = !tx(S.pill);
    $("tagline").textContent = tx(S.tagline);
    const cta = T[L].cta, link = wa(T[L].hello + S.name);
    ["mainCta", "navCta", "floatCta"].forEach(i => { $(i).textContent = i === "floatCta" ? "💬 WhatsApp" : cta; $(i).href = link; });
    $("seeCta").textContent = T[L].see; $("seeCta").hidden = !S.products.length;
    $("trust").textContent = ""; (S.trust || []).forEach(t => $("trust").append(el("li", "", tx(t))));
    const lb = $("langBox"); lb.textContent = "";
    if (S.langs.length > 1) S.langs.forEach(l => { const b = el("button", l === L ? "on" : "", l.toUpperCase()); b.onclick = () => { L = l; render(); }; lb.append(b); });

    $("catalogue").hidden = !S.products.length; $("t-products").textContent = T[L].products; renderProducts();
    $("s-services").hidden = !S.services.length; $("t-services").textContent = T[L].services;
    $("services").textContent = ""; S.services.forEach(s => $("services").append(card(s, false)));
    $("t-book").textContent = T[L].book; renderBook();
    $("s-gallery").hidden = !S.gallery.length; $("t-gallery").textContent = T[L].gallery;
    $("gallery").textContent = ""; S.gallery.forEach(u => { const i = el("img"); i.src = u; i.alt = ""; i.loading = "lazy"; i.onclick = () => { $("lb").hidden = false; $("lb").querySelector("img").src = u; }; $("gallery").append(i); });
    $("s-about").hidden = !tx(S.about); $("t-about").textContent = T[L].about; $("about").textContent = tx(S.about);
    $("foot").textContent = `© ${new Date().getFullYear()} ${S.name} · ${tx(S.footer)}`; $("made").textContent = T[L].made;
    observe();
  }
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .08 }) : null;
  function observe() { document.querySelectorAll(".reveal:not(.in)").forEach(n => io ? io.observe(n) : n.classList.add("in")); }
  $("lb").onclick = () => $("lb").hidden = true;
  render();
})();
