/* =========================================================
   MITUGIFT by Adi — main script
   ========================================================= */
(() => {
  const S = window.SITE, CATS = window.CATEGORIES, P = window.PRODUCTS.filter(p => !p.hidden), D = window.DEFAULTS;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const page = document.body.dataset.page;
  const params = new URLSearchParams(location.search);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const catOf = (id) => CATS.find(c => c.id === id);
  const prodOf = (id) => P.find(p => p.id === id);
  const productUrl = (id) => `product.html?p=${encodeURIComponent(id)}`;

  /* gentle reveal on scroll */
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } }), { threshold: 0, rootMargin: "0px 0px 12% 0px" });
  const observe = (root = document) => $$("[data-reveal]:not(.is-visible)", root).forEach(el => io.observe(el));

  /* ---------- Icons (thin line, gold) ---------- */
  const L = 'fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"';
  const ART = {
    gift: `<path d="M8 24h48v10H8zM12 34v22h40V34M32 24v32"/><path d="M32 24c-4-10-15-12-15-5 0 4 8 5 15 5zM32 24c4-10 15-12 15-5 0 4-8 5-15 5z"/>`,
    box: `<path d="M8 24h48v10H8zM12 34v22h40V34M32 24v32"/><path d="M32 24c-4-10-15-12-15-5 0 4 8 5 15 5zM32 24c4-10 15-12 15-5 0 4-8 5-15 5z"/>`,
    boxes: `<path d="M6 34h24v22H6zM34 34h24v22H34zM18 34v22M46 34v22"/><path d="M14 12h36v14H14zM32 12v14"/>`,
    snack: `<path d="M18 8h28l-3 6 3 6-3 6 3 6-3 6 3 6-3 6 3 6H18l3-6-3-6 3-6-3-6 3-6-3-6 3-6z"/><path d="M26 30h12M26 36h8"/>`,
    bubbles: `<circle cx="24" cy="38" r="12"/><circle cx="44" cy="22" r="8"/><circle cx="46" cy="46" r="5"/><path d="M18 34a7 7 0 0 1 6-5"/>`,
    popcorn: `<path d="M16 26h32l-5 30H21z"/><path d="M27 26l1 30M37 26l-1 30"/><path d="M16 26c-4-6 2-12 7-9 1-6 9-7 11-2 3-5 11-3 10 3 5-1 8 5 4 8"/>`,
    drink: `<path d="M20 14h24v42H20z"/><path d="M28 14V6h12"/><path d="M20 26h24M20 44h24"/>`,
    lamp: `<path d="M20 8h24l8 22H12z"/><path d="M32 30v18M22 56h20M26 48h12v8H26z"/>`,
    cup: `<path d="M16 12h32l-4 44H20z"/><path d="M17 24h30"/><path d="M28 36c2-3 6-3 8 0"/>`,
    mic: `<rect x="24" y="6" width="16" height="28" rx="8"/><path d="M16 28a16 16 0 0 0 32 0M32 44v12M24 56h16"/>`,
    star: `<path d="M32 8l7 15 16 2-12 11 3 16-14-8-14 8 3-16L9 25l16-2z"/>`,
    candle: `<path d="M18 28h28v26a4 4 0 0 1-4 4H22a4 4 0 0 1-4-4z"/><path d="M32 28v-6"/><path d="M32 8c4 5 4 8 0 11-4-3-4-6 0-11z"/><path d="M24 40h16"/>`,
    matches: `<rect x="10" y="22" width="44" height="28" rx="3"/><path d="M10 30h44"/><path d="M22 22V10M30 22V12M38 22V10"/><circle cx="22" cy="9" r="2"/><circle cx="30" cy="11" r="2"/><circle cx="38" cy="9" r="2"/>`,
    perfume: `<rect x="16" y="24" width="32" height="32" rx="6"/><path d="M26 24v-8h12v8M28 16v-6h8v6"/><path d="M24 40h16"/>`,
    tube: `<path d="M24 6h16M26 6v44a6 6 0 0 0 12 0V6"/><path d="M26 30h12"/><circle cx="32" cy="40" r="2"/><circle cx="31" cy="46" r="1.5"/>`,
    bow: `<path d="M32 30c-8-10-20-12-20-4s12 8 20 4zM32 30c8-10 20-12 20-4s-12 8-20 4z"/><path d="M32 30l-10 22M32 30l10 22"/><circle cx="32" cy="30" r="3"/>`,
    card: `<rect x="8" y="14" width="48" height="36" rx="3"/><path d="M8 18l24 16 24-16"/>`,
    heart: `<path d="M32 54S8 40 8 23a12 12 0 0 1 24-5 12 12 0 0 1 24 5c0 17-24 31-24 31z"/>`,
    rings: `<circle cx="24" cy="38" r="14"/><circle cx="40" cy="38" r="14"/><path d="M28 14l4-6 4 6-4 4z"/>`,
    mug: `<path d="M12 18h32v28a8 8 0 0 1-8 8H20a8 8 0 0 1-8-8z"/><path d="M44 24h4a7 7 0 0 1 0 14h-4"/><path d="M22 6c-2 3 2 5 0 8M30 6c-2 3 2 5 0 8"/>`,
    coffee: `<path d="M12 22h32v24a8 8 0 0 1-8 8H20a8 8 0 0 1-8-8z"/><path d="M44 28h4a6 6 0 0 1 0 12h-4"/><path d="M24 8c-2 3 2 6 0 9M32 8c-2 3 2 6 0 9"/><path d="M8 58h40"/>`,
    shirt: `<path d="M22 8l-14 8 5 11 6-3v32h26V24l6 3 5-11-14-8c0 5-4 8-10 8s-10-3-10-8z"/>`,
    onesie: `<path d="M24 8h16l12 8-5 10-5-3v15l6 12-8 4-6-8-6 8-8-4 6-12V23l-5 3-5-10z"/><path d="M28 8a4 4 0 0 0 8 0"/>`,
    magnet: `<path d="M14 10h12v22a6 6 0 0 0 12 0V10h12v22a18 18 0 0 1-36 0z"/><path d="M14 18h12M38 18h12"/>`,
    mousepad: `<rect x="6" y="14" width="52" height="38" rx="6"/><rect x="34" y="24" width="14" height="20" rx="7"/><path d="M41 24v6"/>`,
    kippah: `<path d="M8 40a24 24 0 0 1 48 0z"/><path d="M8 40h48M20 26l4 6M32 18v8M44 26l-4 6"/>`,
    notebook: `<rect x="16" y="6" width="34" height="52" rx="4"/><path d="M11 16h8M11 28h8M11 40h8"/><path d="M26 20h16M26 28h12"/><path d="M54 14v40l-2 4-2-4V14z"/>`,
    frame: `<rect x="8" y="10" width="48" height="44" rx="3"/><rect x="15" y="17" width="34" height="30"/><path d="M15 41l10-10 8 8 5-5 11 11"/><circle cx="40" cy="25" r="3"/>`,
    menorah: `<path d="M32 14v42M20 56h24"/><path d="M12 22v8a20 20 0 0 0 40 0v-8M20 22v8a12 12 0 0 0 24 0v-8M26 22v6a6 6 0 0 0 12 0v-6"/><path d="M12 14v4M20 14v4M26 14v4M32 8v2M38 14v4M44 14v4M52 14v4"/>`,
    plant: `<path d="M18 40h28l-4 18H22z"/><path d="M32 40V24"/><path d="M32 28c-10 0-14-8-14-14 8 0 14 4 14 14zM32 24c0-8 6-14 14-14 0 8-4 14-14 14z"/>`,
    wine: `<path d="M22 6h20v10a10 10 0 0 1-20 0z"/><path d="M32 26v24M22 56h20"/><path d="M22 14h20"/>`,
    honey: `<path d="M18 20h28v32a6 6 0 0 1-6 6H24a6 6 0 0 1-6-6z"/><path d="M16 14h32v6H16z"/><path d="M26 34a6 6 0 0 0 12 0c0-4-6-10-6-10s-6 6-6 10z"/>`,
    sticker: `<path d="M10 10h44v30L40 54H10z"/><path d="M54 40H40v14"/><path d="M22 28a10 10 0 0 0 20 0"/>`,
    tag: `<path d="M8 32L30 10h22v22L30 54z"/><circle cx="42" cy="20" r="4"/>`,
    palette: `<path d="M32 8a24 24 0 0 0 0 48c4 0 6-3 4-7s0-7 4-7h6a10 10 0 0 0 10-10C56 18 45 8 32 8z"/><circle cx="20" cy="30" r="3"/><circle cx="26" cy="19" r="3"/><circle cx="38" cy="18" r="3"/><circle cx="46" cy="27" r="3"/>`
  };
  const UI = {
    arrow: `<path d="M19 12H5M11 6l-6 6 6 6"/>`,
    arrowR: `<path d="M5 12h14M13 6l6 6-6 6"/>`,
    up: `<path d="M12 19V5M6 11l6-6 6 6"/>`,
    plus: `<path d="M12 5v14M5 12h14"/>`,
    check: `<path d="M5 12l5 5 9-10"/>`,
    close: `<path d="M6 6l12 12M18 6L6 18"/>`,
    bag: `<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>`,
    phone: `<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>`,
    pin: `<path d="M12 22s8-7 8-13a8 8 0 0 0-16 0c0 6 8 13 8 13z"/><circle cx="12" cy="9" r="3"/>`,
    clock: `<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>`,
    search: `<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>`,
    share: `<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>`,
    truck: `<path d="M1 3h15v13H1zM16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>`,
    sparkle: `<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/>`,
    heart: `<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>`,
    ruler: `<path d="M3 17L17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/>`,
    users: `<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>`,
    wallet: `<rect x="2" y="6" width="20" height="14" rx="2"/><path d="M2 10h20M16 15h2"/>`,
    palette: `<path d="M12 2a10 10 0 0 0 0 20c1.7 0 2.5-1.3 1.7-3S14 16 15.7 16H18a4 4 0 0 0 4-4c0-5.5-4.5-10-10-10z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7" r="1"/>`,
    eye: `<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>`,
    smile: `<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>`,
    leaf: `<path d="M11 20A7 7 0 0 1 4 13c0-6 5-10 16-10 0 11-4 17-9 17z"/><path d="M4 21c3-5 6-8 11-11"/>`,
    ig: `<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/>`
  };
  const WA = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4C2.7 15.6 2.2 13.8 2.2 12 2.2 6.6 6.6 2.2 12 2.2c2.6 0 5.1 1 6.9 2.9 1.8 1.8 2.9 4.3 2.9 6.9 0 5.4-4.4 9.8-9.8 9.8zm8.4-18.2C18.1 1.3 15.1 0 12 0 5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.6 6L0 24l6.2-1.6c1.8 1 3.8 1.5 5.8 1.5 6.6 0 12-5.4 12-12 0-3.2-1.2-6.2-3.6-8.3z"/></svg>`;
  const ui = (n) => n === "wa" ? WA : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${UI[n] || ""}</svg>`;
  const art = (n) => `<svg viewBox="0 0 64 64" ${L} aria-hidden="true">${ART[n] || ART.gift}</svg>`;

  /* media block: real image if exists, otherwise elegant placeholder */
  const imgsOf = (p) => (p.images || []).map(x => typeof x === "string" ? { src: x } : x);
  const media = (o, { cls = "", idx = 0, badge = "", ar = "" } = {}) => {
    const im = imgsOf(o)[idx];
    return `<div class="media ${cls}"${ar ? ` style="--ar:${ar}"` : ""}>
      ${im ? `<img src="${esc(im.src)}" alt="${esc(o.title || o.name || "")}" loading="lazy">${im.mock ? `<span class="media__tag">הדמיה</span>` : ""}`
           : `<div class="media__ph">${art(o.icon)}</div>`}
      ${badge}</div>`;
  };
  Object.assign(UI, {
    menu: `<path d="M4 7h16M4 12h16M4 17h16"/>`,
    chev: `<path d="M15 6l-6 6 6 6"/>`,
    chevR: `<path d="M9 6l6 6-6 6"/>`,
    minus: `<path d="M5 12h14"/>`,
    pause: `<path d="M9 6v12M15 6v12"/>`,
    play: `<path d="M8 5l11 7-11 7z"/>`,
    grid: `<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>`,
    home: `<path d="M3 11l9-8 9 8M5 10v10h14V10"/>`,
    info: `<circle cx="12" cy="12" r="10"/><path d="M12 11v6M12 7.5h.01"/>`,
    image: `<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>`,
    doc: `<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h8M9 17h6"/>`,
    zoom: `<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M11 8v6M8 11h6"/>`,
    tag: `<path d="M3 12V3h9l9 9-9 9z"/><circle cx="7.5" cy="7.5" r="1.5"/>`,
    quote: `<path d="M10 7H6a2 2 0 0 0-2 2v4h4v4H4M20 7h-4a2 2 0 0 0-2 2v4h4v4h-4"/>`
  });

  /* ---------- WhatsApp ---------- */
  const waLink = (msg) => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(msg || "היי עדי! הגעתי מהאתר ואשמח לשמוע פרטים 🎁")}`;
  const shareLink = (text) => `https://wa.me/?text=${encodeURIComponent(text)}`;
  const askLink = (p) => waLink(`היי עדי! 🎁 אשמח לפרטים על: ${p.title}\n${location.origin}${location.pathname.replace(/[^/]*$/, "")}${productUrl(p.id)}`);
  const price = (p) => p.price == null ? `<span class="price price--quote">מחיר לפי הצעה</span>` : `<span class="price"><small>החל מ־</small>₪${p.price}</span>`;

  /* ---------- Request list + favorites (saved in this browser only) ---------- */
  const store = (k) => ({
    get: () => { try { return JSON.parse(localStorage.getItem(k)) || []; } catch (e) { return []; } },
    set: (v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} updateCounts(); }
  });
  const LIST = store("mtg-list"), FAV = store("mtg-fav");
  const getList = LIST.get, setList = LIST.set;
  const inList = (id) => getList().some(x => x.id === id);
  const isFav = (id) => FAV.get().includes(id);
  const addToList = (id, qty, img = 0) => {
    const l = getList(); const p = prodOf(id); const q = Math.max(+qty || p?.minQty || 1, 1);
    const it = l.find(x => x.id === id && (x.img || 0) === img); if (it) it.qty = q; else l.push({ id, qty: q, img });
    setList(l); toast("נוסף לסל הקניות ✓");
    $$(".count--list").forEach(c => { c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump"); });
  };
  const toggleFav = (id) => {
    const f = FAV.get(); const on = !f.includes(id);
    FAV.set(on ? [...f, id] : f.filter(x => x !== id));
    toast(on ? "נשמר במועדפים ♡" : "הוסר מהמועדפים");
    return on;
  };
  function updateCounts() {
    const n = getList().length, f = FAV.get().length;
    $$(".count--list").forEach(c => { c.textContent = n; c.classList.toggle("is-on", n > 0); });
    $$(".count--fav").forEach(c => { c.textContent = f; c.classList.toggle("is-on", f > 0); });
  }

  /* ---------- Layout: header, side menu, search, footer ---------- */
  const isCat = (id) => page === "shop" && params.get("cat") === id;
  const MORE = [
    ["gallery.html", "עבודות", "image", page === "gallery"],
    ["about.html", "אודות", "info", page === "about"],
    ["cart.html", "סל הקניות", "bag", page === "cart"],
    ["contact.html", "צור קשר", "phone", page === "contact"],
    ["terms.html", "תנאי הזמנה ומשלוחים", "doc", page === "terms"]
  ];
  const logo = (cls = "") => `<a href="index.html" class="logo ${cls}" aria-label="${S.name} — לדף הבית">
      <img src="${S.logo}" alt="" width="56" height="56">
      <span class="logo__words"><span class="logo__name">MITUGIFT</span><span class="logo__by">by Adi</span></span></a>`;
  const countN = getList().length;

  document.body.insertAdjacentHTML("afterbegin", `
    <a class="skip" href="#main">דילוג לתוכן</a>
    <header class="hd">
      <div class="container hd__top">
        <div class="hd__side hd__side--start">
          <button class="circle burger" aria-label="תפריט" aria-expanded="false" aria-controls="drawer">${ui("menu")}</button>
          <button class="circle search-btn" aria-label="חיפוש" aria-expanded="false" aria-controls="search-panel">${ui("search")}</button>
        </div>
        ${logo()}
        <form class="hd__search" action="shop.html" role="search">
          <input name="q" type="search" placeholder="חיפוש מוצר, אירוע או מתנה…" aria-label="חיפוש באתר" autocomplete="off">
          <button aria-label="חיפוש">${ui("search")}</button>
          <div class="suggest" hidden></div>
        </form>
        <div class="hd__side hd__side--end">
          <a href="${waLink()}" target="_blank" rel="noopener" class="circle hd__wa" aria-label="וואטסאפ">${ui("wa")}</a>
          <a href="shop.html?fav=1" class="circle" aria-label="המועדפים שלי">${ui("heart")}<span class="count count--fav" aria-hidden="true">0</span></a>
          <a href="cart.html" class="circle" aria-label="סל הקניות שלי">${ui("bag")}<span class="count count--list" aria-hidden="true">${countN}</span></a>
        </div>
      </div>
      <nav class="catbar" aria-label="קטגוריות">
        <div class="container catbar__inner">
          <a href="shop.html" class="${page === "shop" && !params.get("cat") && !params.get("fav") ? "is-active" : ""}">כל המוצרים</a>
          ${CATS.map(c => `<a href="shop.html?cat=${c.id}" class="${isCat(c.id) ? "is-active" : ""}">${c.short}</a>`).join("")}
          <div class="catbar__more"><button aria-expanded="false">עוד ${ui("chev")}</button>
            <div class="catbar__drop">${MORE.map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}</div></div>
        </div>
      </nav>
      <div class="search-panel" id="search-panel" hidden>
        <form class="container hd__search hd__search--panel" action="shop.html" role="search">
          <input name="q" type="search" placeholder="מה מחפשים? למשל: נרות, יום הולדת, ספל" aria-label="חיפוש באתר" autocomplete="off">
          <button aria-label="חיפוש">${ui("search")}</button>
          <div class="suggest" hidden></div>
        </form>
      </div>
    </header>
    <aside class="drawer" id="drawer" aria-label="תפריט" aria-hidden="true">
      <div class="drawer__head">${logo("logo--drawer")}
        <button class="circle drawer__close" aria-label="סגירת התפריט">${ui("close")}</button></div>
      <div class="drawer__body">
        <p class="drawer__label">קטגוריות</p>
        <a href="shop.html" class="drawer__link">${ui("grid")}<span>כל המוצרים</span>${ui("chev")}</a>
        ${CATS.map(c => `<a href="shop.html?cat=${c.id}" class="drawer__link${isCat(c.id) ? " is-active" : ""}">${ui("tag")}<span>${c.short}</span>${ui("chev")}</a>`).join("")}
        <p class="drawer__label">באתר</p>
        <a href="index.html" class="drawer__link${page === "home" ? " is-active" : ""}">${ui("home")}<span>דף הבית</span>${ui("chev")}</a>
        <a href="shop.html?fav=1" class="drawer__link">${ui("heart")}<span>המועדפים שלי</span>${ui("chev")}</a>
        ${MORE.map(([h, t, ic, on]) => `<a href="${h}" class="drawer__link${on ? " is-active" : ""}">${ui(ic)}<span>${t}</span>${ui("chev")}</a>`).join("")}
      </div>
      <div class="drawer__foot">
        <p>${ui("pin")} ${S.area} · ${S.delivery}</p>
        <div class="drawer__btns">
          <a href="${waLink()}" target="_blank" rel="noopener" class="btn btn--rose">${ui("wa")} וואטסאפ</a>
          <a href="${S.instagram}" target="_blank" rel="noopener" class="btn btn--line">${ui("ig")} אינסטגרם</a>
        </div>
      </div>
    </aside>
    <div class="scrim" aria-hidden="true"></div>`);

  document.body.insertAdjacentHTML("beforeend", `
    <footer class="ft"><div class="container">
      <div class="ft__grid">
        <div class="ft__brand">
          <a href="index.html" class="ft__logo" aria-label="${S.name} — לדף הבית"><img src="${S.logo}" alt="" width="120" height="120"></a>
          <h3>${S.name}</h3>
          <p>מזכרות, מארזים ומתנות בעיצוב אישי לכל אירוע — בצבעים שלכם, בסגנון שלכם ובתקציב שלכם. ${S.area}.</p>
          <div class="socials">
            <a href="${waLink()}" target="_blank" rel="noopener" aria-label="וואטסאפ">${ui("wa")}</a>
            <a href="${S.instagram}" target="_blank" rel="noopener" aria-label="אינסטגרם">${ui("ig")}</a>
            <a href="contact.html" aria-label="צור קשר">${ui("phone")}</a>
          </div>
        </div>
        <div><h3>קטגוריות</h3><ul>${CATS.map(c => `<li><a href="shop.html?cat=${c.id}">${c.short}</a></li>`).join("")}</ul></div>
        <div><h3>באתר</h3><ul><li><a href="shop.html">כל המוצרים</a></li>${MORE.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join("")}</ul></div>
        <div><h3>יצירת קשר</h3><ul>
          <li><a href="tel:${S.phone.replace(/-/g, "")}">טלפון: <span dir="ltr">${S.phone}</span></a></li>
          <li><a href="${waLink()}" target="_blank" rel="noopener">וואטסאפ</a></li>
          <li><a href="${S.instagram}" target="_blank" rel="noopener">אינסטגרם: ${S.instagramHandle}</a></li>
          <li>${S.area} · ${S.delivery}</li><li>${S.hours}</li></ul></div>
      </div>
      <div class="ft__bottom">
        <span>© ${new Date().getFullYear()} ${S.name}</span>
        <span><a href="terms.html#privacy">מדיניות פרטיות</a> · <a href="terms.html#terms">תנאי הזמנה</a> · <a href="terms.html#access">הצהרת נגישות</a></span>
      </div>
      <div class="credit">נבנה ועוצב ע״י <a href="https://wa.me/972556654987?text=${encodeURIComponent("היי דביר! ראיתי את האתר של MITUGIFT by Adi ואני רוצה גם אתר כזה 😊 אפשר לשמוע פרטים?")}" target="_blank" rel="noopener" aria-label="דביר דהרי – רוצים אתר כזה? שלחו הודעה בוואטסאפ">דביר דהרי</a></div>
    </div></footer>
    <a class="wa-float" href="${waLink()}" target="_blank" rel="noopener" aria-label="שליחת הודעה בוואטסאפ">${ui("wa")}</a>
    <button class="to-top" aria-label="חזרה לראש העמוד">${ui("up")}</button>
    <div class="toast" role="status" aria-live="polite"></div>`);
  updateCounts();

  /* fill <i data-ui="x"> / <i data-art="x"> / [data-wa] */
  const fill = (root = document) => {
    $$("[data-ui]", root).forEach(el => el.innerHTML = ui(el.dataset.ui));
    $$("[data-art]", root).forEach(el => el.innerHTML = art(el.dataset.art));
    $$("[data-wa]", root).forEach(el => { el.href = waLink(el.dataset.wa || ""); el.target = "_blank"; el.rel = "noopener"; });
    $$("[data-site]", root).forEach(el => { const v = S[el.dataset.site]; if (el.tagName === "A") el.href = v; else el.textContent = v; });
  };

  /* ---------- Cards ---------- */
  const card = (p, i = 0) => {
    const c = catOf(p.cat);
    const badge = p.soldOut ? `<span class="media__badge media__badge--out">אזל זמנית</span>` : p.seasonal ? `<span class="media__badge">עונתי</span>` : "";
    return `<article class="card${p.soldOut ? " is-out" : ""}" data-reveal style="--d:${(i % 4) * .05}s">
      <a href="${productUrl(p.id)}" class="card__img" aria-label="${esc(p.title)}">${media(p, { badge })}</a>
      <div class="card__body">
        <div class="card__meta"><a href="shop.html?cat=${c.id}" class="card__cat">${c.short}</a>
          <button class="fav${isFav(p.id) ? " is-on" : ""}" data-fav="${p.id}" aria-pressed="${isFav(p.id)}" aria-label="שמירת ${esc(p.title)} במועדפים">${ui("heart")}</button></div>
        <h3 class="card__title"><a href="${productUrl(p.id)}">${esc(p.title)}</a></h3>
        ${price(p)}
        <div class="card__actions">
          <button class="btn btn--dark btn--sm${inList(p.id) ? " is-added" : ""}" data-add="${p.id}">${inList(p.id) ? "בסל ✓" : "הוספה לסל"}</button>
          <a class="wa-mini" href="${askLink(p)}" target="_blank" rel="noopener" aria-label="שאלה בוואטסאפ על ${esc(p.title)}">${ui("wa")}</a>
        </div>
      </div></article>`;
  };
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-add]");
    if (b) { addToList(b.dataset.add); b.classList.add("is-added"); b.textContent = "בסל ✓"; return; }
    const f = e.target.closest("[data-fav]");
    if (f) { const on = toggleFav(f.dataset.fav); $$(`[data-fav="${f.dataset.fav}"]`).forEach(x => { x.classList.toggle("is-on", on); x.setAttribute("aria-pressed", on); }); }
  });
  const catTile = (c, active) => {
    const n = P.filter(p => p.cat === c.id).length;
    return `<a href="shop.html?cat=${c.id}" class="tile${active ? " is-active" : ""}" data-reveal>
      ${media(c)}<div class="tile__foot"><b>${c.short}</b><small>${n} מוצרים</small></div></a>`;
  };
  const rowHead = (eyebrow, title, href, label) => `<div class="row-head"><div><span class="eyebrow">${eyebrow}</span><h2 class="title">${title}</h2></div>
    ${href ? `<a href="${href}" class="pill">${label} ${ui("chev")}</a>` : ""}</div>`;

  /* ---------- Home ---------- */
  const hero = $("#hero");
  if (hero) {
    const SL = window.SLIDES;
    hero.innerHTML = `<div class="slider" aria-roledescription="מצגת">
      <div class="slides">${SL.map((s, i) => `
        <div class="slide${i ? "" : " is-on"}" role="group" aria-roledescription="שקופית" aria-label="${i + 1} מתוך ${SL.length}" ${i ? 'aria-hidden="true"' : ""}>
          ${media(s, { cls: "slide__img" })}
          <div class="slide__body">
            <span class="eyebrow eyebrow--line">${s.eyebrow}</span>
            <h2 class="slide__title">${s.title} <span>${s.accent}</span></h2>
            <p>${s.text}</p>
            <div class="slide__btns"><a href="${s.link}" class="btn btn--rose" ${i ? 'tabindex="-1"' : ""}>${s.button}</a>
              <a href="${waLink(`היי עדי! 🎁 ראיתי באתר את "${s.title}" ואשמח לפרטים`)}" target="_blank" rel="noopener" class="btn btn--ghost" ${i ? 'tabindex="-1"' : ""}>${ui("wa")} וואטסאפ</a></div>
          </div></div>`).join("")}</div>
      <div class="slider__nav">
        <div class="dots">${SL.map((_, i) => `<button class="dot${i ? "" : " is-on"}" aria-label="שקופית ${i + 1}"></button>`).join("")}</div>
      </div>
      <button class="slider__pause circle" aria-label="עצירת המצגת">${ui("pause")}</button>
    </div>`;
    let cur = 0, paused = false, timer;
    const go = (k) => {
      cur = (k + SL.length) % SL.length;
      $$(".slide", hero).forEach((s, i) => { const on = i === cur; s.classList.toggle("is-on", on); on ? s.removeAttribute("aria-hidden") : s.setAttribute("aria-hidden", "true"); $$("a", s).forEach(a => on ? a.removeAttribute("tabindex") : a.setAttribute("tabindex", "-1")); });
      $$(".dot", hero).forEach((d, i) => d.classList.toggle("is-on", i === cur));
    };
    const play = () => { clearInterval(timer); if (!paused && !document.documentElement.classList.contains("a11y-motion")) timer = setInterval(() => go(cur + 1), 6000); };
    document.addEventListener("mtg:motion", play);
    $$(".dot", hero).forEach((d, i) => d.addEventListener("click", () => { go(i); play(); }));
    const pb = $(".slider__pause", hero);
    pb.addEventListener("click", () => { paused = !paused; pb.innerHTML = ui(paused ? "play" : "pause"); pb.setAttribute("aria-label", paused ? "הפעלת המצגת" : "עצירת המצגת"); play(); });
    let sx = null;
    hero.addEventListener("touchstart", e => sx = e.touches[0].clientX, { passive: true });
    hero.addEventListener("touchend", e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) { go(cur + (dx > 0 ? 1 : -1)); play(); } sx = null; });
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) play();
  }
  if ($("#promos")) $("#promos").innerHTML = window.PROMOS.map(pr => { const p = prodOf(pr.product); if (!p) return ""; return `
    <a href="${productUrl(p.id)}" class="poster" data-reveal>
      <div class="poster__top"><img src="${S.logo}" alt="" class="poster__logo"><span class="poster__eyebrow">${pr.eyebrow}</span></div>
      <div class="poster__art${imgsOf(p).length ? " poster__art--photo" : ""}">${imgsOf(p).length ? media(p) : art(p.icon)}</div>
      <h3>${pr.title}</h3><p>${pr.sub}</p>
      ${p.price != null ? `<span class="poster__price"><small>החל מ־</small>${p.price}<small>₪</small></span>` : ""}
      <span class="poster__foot">${S.name} · ${S.area} · להזמנה בוואטסאפ</span></a>`; }).join("");
  const sp = $("#spotlight");
  if (sp) {
    const s = window.SPOTLIGHT, p = prodOf(s.product);
    sp.innerHTML = `<a href="${productUrl(p.id)}" class="spot__img" data-reveal>${media(p, { ar: "16/7" })}${p.price != null ? `<span class="spot__price">₪${p.price} <small>ליחידה</small></span>` : ""}</a>
      <div class="spot__body" data-reveal><span class="eyebrow">${s.eyebrow}</span><h2 class="title">${s.title}</h2>
        <ul class="ticks">${s.points.map(t => `<li>${t}</li>`).join("")}</ul>
        <a href="${askLink(p)}" target="_blank" rel="noopener" class="btn btn--wa">${ui("wa")} לשאול על ${p.title}</a></div>
      <div class="strip">${s.more.map(prodOf).filter(Boolean).map(x => `<a href="${productUrl(x.id)}" class="strip__item">${media(x)}<span>${esc(x.title)}</span></a>`).join("")}</div>`;
  }
  const seenF = new Set(), rank = (p) => (imgsOf(p).length ? 2 : 0) + (p.featured ? 1 : 0);
  if ($("#featured")) $("#featured").innerHTML = [...P].sort((a, b) => rank(b) - rank(a)).filter((p, _, all, k = imgsOf(p)[0]?.src) => !k || (seenF.has(k) ? false : seenF.add(k))).slice(0, 8).map(card).join("");
  if ($("#cats")) $("#cats").innerHTML = CATS.map(c => catTile(c)).join("");
  if ($("#packs")) $("#packs").innerHTML = P.filter(p => ["holidays", "teams"].includes(p.cat)).slice(0, 8).map(card).join("");
  if ($("#quotes")) $("#quotes").innerHTML = window.TESTIMONIALS.map(t => `
    <blockquote class="quote"><span class="quote__mark">”</span><p>${esc(t.text)}</p>
    <footer><span class="quote__av">${esc(t.name.trim()[0] || "")}</span><span><b>${esc(t.name)}</b><small>${esc(t.role)}</small></span><span class="quote__stars" aria-label="5 כוכבים">★★★★★</span></footer></blockquote>`).join("");
  const qs = $("#quotes");
  if (qs) {
    const n = window.TESTIMONIALS.length; let qi = 0;
    const show = (k) => { qi = (k + n) % n; qs.style.setProperty("--i", qi); $$(".qdot").forEach((d, i) => d.classList.toggle("is-on", i === qi)); };
    $("#qdots").innerHTML = window.TESTIMONIALS.map((_, i) => `<button class="qdot dot${i ? "" : " is-on"}" aria-label="המלצה ${i + 1}"></button>`).join("");
    $$(".qdot").forEach((d, i) => d.addEventListener("click", () => show(i)));
    $("#qprev")?.addEventListener("click", () => show(qi - 1)); $("#qnext")?.addEventListener("click", () => show(qi + 1));
  }

  /* event selects */
  $$("select[data-events]").forEach(s => s.insertAdjacentHTML("beforeend", window.EVENTS.map(e => `<option>${e}</option>`).join("")));

  /* ---------- Shop ---------- */
  const grid = $("#shop-grid");
  if (grid) {
    const st = { cat: params.get("cat") || "all", event: params.get("event") || "", price: "", sort: "", q: params.get("q") || "", fav: params.get("fav") === "1" };
    if (st.cat !== "all" && !catOf(st.cat)) st.cat = "all";
    if (st.event) $("#f-event").value = st.event;
    const inPrice = (p) => {
      if (!st.price) return true;
      if (st.price === "quote") return p.price == null;
      if (p.price == null) return false;
      const [a, b] = st.price.split("-").map(Number); return p.price >= a && (isNaN(b) || p.price <= b);
    };
    const norm = (s) => s.replace(/[״"׳']/g, "").toLowerCase();
    const render = () => {
      const c = catOf(st.cat);
      const name = st.fav ? "המועדפים שלי" : st.q ? `תוצאות חיפוש: ״${st.q}״` : c ? c.name : "כל המוצרים";
      $("#shop-title").textContent = name; $("#shop-tiles").hidden = $("#shop-bar").hidden = !!st.fav; $("#shop-crumb").textContent = st.fav ? "המועדפים שלי" : c ? c.short : st.q ? "חיפוש" : "כל המוצרים";
      document.title = `${name} | ${S.name}`;
      $("#shop-tiles").innerHTML = `<a href="shop.html" class="tile tile--all${st.cat === "all" && !st.fav && !st.q ? " is-active" : ""}" data-cat="all"><div class="media"><div class="media__ph">${ui("grid")}</div></div><div class="tile__foot"><b>הכל</b><small>${P.length} מוצרים</small></div></a>` +
        CATS.map(x => catTile(x, x.id === st.cat && !st.fav)).join("");
      $$("#shop-tiles .tile").forEach(t => t.classList.add("is-visible"));
      const at = $("#shop-tiles .tile.is-active"), tl = $("#shop-tiles");
      if (at && tl.scrollWidth > tl.clientWidth) tl.scrollLeft = at.offsetLeft - (tl.clientWidth - at.offsetWidth) / 2;
      const favs = FAV.get(), q = norm(st.q);
      let list = P.filter(p => (st.fav ? favs.includes(p.id) : (st.cat === "all" || p.cat === st.cat)) && (!st.event || p.events.includes(st.event)) && inPrice(p) &&
        (!q || norm(p.title + " " + p.desc + " " + p.events.join(" ") + " " + catOf(p.cat).name).includes(q)));
      if (!st.sort || st.sort === "rec") list.sort((a, b) => (imgsOf(b).length ? 1 : 0) - (imgsOf(a).length ? 1 : 0));
      if (st.sort === "low") list.sort((a, b) => (a.price ?? 1e9) - (b.price ?? 1e9));
      if (st.sort === "high") list.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
      if (st.sort === "name") list.sort((a, b) => a.title.localeCompare(b.title, "he"));
      grid.innerHTML = list.map(card).join("");
      $("#result-count").textContent = list.length ? `מציג ${list.length} מוצרים` : "";
      $("#shop-empty").innerHTML = st.fav ? `עדיין לא שמרתם מוצרים. לחצו על ♡ בכרטיס מוצר כדי לשמור אותו כאן. <a class="link" href="shop.html">לכל המוצרים</a>`
        : `לא מצאנו מוצר שמתאים. <a class="link" href="contact.html">בואו ניצור אותו יחד</a>`;
      $("#shop-empty").style.display = list.length ? "none" : "block";
      observe(grid);
      const u = new URLSearchParams(); if (st.fav) u.set("fav", "1"); else if (st.cat !== "all") u.set("cat", st.cat); if (st.event) u.set("event", st.event); if (st.q) u.set("q", st.q);
      history.replaceState(null, "", "shop.html" + (u.toString() ? "?" + u : ""));
      $$(".catbar__inner > a").forEach(a => { const h = a.getAttribute("href"); a.classList.toggle("is-active", !st.fav && !st.q && (h === "shop.html" ? st.cat === "all" : h === "shop.html?cat=" + st.cat)); });
    };
    $("#shop-tiles").addEventListener("click", e => {
      const t = e.target.closest(".tile"); if (!t) return; e.preventDefault();
      const id = t.dataset.cat || new URL(t.href).searchParams.get("cat");
      st.cat = id || "all"; st.fav = false; st.q = ""; render();
      $("#shop-bar").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    $("#f-event").addEventListener("change", e => { st.event = e.target.value; render(); });
    $("#f-price").addEventListener("change", e => { st.price = e.target.value; render(); });
    $("#f-sort").addEventListener("change", e => { st.sort = e.target.value; render(); });
    $$(".hd__search input").forEach(i => i.value = st.q);
    render();
  }

  /* ---------- Product page ---------- */
  const pdp = $("#pdp");
  if (pdp) {
    const p = prodOf(params.get("p"));
    if (!p) {
      pdp.innerHTML = `<div class="empty" style="display:block;grid-column:1/-1"><h1 class="title">המוצר לא נמצא</h1><p>ייתכן שהמוצר הוסר או שהקישור שגוי.</p><p style="margin-top:18px"><a class="btn btn--rose" href="shop.html">לכל המוצרים</a></p></div>`;
      $("#related-section").hidden = true;
    } else {
      const c = catOf(p.cat), imgs = imgsOf(p);
      const colors = p.colors || D.colors, branding = p.branding || D.branding;
      document.title = `${p.title} | ${S.name}`;
      $('meta[name="description"]').setAttribute("content", `${p.title} — ${p.desc} ${S.name}, ${S.area}.`);
      const rows = [
        ["מה כלול", (p.includes || ["המוצר בעיצוב אישי", "אריזה נקייה ומוכנה לנתינה"]).join(" · ")],
        ["כמות מינימלית", p.minQty ? `${p.minQty} יחידות` : "ללא מינימום"],
        ["זמן הכנה", p.prep || D.prep],
        ["איסוף ומשלוח", p.shipping || D.shipping],
        ["מידות", p.size || "לפי הדגם — נשמח לפרט בוואטסאפ"],
        ["אפשרויות צבע", colors.join(" · ")],
        ["אפשרויות מיתוג", branding.join(" · ")],
        ["מתאים ל", p.events.join(" · ")]
      ];
      const min = p.minQty || 1;
      let cur = Math.min(Math.max(+params.get("img") || 0, 0), Math.max(imgs.length - 1, 0));
      pdp.innerHTML = `
        <div class="pdp__gallery">
          <div class="gal">
            <span class="gal__zoom" aria-hidden="true">${ui("zoom")}</span>
            <div id="pdp-main">${media(p, { cls: "pdp__main", idx: cur, badge: p.soldOut ? `<span class="media__badge media__badge--out">אזל זמנית</span>` : "" })}</div>
            ${imgs.length > 1 ? `<div class="thumbs">${imgs.map((_, i) => `<button data-i="${i}" class="${i === cur ? "is-active" : ""}" aria-label="סגנון ${i + 1}">${media(p, { idx: i })}</button>`).join("")}</div>` : ""}
          </div>
        </div>
        <div class="pdp__info">
          <h1>${esc(p.title)}</h1>
          <div class="pdp__price">${p.price == null ? "מחיר לפי הצעה" : `<small>החל מ־</small>₪${p.price} <small>ליחידה</small>`}</div>
          <div class="buy">
            <div class="qty"><button type="button" data-step="1" aria-label="הוספת יחידה">${ui("plus")}</button>
              <input id="qty" type="number" inputmode="numeric" min="${min}" value="${min}" aria-label="כמות">
              <button type="button" data-step="-1" aria-label="הורדת יחידה">${ui("minus")}</button></div>
            <button class="btn btn--dark buy__add" id="pdp-add">${ui("bag")} הוספה לסל</button>
          </div>
          <div class="buy buy--row">
            <a class="btn btn--line" href="${askLink(p)}" target="_blank" rel="noopener">${ui("wa")} שאלו אותי בוואטסאפ</a>
            <button class="btn btn--line btn--icon fav${isFav(p.id) ? " is-on" : ""}" data-fav="${p.id}" aria-pressed="${isFav(p.id)}" aria-label="שמירה במועדפים">${ui("heart")}</button>
            <a class="btn btn--line btn--icon" href="${shareLink(`${p.title} — ${S.name}\n${location.href}`)}" target="_blank" rel="noopener" aria-label="שיתוף">${ui("share")}</a>
          </div>
          <p class="pdp__desc">${esc(p.desc)}</p>
          <p class="pdp__note">${ui("palette")} כל מוצר מותאם אישית: צבעים, שם, כיתוב וקונספט · ${p.minQty ? `מינימום ${p.minQty} יחידות` : "אפשר גם יחידה אחת"}</p>
          <dl class="pdp__meta"><div><dt>קטגוריה:</dt><dd><a href="shop.html?cat=${c.id}">${c.short}</a></dd></div><div><dt>זמן הכנה:</dt><dd>${p.prep || D.prep}</dd></div></dl>
        </div>
        <div class="pdp__tabs">
          <div class="ptabs" role="tablist">
            <button role="tab" class="is-on" aria-selected="true" data-tab="t-form">התאמה אישית והזמנה</button>
            <button role="tab" aria-selected="false" data-tab="t-info">מידע נוסף</button>
          </div>
          <div class="ptab is-on" id="t-form" role="tabpanel">
            <form id="pdp-form">
              <p class="ptab__lead">ממלאים את הפרטים — והבקשה נשלחת אליי בוואטסאפ בצורה מסודרת.</p>
              <div class="form-grid">
                <div class="field"><label for="ev">סוג האירוע</label><select id="ev" name="event" data-events><option value="">בחירה…</option></select></div>
                <div class="field"><label for="dt">תאריך האירוע</label><input id="dt" name="date" type="date"></div>
                <div class="field"><label for="nm">שם / כיתוב למיתוג</label><input id="nm" name="text" placeholder="למשל: נועה בת 5"></div>
                <div class="field"><label for="cl">צבעים מועדפים</label><input id="cl" name="colors" placeholder="למשל: ורוד עתיק וזהב"></div>
                <div class="field full"><label for="dd">הקדשה / הערות <small>(לא חובה)</small></label><textarea id="dd" name="notes" rows="2"></textarea></div>
              </div>
              ${p.personalize?.photo ? `<p class="form-note">📷 למוצר הזה אפשר לצרף תמונה — שולחים אותה בוואטסאפ מיד אחרי הבקשה.</p>` : ""}
              <button type="submit" class="btn btn--wa btn--block" style="margin-top:16px">${ui("wa")} שליחת בקשה להזמנה בוואטסאפ</button>
              <p class="form-note">הפרטים נשלחים בהודעת וואטסאפ ומשמשים רק לטיפול בהזמנה (<a class="link" href="terms.html#privacy">מדיניות פרטיות</a>).</p>
            </form>
          </div>
          <div class="ptab" id="t-info" role="tabpanel" hidden>
            <dl class="details">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
          </div>
        </div>`;
      $("#pdp-crumbs").innerHTML = `<a href="index.html">דף הבית</a>${ui("chev")}<a href="shop.html?cat=${c.id}">${c.short}</a>${ui("chev")}<span>${esc(p.title)}</span>`;
      const f = $("#pdp-form"), qty = $("#qty");
      $$("select[data-events]", f).forEach(s => s.insertAdjacentHTML("beforeend", window.EVENTS.map(e => `<option>${e}</option>`).join("")));
      $$("[data-step]", pdp).forEach(b => b.addEventListener("click", () => { qty.value = Math.max(min, (+qty.value || min) + +b.dataset.step); }));
      f.addEventListener("submit", e => {
        e.preventDefault(); const d = Object.fromEntries(new FormData(f));
        const msg = `היי עדי! 🎁 אשמח להזמין / לקבל הצעת מחיר:\n• מוצר: ${p.title}\n• כמות: ${qty.value}\n• אירוע: ${d.event || "-"}\n• תאריך: ${d.date || "-"}\n• כיתוב: ${d.text || "-"}\n• צבעים: ${d.colors || "-"}\n• הערות: ${d.notes || "-"}\n${location.href}`;
        window.open(waLink(msg), "_blank", "noopener");
      });
      $("#pdp-add").addEventListener("click", () => addToList(p.id, qty.value, cur));
      $$(".ptabs button").forEach(b => b.addEventListener("click", () => {
        $$(".ptabs button").forEach(x => { const on = x === b; x.classList.toggle("is-on", on); x.setAttribute("aria-selected", on); });
        $$(".ptab").forEach(t => { const on = t.id === b.dataset.tab; t.classList.toggle("is-on", on); t.hidden = !on; });
      }));
      $$(".thumbs button").forEach(b => b.addEventListener("click", () => {
        $$(".thumbs button").forEach(x => x.classList.toggle("is-active", x === b));
        cur = +b.dataset.i;
        $("#pdp-main").innerHTML = media(p, { cls: "pdp__main", idx: cur });
      }));
      const rel = P.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 8);
      $("#related").innerHTML = rel.map(card).join("");
      $("#related-section").hidden = !rel.length;
    }
  }

  /* ---------- Contact: request list + order form ---------- */
  const listEl = $("#request-list");
  const styleOf = (x) => imgsOf(prodOf(x.id)).length > 1 ? `סגנון ${(x.img || 0) + 1}` : "";
  const itemUrl = (x) => productUrl(x.id) + (x.img ? `&img=${x.img}` : "");
  const renderList = () => {
    if (!listEl) return;
    const all = getList(), l = all.map((x, k) => ({ x, k })).filter(({ x }) => prodOf(x.id));
    listEl.innerHTML = l.length ? l.map(({ x, k }) => { const p = prodOf(x.id), st = styleOf(x); return `
      <div class="list__item"><a href="${itemUrl(x)}" class="list__img" aria-label="${esc(p.title)}">${media(p, { idx: x.img || 0 })}</a>
        <div><a href="${itemUrl(x)}" class="list__name"><b>${esc(p.title)}</b></a><small>${st ? st + " · " : ""}${p.price == null ? "מחיר לפי הצעה" : `החל מ־₪${p.price} ליחידה`}</small></div>
        <input id="q-${k}" type="number" min="1" value="${x.qty}" data-qty="${k}" aria-label="כמות עבור ${esc(p.title)}">
        <button type="button" class="list__remove" data-remove="${k}" aria-label="הסרת ${esc(p.title)}">${ui("close")}</button></div>`; }).join("")
      : `<div class="list-empty">הסל עדיין ריק. אפשר להוסיף מוצרים מ<a class="link" href="shop.html">הקטלוג</a> בלחיצה על "הוספה לסל", או פשוט לכתוב למטה מה מחפשים.</div>`;
  };
  if (listEl) {
    renderList();
    listEl.addEventListener("change", e => { const i = e.target.closest("[data-qty]"); if (!i) return; const l = getList(); const it = l[+i.dataset.qty]; if (it) it.qty = Math.max(1, +i.value || 1); setList(l); });
    listEl.addEventListener("click", e => { const b = e.target.closest("[data-remove]"); if (!b) return; setList(getList().filter((_, k) => k !== +b.dataset.remove)); renderList(); });
    const of = $("#order-form");
    of.addEventListener("submit", e => {
      e.preventDefault(); const d = Object.fromEntries(new FormData(of));
      const items = getList().filter(x => prodOf(x.id)).map(x => `  – ${prodOf(x.id).title}${styleOf(x) ? ` (${styleOf(x)})` : ""} × ${x.qty}`).join("\n");
      const msg = `היי עדי! 🎁 בקשת הזמנה מהאתר:\n• שם: ${d.name}\n• טלפון: ${d.phone}\n• סוג האירוע: ${d.event || "-"}\n• תאריך האירוע: ${d.date || "-"}\n• מוצרים:\n${items || "  –"}${d.products ? "\n  " + d.products : ""}\n• כמות יחידות: ${d.units || "-"}\n• תקציב ליחידה: ${d.budget ? "₪" + d.budget : "-"}\n• צבעים מועדפים: ${d.colors || "-"}\n• שם / כיתוב למיתוג: ${d.text || "-"}\n• הערות: ${d.notes || "-"}`;
      window.open(waLink(msg), "_blank", "noopener");
      toast("פותחים את וואטסאפ עם הבקשה ✓");
    });
    $("#clear-list")?.addEventListener("click", () => { setList([]); renderList(); });
  }

  /* ---------- Gallery ---------- */
  const gal = $("#gallery-grid");
  if (gal) {
    const seen = new Set(); const works = P.filter(p => imgsOf(p).length).flatMap(p => imgsOf(p).map((im, i) => ({ p, i, src: im.src }))).filter(w => !seen.has(w.src) && seen.add(w.src));
    const items = works.length ? works : P.filter(p => p.featured).map(p => ({ p, i: 0 }));
    $("#gallery-tabs").innerHTML = `<button class="tab is-active" data-cat="all">הכל</button>` + CATS.map(c => `<button class="tab" data-cat="${c.id}">${c.short}</button>`).join("");
    gal.innerHTML = items.map(({ p, i }, k) => `<figure class="work" data-cat="${p.cat}" data-k="${k}" data-reveal>
      ${media(p, { idx: i, ar: ["1", "4/5", "5/4"][k % 3] })}
      <figcaption>${esc(p.title)}<small>${catOf(p.cat).short}</small></figcaption></figure>`).join("");
    $("#gallery-tabs").addEventListener("click", e => {
      const t = e.target.closest(".tab"); if (!t) return;
      $$("#gallery-tabs .tab").forEach(x => x.classList.toggle("is-active", x === t));
      $$(".work", gal).forEach(w => w.classList.toggle("is-hidden", !(t.dataset.cat === "all" || w.dataset.cat === t.dataset.cat)));
    });
    document.body.insertAdjacentHTML("beforeend", `<div class="lightbox" role="dialog" aria-modal="true" aria-label="תצוגה מוגדלת">
      <button class="lb-btn lb-close" aria-label="סגירה">${ui("close")}</button>
      <button class="lb-btn lb-prev" aria-label="הקודם">${ui("arrowR")}</button><button class="lb-btn lb-next" aria-label="הבא">${ui("arrow")}</button>
      <div class="lightbox__inner"><div class="lb-media"></div><div class="lightbox__caption"></div></div></div>`);
    const lb = $(".lightbox"); let cur = 0;
    const vis = () => $$(".work:not(.is-hidden)", gal).map(w => +w.dataset.k);
    const show = (k) => { cur = k; const { p, i } = items[k]; $(".lb-media", lb).innerHTML = media(p, { idx: i }); $(".lightbox__caption", lb).innerHTML = `<a href="${productUrl(p.id)}" style="text-decoration:underline">${esc(p.title)}</a>`; lb.classList.add("is-open"); };
    const step = (d) => { const v = vis(); show(v[(v.indexOf(cur) + d + v.length) % v.length]); };
    const close = () => lb.classList.remove("is-open");
    gal.addEventListener("click", e => { const w = e.target.closest(".work"); if (w) show(+w.dataset.k); });
    $(".lb-close", lb).onclick = close; $(".lb-next", lb).onclick = () => step(1); $(".lb-prev", lb).onclick = () => step(-1);
    lb.addEventListener("click", e => { if (e.target === lb) close(); });
    document.addEventListener("keydown", e => { if (!lb.classList.contains("is-open")) return; if (e.key === "Escape") close(); if (e.key === "ArrowLeft") step(1); if (e.key === "ArrowRight") step(-1); });
  }

  fill();

  /* ---------- UI behaviour ---------- */
  function toast(t) { const el = $(".toast"); el.textContent = t; el.classList.add("is-shown"); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("is-shown"), 2200); }

  /* side menu (drawer) */
  const drawer = $("#drawer"), burger = $(".burger");
  const setMenu = (open) => {
    document.body.classList.toggle("drawer-open", open);
    drawer.setAttribute("aria-hidden", !open); burger.setAttribute("aria-expanded", open);
    if (open) setTimeout(() => $(".drawer__close").focus(), 50);
  };
  burger.addEventListener("click", () => setMenu(true));
  $(".drawer__close").addEventListener("click", () => { setMenu(false); burger.focus(); });
  $(".scrim").addEventListener("click", () => { setMenu(false); setSearch(false); });

  /* search panel (mobile) + live suggestions */
  const sBtn = $(".search-btn"), sPanel = $("#search-panel");
  function setSearch(open) {
    sPanel.hidden = !open; sBtn.setAttribute("aria-expanded", open);
    document.body.classList.toggle("search-open", open);
    if (open) $("input", sPanel).focus();
  }
  sBtn.addEventListener("click", () => setSearch(sPanel.hidden));
  $$(".hd__search").forEach(form => {
    const inp = $("input", form), box = $(".suggest", form);
    inp.addEventListener("input", () => {
      const q = inp.value.trim().replace(/[״"׳']/g, "");
      if (q.length < 2) { box.hidden = true; return; }
      const res = P.filter(p => (p.title + " " + p.desc + " " + p.events.join(" ")).replace(/[״"׳']/g, "").includes(q)).slice(0, 6);
      box.innerHTML = res.length ? res.map(p => `<a href="${productUrl(p.id)}">${media(p)}<span><b>${esc(p.title)}</b><small>${catOf(p.cat).short}</small></span></a>`).join("") + `<a class="suggest__all" href="shop.html?q=${encodeURIComponent(inp.value.trim())}">לכל התוצאות ${ui("chev")}</a>`
        : `<p class="suggest__none">לא נמצאו מוצרים — <a class="link" href="contact.html">כתבו לי מה מחפשים</a></p>`;
      box.hidden = false;
    });
    document.addEventListener("click", e => { if (!form.contains(e.target)) box.hidden = true; });
  });

  /* "עוד" dropdown in category bar */
  const more = $(".catbar__more button");
  more.addEventListener("click", () => { const o = more.getAttribute("aria-expanded") !== "true"; more.setAttribute("aria-expanded", o); });
  document.addEventListener("click", e => { if (!e.target.closest(".catbar__more")) more.setAttribute("aria-expanded", "false"); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { setMenu(false); setSearch(false); more.setAttribute("aria-expanded", "false"); } });

  const header = $(".hd"), top = $(".to-top");
  const onScroll = () => {
    const y = scrollY;
    header.classList.toggle("is-scrolled", y > 10);
    top.classList.toggle("is-shown", y > 700);
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  top.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

  /* ---------- Accessibility menu (תפריט נגישות) ---------- */
  const A11Y_KEY = "mtg-a11y", root = document.documentElement;
  const A_OPTS = [
    ["contrast", "ניגודיות גבוהה", "◐"],
    ["gray", "גווני אפור", "◑"],
    ["links", "הדגשת קישורים", "🔗"],
    ["font", "גופן קריא", "Aa"],
    ["motion", "עצירת אנימציות", "⏸"],
    ["focus", "הדגשת מיקוד מקלדת", "⌨"],
    ["spacing", "ריווח שורות", "↕"],
    ["cursor", "סמן עכבר גדול", "➚"]
  ];
  const aGet = () => { try { return JSON.parse(localStorage.getItem(A11Y_KEY)) || { fs: 0, on: [] }; } catch (e) { return { fs: 0, on: [] }; } };
  const aApply = (st) => {
    ["fs-1", "fs-2", "fs-3"].forEach(c => root.classList.toggle(c, st.fs === +c.slice(3)));
    A_OPTS.forEach(([k]) => root.classList.toggle("a11y-" + k, st.on.includes(k)));
    $$(".a11y [data-opt]").forEach(b => b.setAttribute("aria-pressed", st.on.includes(b.dataset.opt)));
    const lv = $(".a11y__level"); if (lv) lv.textContent = ["רגיל", "גדול", "גדול מאוד", "ענק"][st.fs];
    $(".a11y-btn")?.classList.toggle("is-on", !!st.fs || st.on.length > 0);
    document.dispatchEvent(new Event("mtg:motion"));
  };
  const aSet = (st) => { try { localStorage.setItem(A11Y_KEY, JSON.stringify(st)); } catch (e) {} aApply(st); };
  const A_ICON = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="4.2" r="2.2"/><path d="M20.5 7.6c-2.6.7-5.6 1.1-8.5 1.1s-5.9-.4-8.5-1.1l-.5 1.9c2 .6 4.3 1 6.5 1.2V14l-2 7.4 1.9.6L11.3 15h1.4l1.9 7 1.9-.6-2-7.4v-3.3c2.2-.2 4.5-.6 6.5-1.2z"/></svg>`;
  document.body.insertAdjacentHTML("beforeend", `
    <button class="a11y-btn" aria-label="תפריט נגישות" aria-expanded="false" aria-controls="a11y">${A_ICON}</button>
    <div class="a11y" id="a11y" role="dialog" aria-label="תפריט נגישות" hidden>
      <div class="a11y__head"><b>${A_ICON} נגישות</b><button class="a11y__close" aria-label="סגירת תפריט הנגישות">${ui("close")}</button></div>
      <div class="a11y__size"><span>גודל טקסט: <b class="a11y__level">רגיל</b></span>
        <div><button data-fs="-1" dir="ltr" aria-label="הקטנת טקסט">A-</button><button data-fs="1" dir="ltr" aria-label="הגדלת טקסט">A+</button></div></div>
      <div class="a11y__grid">${A_OPTS.map(([k, t, ic]) => `<button data-opt="${k}" aria-pressed="false"><span aria-hidden="true">${ic}</span>${t}</button>`).join("")}</div>
      <button class="a11y__reset">איפוס הגדרות הנגישות</button>
      <a class="a11y__link" href="terms.html#access">להצהרת הנגישות</a>
    </div>`);
  const aBtn = $(".a11y-btn"), aPanel = $("#a11y");
  const aOpen = (o) => { aPanel.hidden = !o; aBtn.setAttribute("aria-expanded", o); if (o) $(".a11y__close").focus(); };
  aBtn.addEventListener("click", () => aOpen(aPanel.hidden));
  $(".a11y__close").addEventListener("click", () => { aOpen(false); aBtn.focus(); });
  aPanel.addEventListener("click", e => {
    const st = aGet(), f = e.target.closest("[data-fs]"), o = e.target.closest("[data-opt]");
    if (f) { st.fs = Math.min(3, Math.max(0, st.fs + +f.dataset.fs)); aSet(st); }
    if (o) { const k = o.dataset.opt; st.on = st.on.includes(k) ? st.on.filter(x => x !== k) : [...st.on, k]; aSet(st); }
    if (e.target.closest(".a11y__reset")) aSet({ fs: 0, on: [] });
  });
  document.addEventListener("click", e => { if (!aPanel.hidden && !e.target.closest(".a11y, .a11y-btn")) aOpen(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !aPanel.hidden) { aOpen(false); aBtn.focus(); } });
  aApply(aGet());

  observe();
})();
