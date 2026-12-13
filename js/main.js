/* ==========================================================
   main.js — JEA KU website behaviour
   Builds every list from data.js and handles: language switch,
   menu, ceremony search + detail dialog, timeline, packages,
   budget estimator, gallery + lightbox, blessing wall, forms.
   ========================================================== */
{
  const $ = (id) => document.getElementById(id);

  /* ---------- helpers ---------- */
  // Escape text before putting it into HTML (protects against code injection)
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // Bilingual text: both spans exist, CSS shows the chosen language
  const t = (o) => `<span class="km">${o.km}</span><span class="en">${o.en}</span>`;
  const pic = (folder, n) => `images/${folder}/${String(n).padStart(2, "0")}.jpg`;
  const money = (n) => "$" + Math.round(n).toLocaleString("en-US");
  const KM_DIGITS = "០១២៣៤៥៦៧៨៩";
  const kmNum = (n) => String(n).replace(/\d/g, (d) => KM_DIGITS[d]);
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage off */ } },
  };

  const ICON = {
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    family: '<circle cx="8" cy="7" r="3"/><circle cx="16" cy="7" r="3"/><path d="M2 20c0-3.3 2.7-6 6-6s6 2.7 6 6M10 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/>',
    temple: '<path d="M12 2l2 4h-4zM8 9h8l1 4H7zM5 16h14l1 5H4zM12 6v3"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
    flower: '<circle cx="12" cy="12" r="2.5"/><path d="M12 9.5C10 6 10.5 3 12 2c1.5 1 2 4 0 7.5zM12 14.5c2 3.5 1.5 6.5 0 7.5c-1.5-1-2-4 0-7.5zM9.5 12C6 14 3 13.5 2 12c1-1.5 4-2 7.5 0zM14.5 12c3.5-2 6.5-1.5 7.5 0c-1 1.5-4 2-7.5 0z"/>',
    tray: '<path d="M3 14h18l-2 4H5zM6 14c0-3.3 2.7-6 6-6s6 2.7 6 6M12 5v3"/>',
    umbrella: '<path d="M3 12a9 9 0 0 1 18 0zM12 12v7a2 2 0 0 0 4 0M12 3v0"/>',
    candle: '<path d="M9 21h6M10 21V11h4v10M12 8c-1.2-1.2-1.2-2.8 0-5c1.2 2.2 1.2 3.8 0 5z"/>',
    string: '<path d="M4 12c3-4 5 4 8 0s5 4 8 0"/><circle cx="4" cy="12" r="1.5"/><circle cx="20" cy="12" r="1.5"/>',
    leaf: '<path d="M5 19C5 10 11 4 20 4c0 9-6 15-15 15zM5 19l8-8"/>',
    fruit: '<circle cx="12" cy="14" r="7"/><path d="M12 7c0-2 1-4 3-4"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    left: '<path d="M15 5l-7 7 7 7"/>',
    right: '<path d="M9 5l7 7-7 7"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    star: '<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>',
  };
  const icon = (k) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;

  /* ---------- 1. Language ---------- */
  function setLang(lang) {
    document.documentElement.dataset.lang = lang;
    document.documentElement.lang = lang;
    document.querySelectorAll(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    document.querySelectorAll("[data-ph-km]").forEach((el) => { el.placeholder = el.dataset["ph" + (lang === "km" ? "Km" : "En")]; });
    store.set("jeaku-lang", lang);
    renderPackageSelect();
  }
  document.querySelectorAll(".lang button").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));

  /* ---------- 2. Mobile menu ---------- */
  const menu = $("menu"), burger = $("burger");
  burger.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(open));
  });
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); } });

  /* ---------- 3. About: four values ---------- */
  const VALUES = [
    { ic: "heart", km: "ការគោរពឪពុកម្តាយ", en: "Respect for parents", d: { km: "គូស្វាមីភរិយាបង្ហាញការដឹងគុណចំពោះឪពុកម្តាយ និងចាស់ទុំ។", en: "The couple thanks the parents and elders who raised them." } },
    { ic: "family", km: "ការរួបរួមគ្រួសារ", en: "Family unity", d: { km: "មង្គលការភ្ជាប់គ្រួសារពីរ និងស្វាគមន៍សាច់ញាតិថ្មី។", en: "The wedding joins two families and welcomes new relatives." } },
    { ic: "temple", km: "ការថែរក្សាវប្បធម៌", en: "Cultural preservation", d: { km: "ជួយយុវជនជំនាន់ក្រោយស្គាល់អត្តសញ្ញាណខ្មែរ។", en: "Ceremonies help young people learn Khmer customs and identity." } },
    { ic: "sun", km: "ការចាប់ផ្តើមថ្មី", en: "A new beginning", d: { km: "ជានិមិត្តរូបនៃជីវិតរួម និងទំនួលខុសត្រូវរួមគ្នា។", en: "A symbol of a shared life and shared responsibilities." } },
  ];
  $("values").innerHTML = VALUES.map((v) => `
    <div class="value rv"><div class="ic">${icon(v.ic)}</div><h3>${t(v)}</h3><p>${t(v.d)}</p></div>`).join("");

  /* ---------- 4. Ceremony cards + search ---------- */
  $("cards").innerHTML = CEREMONIES.map((c, i) => `
    <article class="card rv" data-i="${i}" data-search="${esc((c.km + " " + c.roman + " " + c.en + " " + c.intro.km + " " + c.intro.en + " " + c.items.km + " " + c.items.en).toLowerCase())}">
      <div class="pic"><img src="${pic(c.folder, 1)}" alt="${esc(c.en)}" loading="lazy"><span class="num">${String(i + 1).padStart(2, "0")}</span></div>
      <div class="body">
        <p class="kh">${c.km}</p>
        <p class="rom">${c.roman} · ${c.en}</p>
        <p class="sum">${t(c.intro)}</p>
        <button class="more" data-open="${i}"><span class="km">អានបន្ថែម</span><span class="en">Learn more</span> ${icon("arrow")}</button>
      </div>
    </article>`).join("");

  $("q").addEventListener("input", (e) => {
    const q = e.target.value.trim().toLowerCase();
    let shown = 0;
    document.querySelectorAll("#cards .card").forEach((card) => {
      const ok = !q || card.dataset.search.includes(q);
      card.hidden = !ok;
      if (ok) shown++;
    });
    $("empty").hidden = shown > 0;
  });

  /* ---------- 5. Ceremony detail dialog ---------- */
  const dlg = $("dlg");
  let dlgIndex = 0;
  function openCeremony(i) {
    dlgIndex = (i + CEREMONIES.length) % CEREMONIES.length;
    const c = CEREMONIES[dlgIndex];
    const prev = CEREMONIES[(dlgIndex - 1 + CEREMONIES.length) % CEREMONIES.length];
    const next = CEREMONIES[(dlgIndex + 1) % CEREMONIES.length];
    const photos = Array.from({ length: c.photos }, (_, n) => pic(c.folder, n + 1));
    dlg.innerHTML = `
      <button class="x" data-close aria-label="Close">${icon("close")}</button>
      <div class="dlg">
        <div class="pics">
          <img class="big" id="dlgBig" src="${photos[0]}" alt="${esc(c.en)}">
          ${photos.length > 1 ? `<div class="thumbs">${photos.map((p, n) => `<button data-thumb="${p}" aria-label="Photo ${n + 1}" aria-current="${n === 0}"><img src="${p}" alt=""></button>`).join("")}</div>` : ""}
        </div>
        <div class="txt">
          <p class="step-no"><span class="km">ពិធីទី ${kmNum(dlgIndex + 1)} នៃ ${kmNum(CEREMONIES.length)}</span><span class="en">Ceremony ${dlgIndex + 1} of ${CEREMONIES.length}</span></p>
          <h3 id="dlgTitle">${c.km}</h3>
          <p class="sub">${c.roman} — ${c.en}</p>
          <h4><span class="km">សេចក្តីផ្តើម</span><span class="en">Introduction</span></h4>
          <p>${t(c.intro)}</p>
          <h4><span class="km">របៀបរៀបចំ និងដំណើរការ</span><span class="en">How it is done</span></h4>
          <ol>${c.steps.map((s) => `<li>${t(s)}</li>`).join("")}</ol>
          <h4><span class="km">សម្ភារៈដែលអាចប្រើ</span><span class="en">Items that may be used</span></h4>
          <p>${t(c.items)}</p>
          <h4><span class="km">អត្ថន័យ</span><span class="en">Meaning</span></h4>
          <p>${t(c.meaning)}</p>
          <div class="nav">
            <button data-go="${dlgIndex - 1}">${icon("left")} ${prev.km}</button>
            <button data-go="${dlgIndex + 1}">${next.km} ${icon("right")}</button>
          </div>
        </div>
      </div>`;
    if (!dlg.open) dlg.showModal();
    dlg.querySelector(".txt").scrollTop = 0;
    dlg.scrollTop = 0;
  }
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg || e.target.closest("[data-close]")) { dlg.close(); return; }
    const go = e.target.closest("[data-go]");
    if (go) { openCeremony(+go.dataset.go); return; }
    const th = e.target.closest("[data-thumb]");
    if (th) {
      $("dlgBig").src = th.dataset.thumb;
      dlg.querySelectorAll("[data-thumb]").forEach((b) => b.setAttribute("aria-current", String(b === th)));
    }
  });
  dlg.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") openCeremony(dlgIndex + 1);
    if (e.key === "ArrowLeft") openCeremony(dlgIndex - 1);
  });

  /* ---------- 6. Timeline ---------- */
  const ACTIVITY = [
    { km: "ការសូត្រមន្ត និងជូនពរតាមព្រះពុទ្ធសាសនា", en: "Buddhist prayers and blessings" },
    { km: "ទំនៀម ឬការសម្តែង (ប្រសិនបើមាន)", en: "Traditional custom or performance, where included" },
    { km: "ខាងកូនកំលោះនាំជំនូនមក", en: "The groom's family brings the wedding gifts" },
    { km: "ខាងកូនក្រមុំស្វាគមន៍ក្បួនហែ", en: "The bride's family welcomes the procession" },
    { km: "ជូនផ្កាស្លាដល់ចាស់ទុំ", en: "Offering Phka Sla to elders and family" },
    { km: "បង្ហាញការដឹងគុណចំពោះមាតាបិតា", en: "Gratitude and respect to parents" },
    { km: "ពិធីជូនពរដោយប្រើពពិល", en: "A blessing with the popil candle" },
    { km: "សំពះគោរព និងចងដៃ", en: "Respectful bows and wrist tying" },
    { km: "បាចផ្កា ឬផ្កាស្លាជូនពរ", en: "Flower or Phka Sla blessing" },
    { km: "កូនកំលោះកាន់ស្បៃកូនក្រមុំ ដើរជាមួយគ្នា", en: "The groom holds the bride's scarf as they walk" },
  ];
  $("tl").innerHTML = CEREMONIES.map((c, i) => `
    <li class="rv"><span class="dot">${String(i + 1).padStart(2, "0")}</span>
      <button data-open="${i}"><b>${c.km} <small style="font-weight:400;color:var(--gold)">· ${c.roman}</small></b><span>${t(ACTIVITY[i])}</span></button>
    </li>`).join("");

  /* ---------- 7. Attire & items ---------- */
  const li = (a) => `<li><b>${a.km}</b> <span class="en" style="display:inline;color:var(--gold)">· ${a.en}</span><span>${t(a.text)}</span></li>`;
  $("bride").innerHTML = ATTIRE.bride.map(li).join("");
  $("groom").innerHTML = ATTIRE.groom.map(li).join("");
  $("itemList").innerHTML = ITEMS.map((it) => `
    <div class="item rv"><div class="ic">${icon(it.icon)}</div><h3>${it.km}</h3><p class="sub2">${it.en}</p><p>${t(it.text)}</p></div>`).join("");

  /* ---------- 8. Packages & estimator ---------- */
  const SERVICES = [
    { k: "flowers", km: "ផ្កា និងតុបតែង", en: "Flowers & design", cost: () => PRICES.flowers },
    { k: "band", km: "ភ្លេងការប្រពៃណី", en: "Traditional band", cost: () => PRICES.traditionalBand },
    { k: "modern", km: "តន្ត្រីសម័យ", en: "Modern music", cost: (s) => PRICES.modernMusic[s.area] },
    { k: "photo", km: "ថតរូប", en: "Photography", cost: () => PRICES.photo },
    { k: "video", km: "ថតវីដេអូ", en: "Video", cost: () => PRICES.video },
    { k: "pre", km: "ថតរូបមុនរៀបការ (១ថ្ងៃ)", en: "Pre-wedding shoot (1 day)", cost: () => PRICES.preWeddingDay },
    { k: "angkor", km: "ថតរូបនៅអង្គរ (ពេញមួយថ្ងៃ)", en: "Angkor photo day", cost: () => PRICES.angkorFullDay },
  ];

  // Returns every cost line for a set of choices
  function lines(s) {
    const out = [
      { km: `ម្ហូប ${kmNum(s.tables)} តុ`, en: `Catering, ${s.tables} tables`, v: s.tables * PRICES.cateringPerTable },
      { km: "សម្លៀកបំពាក់ សក់ និងមុខ", en: "Attire, hair & makeup", v: PRICES.attire[s.area] },
    ];
    SERVICES.forEach((sv) => { if (s[sv.k]) out.push({ km: sv.km, en: sv.en, v: sv.cost(s) }); });
    return out;
  }
  const sum = (s) => lines(s).reduce((a, l) => a + l.v, 0);

  // Recommended package banner
  const rec = PACKAGES.find((p) => p.recommended);
  $("pick").innerHTML = `
    <img src="images/ceremonies/07-bangvil-popil/01.jpg" alt="Popil candle blessing" loading="lazy">
    <div class="in">
      <span class="badge">${icon("star")} <span class="km">JEA KU ណែនាំ</span><span class="en">JEA KU recommends</span></span>
      <h3>${t({ km: rec.km + " — " + rec.who.km, en: rec.en + " — " + rec.who.en })}</h3>
      <p class="amt">≈ ${money(sum(rec.preset))}</p>
      <p class="amt-note">${t({ km: `ប្រហែល ${kmNum(rec.preset.tables)} តុ (~${kmNum(rec.preset.tables * GUESTS_PER_TABLE)} នាក់) នៅទីក្រុង · មិនរាប់ទីតាំង`, en: `About ${rec.preset.tables} tables (~${rec.preset.tables * GUESTS_PER_TABLE} guests) in the city · venue not included` })}</p>
      <ul>
        <li>${t({ km: "មានពិធីប្រពៃណីទាំង ១០ — គ្រួសារមិនបាត់បង់ពិធីសំខាន់ណាមួយ", en: "All 10 traditional ceremonies — no important ritual is left out" })}</li>
        <li>${t({ km: "ថតរូប និងវីដេអូ — អនុស្សាវរីយ៍សម្រាប់ពេញមួយជីវិត", en: "Photo and video — memories you keep for life" })}</li>
        <li>${t({ km: "ផ្កា តុបតែង និងភ្លេងការប្រពៃណី — ស្អាត ប៉ុន្តែមិនខ្ជះខ្ជាយ", en: "Flowers, decoration and a traditional band — beautiful without overspending" })}</li>
        <li>${t({ km: "ថវិកាកណ្តាល — សមស្របសម្រាប់គ្រួសារភាគច្រើននៅភ្នំពេញ", en: "A middle budget that suits most families in Phnom Penh" })}</li>
      </ul>
      <a class="btn gold" href="#contact" data-pkg="${rec.id}"><span class="km">ស្នើសុំកញ្ចប់នេះ</span><span class="en">Ask for this package</span></a>
    </div>`;

  // Three package cards
  $("pkgs").innerHTML = PACKAGES.map((p) => `
    <article class="pkg${p.recommended ? " rec" : ""}">
      ${p.recommended ? `<span class="tag">★ <span class="km">ល្អបំផុត</span><span class="en">Best value</span></span>` : ""}
      <h3>${t(p)}</h3>
      <p class="who">${t(p.who)}</p>
      <p class="price">≈ ${money(sum(p.preset))}</p>
      <p class="per">${t({ km: `${kmNum(p.preset.tables)} តុ · ~${kmNum(p.preset.tables * GUESTS_PER_TABLE)} ភ្ញៀវ`, en: `${p.preset.tables} tables · ~${p.preset.tables * GUESTS_PER_TABLE} guests` })}</p>
      <p class="cer">${t(p.ceremonies)}</p>
      <ul>${lines(p.preset).map((l) => `<li><span>${t(l)}</span><span>${money(l.v)}</span></li>`).join("")}</ul>
      <button class="btn ${p.recommended ? "red" : "line"}" data-preset="${p.id}"><span class="km">កែតម្រូវកញ្ចប់នេះ</span><span class="en">Customise this</span></button>
    </article>`).join("");

  // Estimator state
  const state = Object.assign({}, rec.preset);
  $("presets").innerHTML = PACKAGES.map((p) => `<button data-preset="${p.id}">${t(p)}</button>`).join("");
  $("checks").innerHTML = SERVICES.map((s) => `
    <label><input type="checkbox" data-svc="${s.k}"> ${t(s)}</label>`).join("");

  function renderEstimate() {
    $("tables").value = state.tables;
    $("tablesOut").textContent = `${state.tables} · ~${state.tables * GUESTS_PER_TABLE}👤`;
    document.querySelectorAll("[data-area]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.area === state.area)));
    document.querySelectorAll("[data-svc]").forEach((c) => { c.checked = !!state[c.dataset.svc]; });
    const total = sum(state);
    $("total").textContent = money(total);
    $("perGuest").innerHTML = t({
      km: `ប្រហែល ${money(total / (state.tables * GUESTS_PER_TABLE))} ក្នុងម្នាក់`,
      en: `About ${money(total / (state.tables * GUESTS_PER_TABLE))} per guest`,
    });
    $("breakdown").innerHTML = lines(state).map((l) => `<tr><td>${t(l)}</td><td>${money(l.v)}</td></tr>`).join("");
  }
  $("tables").addEventListener("input", (e) => { state.tables = +e.target.value; renderEstimate(); });
  document.querySelectorAll("[data-area]").forEach((b) => b.addEventListener("click", () => { state.area = b.dataset.area; renderEstimate(); }));
  $("checks").addEventListener("change", (e) => { const c = e.target.closest("[data-svc]"); if (c) { state[c.dataset.svc] = c.checked; renderEstimate(); } });

  function usePreset(id) {
    const p = PACKAGES.find((x) => x.id === id);
    Object.assign(state, p.preset);
    renderEstimate();
    $("estimator").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // Sources
  $("sources").innerHTML = `<span class="km">ប្រភពតម្លៃ៖</span><span class="en">Price sources:</span> ` +
    SOURCES.slice(0, 3).map((s) => `<a href="${s.url}" target="_blank" rel="noopener">${esc(s.name)}</a>`).join(" · ");
  $("footSources").innerHTML = SOURCES.map((s) => `<li><a href="${s.url}" target="_blank" rel="noopener">${esc(s.name)}</a></li>`).join("");

  /* ---------- 9. Gallery + lightbox ---------- */
  const PHOTOS = [];
  GALLERY.forEach((g) => { for (let n = 1; n <= g.n; n++) PHOTOS.push({ src: pic(g.folder, n), cat: g.cat, km: g.km, en: g.en }); });
  let filter = "all";
  let visible = PHOTOS;
  $("filters").innerHTML = GALLERY_CATS.map((c) => `<button data-cat="${c.id}" aria-pressed="${c.id === "all"}">${t(c)}</button>`).join("");
  function renderGallery() {
    visible = PHOTOS.filter((p) => filter === "all" || p.cat === filter);
    $("grid").innerHTML = visible.map((p, i) => `
      <button data-photo="${i}" aria-label="${esc(p.en)}"><img src="${p.src}" alt="${esc(p.en)}" loading="lazy"><span class="cap">${t(p)}</span></button>`).join("");
    document.querySelectorAll("[data-cat]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cat === filter)));
  }
  $("filters").addEventListener("click", (e) => { const b = e.target.closest("[data-cat]"); if (b) { filter = b.dataset.cat; renderGallery(); } });

  const lb = $("lb");
  let lbI = 0;
  function showPhoto(i) {
    lbI = (i + visible.length) % visible.length;
    const p = visible[lbI];
    $("lbImg").src = p.src;
    $("lbImg").alt = p.en;
    $("lbCap").innerHTML = `${t(p)} · ${lbI + 1} / ${visible.length}`;
    lb.hidden = false;
  }
  const closeLb = () => { lb.hidden = true; };
  $("grid").addEventListener("click", (e) => { const b = e.target.closest("[data-photo]"); if (b) { showPhoto(+b.dataset.photo); $("lbX").focus(); } });
  $("lbX").addEventListener("click", closeLb);
  $("lbPrev").addEventListener("click", () => showPhoto(lbI - 1));
  $("lbNext").addEventListener("click", () => showPhoto(lbI + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") showPhoto(lbI - 1);
    if (e.key === "ArrowRight") showPhoto(lbI + 1);
  });

  /* ---------- 10. Blessing wall (saved in this browser) ---------- */
  const SAMPLE_WISHES = [
    { name: "JEA KU", text: "សូមជូនពរឱ្យគូស្វាមីភរិយាថ្មី មានសុភមង្គល ស្រឡាញ់គ្នាលុះក្ស័យ។", sample: true },
    { name: "JEA KU", text: "Wishing every couple a lifetime of love, health and happiness.", sample: true },
  ];
  let wishes = store.get("jeaku-wishes", []);
  function renderWishes() {
    const all = wishes.concat(SAMPLE_WISHES);
    $("feed").innerHTML = all.map((w) => `
      <div class="wish"><b>${esc(w.name)}</b>${w.sample ? `<small>${t({ km: "ឧទាហរណ៍", en: "example" })}</small>` : w.when ? `<small>${esc(w.when)}</small>` : ""}<p>${esc(w.text)}</p></div>`).join("");
  }
  $("wishForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("wishName").value.trim(), text = $("wishText").value.trim();
    if (!name || !text) return;
    const d = new Date();
    wishes.unshift({ name, text, when: `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}` });
    wishes = wishes.slice(0, 50);
    store.set("jeaku-wishes", wishes);
    e.target.reset();
    renderWishes();
  });

  /* ---------- 11. Contact form ---------- */
  function renderPackageSelect() {
    const sel = $("pkgSelect");
    const lang = document.documentElement.dataset.lang;
    const keep = sel.value;
    sel.innerHTML = `<option value="">${lang === "km" ? "មិនទាន់ជ្រើសរើស" : "Not sure yet"}</option>` +
      PACKAGES.map((p) => `<option value="${p.id}">${lang === "km" ? p.km : p.en}${p.recommended ? " ★" : ""}</option>`).join("");
    sel.value = keep;
  }
  $("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const lang = document.documentElement.dataset.lang;
    const name = e.target.name.value.trim();
    const msg = $("contactMsg");
    msg.hidden = false;
    msg.textContent = lang === "km"
      ? `សូមអរគុណ ${name}! (គម្រោងសិក្សា៖ សារនេះមិនទាន់ផ្ញើទៅណាទេ — ត្រូវភ្ជាប់ backend ជាមុនសិន។)`
      : `Thank you, ${name}! (Student project: this message is not sent anywhere until a backend is connected.)`;
    e.target.reset();
  });

  /* ---------- One click handler for buttons made in JS ---------- */
  document.addEventListener("click", (e) => {
    const open = e.target.closest("[data-open]");
    if (open) { openCeremony(+open.dataset.open); return; }
    const pre = e.target.closest("[data-preset]");
    if (pre) { usePreset(pre.dataset.preset); return; }
    const pk = e.target.closest("[data-pkg]");
    if (pk) {
      $("pkgSelect").value = pk.dataset.pkg;
      const p = PACKAGES.find((x) => x.id === pk.dataset.pkg);
      const lang = document.documentElement.dataset.lang;
      $("message").value = lang === "km"
        ? `ខ្ញុំចាប់អារម្មណ៍លើ${p.km} (${p.preset.tables} តុ)។ សូមផ្ញើតម្លៃលម្អិត។`
        : `I'm interested in the ${p.en} package (${p.preset.tables} tables). Please send an itemised quote.`;
    }
  });

  /* ---------- Reveal on scroll ---------- */
  const io = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12 }) : null;
  document.querySelectorAll(".rv").forEach((el) => (io ? io.observe(el) : el.classList.add("in")));

  /* ---------- Start ---------- */
  renderEstimate();
  renderGallery();
  renderWishes();
  setLang(store.get("jeaku-lang", "km"));
}
