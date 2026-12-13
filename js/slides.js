/* ==========================================================
   slides.js — builds the slideshow from CEREMONIES in data.js and handles
   navigation: arrows, keyboard, dots, menu, photo viewer.
   ========================================================== */
{
  const $ = (id) => document.getElementById(id);
  const deck = $("deck");
  // Build the slide list from the website data (js/data.js)
  const SLIDES = [
    { type: "cover", folder: "cover", photos: 1, km: "អាពាហ៍ពិពាហ៍ខ្មែរ", en: "JEA KU · Khmer Wedding",
      text: "ពិធីប្រពៃណីទាំង ១០ ក្នុងអាពាហ៍ពិពាហ៍ខ្មែរ", textEn: "The ten traditional ceremonies of a Khmer wedding" },
    ...CEREMONIES.map((c) => ({ folder: c.folder, photos: c.photos, km: c.km, en: c.en, roman: c.roman, text: c.intro.km, textEn: c.intro.en })),
    { type: "end", folder: "reception", photos: 1, km: "សូមអរគុណ", en: "Thank You · JEA KU ជាគូ",
      text: "សូមជូនពរឲ្យគូស្វាមីភរិយាទាំងអស់ មានសុភមង្គលរហូតតទៅ", textEn: "Wishing every couple a lifetime of happiness" },
  ];
  const total = SLIDES.length;
  let current = 0;

  // Photo path helper: images/<folder>/01.jpg
  const photo = (s, n) => `images/${s.folder}/${String(n).padStart(2, "0")}.jpg`;
  const list = (s) => Array.from({ length: s.photos }, (_, i) => photo(s, i + 1));

  // Small Khmer-style ornament (lotus between two lines)
  const ORN = `<svg class="orn" viewBox="0 0 150 18" aria-hidden="true">
    <path d="M0 9h56M94 9h56"/>
    <path d="M75 2c-5 4-5 10 0 14c5-4 5-10 0-14z"/>
    <path d="M75 9c-6-4-12-3-15 0c3 3 9 4 15 0zM75 9c6-4 12-3 15 0c-3 3-9 4-15 0z"/>
    <circle cx="62" cy="9" r="1.6"/><circle cx="88" cy="9" r="1.6"/></svg>`;

  // Khmer numerals for the step label
  const KM_NUM = "០១២៣៤៥៦៧៨៩";
  const toKm = (n) => String(n).replace(/\d/g, (d) => KM_NUM[d]);
  const ceremonyCount = SLIDES.filter((s) => !s.type).length;

  /* ---------- Build slides ---------- */
  let step = 0;
  deck.innerHTML = SLIDES.map((s, i) => {
    if (s.type) {
      return `
      <section class="slide full" id="slide-${i + 1}" aria-label="${s.en}">
        <img class="bg" src="${photo(s, 1)}" alt="${s.en}">
        <div class="shade"></div>
        ${s.type === "cover" ? `<div class="hint" aria-hidden="true">Scroll down · រំកិលចុះ
          <svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></div>` : ""}
        <div class="hero">
          <h1>${s.km}</h1>
          <p class="en">${s.en}</p>
          ${ORN}
          <p class="km-text">${s.text}</p>
          <p class="en-text">${s.textEn}</p>
          ${s.type === "cover"
            ? `<button class="start" data-go="1">ចាប់ផ្តើម · Start
                 <svg viewBox="0 0 24 24"><path d="M5 9l7 7 7-7"/></svg></button>`
            : `<button class="start" data-go="0">
                 <svg viewBox="0 0 24 24"><path d="M5 15l7-7 7 7"/></svg> ត្រឡប់ទៅដើម · Back to start</button>`}
        </div>
      </section>`;
    }
    step++;
    const photos = list(s);
    return `
      <section class="slide" id="slide-${i + 1}" aria-label="${s.en}">
        <div class="photos">
          <button class="main-photo" data-slide="${i}" aria-label="Open photo">
            <img src="${photos[0]}" alt="${s.en}" loading="${i < 3 ? "eager" : "lazy"}">
            <span class="zoom"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5M11 8v6M8 11h6"/></svg></span>
          </button>
          ${photos.length > 1 ? `<div class="thumbs">${photos.map((p, n) => `
            <button class="thumb" data-slide="${i}" data-n="${n}" aria-label="Photo ${n + 1}" aria-current="${n === 0}">
              <img src="${p}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}
        </div>
        <div class="panel">
          <p class="step">ពិធីទី ${toKm(step)} · ${step} of ${ceremonyCount}</p>
          <h2>${s.km}</h2>
          <p class="en">${s.en}</p>
          ${s.roman && s.roman !== s.en ? `<p class="roman">${s.roman}</p>` : ""}
          ${ORN}
          <p class="km-text">${s.text}</p>
          <p class="en-text">${s.textEn}</p>
        </div>
      </section>`;
  }).join("");

  const slides = [...deck.querySelectorAll(".slide")];
  const shown = SLIDES.map(() => 0); // which photo is showing on each slide

  /* ---------- Dots & menu ---------- */
  $("dots").innerHTML = SLIDES.map((s, i) =>
    `<button class="dot" data-go="${i}" aria-label="${s.en}" title="${s.en}"></button>`).join("");
  $("menuList").innerHTML = SLIDES.map((s, i) => `
    <li><button data-go="${i}">
      <img src="${photo(s, 1)}" alt="" loading="lazy">
      <div><b>${s.km}</b><span>${i + 1}. ${s.en}</span></div>
    </button></li>`).join("");

  /* ---------- Navigation ---------- */
  function goTo(i) {
    i = Math.max(0, Math.min(total - 1, i));
    deck.scrollTo({ top: slides[i].offsetTop });
    setActive(i);
  }

  function setActive(i) {
    current = i;
    slides.forEach((el, n) => el.classList.toggle("active", n === i));
    document.querySelectorAll(".dot, .menu-list button")
      .forEach((b) => b.setAttribute("aria-current", String(+b.dataset.go === i)));
    $("count").textContent = `${i + 1} / ${total}`;
    $("prev").disabled = i === 0;
    $("next").disabled = i === total - 1;
    try {
      if (location.hash !== `#slide-${i + 1}`) history.replaceState(null, "", `#slide-${i + 1}`);
    } catch (err) { /* hash not allowed here */ }
  }

  // Keep state in sync as the user scrolls down / up
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        const i = slides.indexOf(en.target);
        if (i !== current) setActive(i);
      }
    });
  }, { root: deck, threshold: 0.55 });
  slides.forEach((el) => io.observe(el));

  // Keep the right slide in view after resizing
  const ro = new ResizeObserver(() => {
    deck.style.scrollBehavior = "auto";
    deck.scrollTop = slides[current].offsetTop;
    deck.style.scrollBehavior = "";
  });
  ro.observe(deck);

  $("prev").addEventListener("click", () => goTo(current - 1));
  $("next").addEventListener("click", () => goTo(current + 1));

  /* ---------- Photos on a slide ---------- */
  function showPhoto(si, n) {
    const s = SLIDES[si];
    n = (n + s.photos) % s.photos;
    shown[si] = n;
    const img = slides[si].querySelector(".main-photo img");
    img.style.opacity = 0;
    setTimeout(() => { img.src = photo(s, n + 1); img.style.opacity = 1; }, 180);
    slides[si].querySelectorAll(".thumb")
      .forEach((b) => b.setAttribute("aria-current", String(+b.dataset.n === n)));
  }

  /* ---------- Lightbox ---------- */
  const lb = $("lightbox");
  let lbSlide = 0, lbN = 0;
  function openLb(si, n) {
    lbSlide = si; lbN = n;
    const s = SLIDES[si];
    $("lbImg").src = photo(s, n + 1);
    $("lbImg").alt = s.en;
    $("lbCap").textContent = `${s.km} · ${s.en} — ${n + 1} / ${s.photos}`;
    const many = s.photos > 1;
    $("lbPrev").hidden = !many; $("lbNext").hidden = !many;
    lb.hidden = false;
    $("lbClose").focus();
  }
  function stepLb(d) {
    const s = SLIDES[lbSlide];
    const n = (lbN + d + s.photos) % s.photos;
    openLb(lbSlide, n);
    showPhoto(lbSlide, n);
  }
  function closeLb() { lb.hidden = true; deck.focus(); }
  $("lbClose").addEventListener("click", closeLb);
  $("lbPrev").addEventListener("click", () => stepLb(-1));
  $("lbNext").addEventListener("click", () => stepLb(1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });

  /* ---------- Menu ---------- */
  const menu = $("menu");
  const openMenu = () => { menu.hidden = false; menu.querySelector('[aria-current="true"]')?.focus(); };
  const closeMenu = () => { menu.hidden = true; };
  $("menuBtn").addEventListener("click", openMenu);
  $("menuClose").addEventListener("click", closeMenu);
  menu.addEventListener("click", (e) => { if (e.target === menu) closeMenu(); });

  /* ---------- One click handler for buttons built in JS ---------- */
  document.addEventListener("click", (e) => {
    const go = e.target.closest("[data-go]");
    if (go) { closeMenu(); goTo(+go.dataset.go); return; }
    const th = e.target.closest(".thumb");
    if (th) { showPhoto(+th.dataset.slide, +th.dataset.n); return; }
    const mp = e.target.closest(".main-photo");
    if (mp) openLb(+mp.dataset.slide, shown[+mp.dataset.slide]);
  });

  /* ---------- Full screen ---------- */
  function toggleFull() {
    try {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
      else document.exitFullscreen();
    } catch (err) { /* not allowed here */ }
  }
  $("fullBtn").addEventListener("click", toggleFull);

  /* ---------- Keyboard ---------- */
  document.addEventListener("keydown", (e) => {
    if (!lb.hidden) {
      if (e.key === "Escape") closeLb();
      if (e.key === "ArrowLeft") stepLb(-1);
      if (e.key === "ArrowRight") stepLb(1);
      return;
    }
    if (!menu.hidden) { if (e.key === "Escape") closeMenu(); return; }
    if (["ArrowDown", "ArrowRight", "PageDown", " "].includes(e.key)) { e.preventDefault(); goTo(current + 1); }
    if (["ArrowUp", "ArrowLeft", "PageUp"].includes(e.key)) { e.preventDefault(); goTo(current - 1); }
    if (e.key === "Home") goTo(0);
    if (e.key === "End") goTo(total - 1);
    if (e.key === "f" || e.key === "F") toggleFull();
    if (e.key === "m" || e.key === "M") openMenu();
  });

  /* ---------- Start (supports links like #slide-5) ---------- */
  const fromHash = () => {
    const m = location.hash.match(/^#slide-(\d+)$/);
    return m ? Math.min(total, +m[1]) - 1 : 0;
  };
  window.addEventListener("hashchange", () => goTo(fromHash()));
  requestAnimationFrame(() => {
    const i = fromHash();
    deck.style.scrollBehavior = "auto";
    deck.scrollTop = slides[i].offsetTop;
    deck.style.scrollBehavior = "";
    setActive(i);
  });
}
