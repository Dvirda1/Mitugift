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

  /* ---------- WhatsApp ---------- */
  const waLink = (msg) => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(msg || "היי עדי! הגעתי מהאתר ואשמח לשמוע פרטים 🎁")}`;
  const shareLink = (text) => `https://wa.me/?text=${encodeURIComponent(text)}`;
  const priceText = (p, short) => p.price == null ? "מחיר לפי הצעה" : `${short ? "" : "החל מ־"}<b>₪${p.price}</b> ליחידה`;

  /* ---------- Request list (saved in this browser only) ---------- */
  const KEY = "mtg-list";
  const getList = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
  const setList = (l) => { try { localStorage.setItem(KEY, JSON.stringify(l)); } catch (e) {} updateCount(); };
  const inList = (id) => getList().some(x => x.id === id);
  const addToList = (id, qty) => {
    const l = getList(); const p = prodOf(id); const q = Math.max(+qty || p?.minQty || 1, 1);
    const it = l.find(x => x.id === id); if (it) it.qty = q; else l.push({ id, qty: q });
    setList(l); toast("נוסף לרשימת הבקשה ✓");
    const c = $(".count"); c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump");
  };
  function updateCount() {
    const n = getList().length, c = $(".count"); if (!c) return;
    c.textContent = n; c.classList.toggle("is-on", n > 0);
  }

  /* ---------- Layout: header + footer ---------- */
  const NAV = [
    ["index.html", "דף הבית", page === "home"],
    ["shop.html", "כל המוצרים", page === "shop" && !params.get("cat")],
    ["shop.html?cat=events", "מיתוג לאירועים", page === "shop" && params.get("cat") === "events"],
    ["shop.html?cat=holidays", "מארזים לחגים", page === "shop" && params.get("cat") === "holidays"],
    ["shop.html?cat=personal", "מתנות אישיות", page === "shop" && params.get("cat") === "personal"],
    ["about.html", "אודות", page === "about"],
    ["contact.html", "צור קשר", page === "contact"]
  ];
  const logo = (withImg = true) => `<a href="index.html" class="logo" aria-label="${S.name} — לדף הבית">
      ${withImg && S.logo ? `<img src="${S.logo}" alt="">` : ""}
      <span class="logo__words"><span class="logo__name">MITUGIFT</span><span class="logo__by">by Adi</span></span></a>`;

  document.body.insertAdjacentHTML("afterbegin", `
    <a class="skip" href="#main">דילוג לתוכן</a>
    <div class="scroll-progress" aria-hidden="true"></div>
    <header class="header"><div class="container header__inner">
      ${logo()}
      <nav class="nav" id="nav" aria-label="ניווט ראשי">
        ${NAV.map(([h, t, on]) => `<a href="${h}" class="nav__link${on ? " is-active" : ""}"${on ? ' aria-current="page"' : ""}>${t}</a>`).join("")}
      </nav>
      <div class="header__actions">
        <a href="contact.html#request" class="icon-btn header__bag" aria-label="רשימת הבקשה שלי">${ui("bag")}<span class="count" aria-hidden="true">0</span></a>
        <a href="${waLink()}" target="_blank" rel="noopener" class="btn btn--sm header__cta">${ui("wa")} בואו נדבר</a>
        <button class="icon-btn burger" aria-label="תפריט" aria-expanded="false" aria-controls="nav"><span class="bars"><span></span><span></span><span></span></span></button>
      </div>
    </div></header>`);

  document.body.insertAdjacentHTML("beforeend", `
    <footer class="footer"><div class="container">
      <div class="footer__grid">
        <div>${logo()}
          <p>${S.slogan}. מיתוג אישי, מזכרות ומתנות בהתאמה אישית — בצבעים שלכם, בסגנון שלכם ובתקציב שלכם.</p>
          <div class="socials">
            <a href="${S.instagram}" target="_blank" rel="noopener" aria-label="אינסטגרם">${ui("ig")}</a>
            <a href="${waLink()}" target="_blank" rel="noopener" aria-label="וואטסאפ">${ui("wa")}</a>
          </div></div>
        <div><h3>קטגוריות</h3><ul>${CATS.map(c => `<li><a href="shop.html?cat=${c.id}">${c.short}</a></li>`).join("")}</ul></div>
        <div><h3>האתר</h3><ul>
          <li><a href="shop.html">כל המוצרים</a></li><li><a href="gallery.html">עבודות</a></li>
          <li><a href="about.html">אודות</a></li><li><a href="contact.html">צור קשר והזמנות</a></li>
          <li><a href="terms.html">תנאי הזמנה ומשלוחים</a></li></ul></div>
        <div><h3>יצירת קשר</h3><ul>
          <li><a href="${waLink()}" target="_blank" rel="noopener">וואטסאפ: ${S.phone}</a></li>
          <li><a href="${S.instagram}" target="_blank" rel="noopener">אינסטגרם: ${S.instagramHandle}</a></li>
          <li>${S.area}</li><li>${S.hours}</li></ul></div>
      </div>
      <div class="footer__bottom">
        <span>© ${new Date().getFullYear()} ${S.name} · ${S.nameHe}</span>
        <span><a href="terms.html#privacy">מדיניות פרטיות</a> · <a href="terms.html#terms">תנאי הזמנה</a> · <a href="terms.html#access">הצהרת נגישות</a></span>
      </div>
      <div class="credit">נבנה ועוצב ע״י <a href="https://wa.me/972556654987?text=${encodeURIComponent("היי דביר! ראיתי את האתר של MITUGIFT by Adi ואני רוצה גם אתר כזה 😊 אפשר לשמוע פרטים?")}" target="_blank" rel="noopener" aria-label="דביר דהרי – רוצים אתר כזה? שלחו הודעה בוואטסאפ">דביר דהרי</a></div>
    </div></footer>
    <a class="wa-float" href="${waLink()}" target="_blank" rel="noopener" aria-label="שליחת הודעה בוואטסאפ">${ui("wa")}</a>
    <button class="to-top" aria-label="חזרה לראש העמוד">${ui("up")}</button>
    <div class="toast" role="status" aria-live="polite"></div>`);
  updateCount();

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
    return `<article class="card${p.soldOut ? " is-out" : ""}" data-reveal style="--d:${(i % 4) * .06}s">
      <a href="${productUrl(p.id)}" aria-label="${esc(p.title)}">${media(p, { badge })}</a>
      <div class="card__body">
        <span class="card__cat">${c.short}</span>
        <h3 class="card__title"><a href="${productUrl(p.id)}">${esc(p.title)}</a></h3>
        <div class="card__price">${priceText(p)}</div>
        <div class="card__actions">
          <a href="${productUrl(p.id)}" class="btn">לפרטים</a>
          <button class="add-btn${inList(p.id) ? " is-added" : ""}" data-add="${p.id}" aria-label="הוספת ${esc(p.title)} לרשימת הבקשה">${ui(inList(p.id) ? "check" : "plus")}</button>
        </div>
      </div></article>`;
  };
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-add]"); if (!b) return;
    addToList(b.dataset.add); b.classList.add("is-added"); b.innerHTML = ui("check");
  });

  /* ---------- Home ---------- */
  if ($("#cats")) $("#cats").innerHTML = CATS.map((c, i) => `
    <a href="shop.html?cat=${c.id}" class="cat" data-reveal style="--d:${(i % 3) * .08}s">
      ${media(c)}<h3>${c.name}</h3><p>${c.desc}</p></a>`).join("");
  if ($("#featured")) $("#featured").innerHTML = P.filter(p => p.featured).slice(0, 8).map(card).join("");
  if ($("#season")) {
    const s = window.SEASON;
    $("#season").innerHTML = `${media({ icon: s.icon, images: s.images })}
      <div class="season__body"><span class="eyebrow">${s.eyebrow}</span><h2 class="title">${s.title}</h2><p>${s.text}</p>
      <a href="${s.link}" class="btn">${s.button} ${ui("arrow")}</a></div>`;
  }
  if ($("#quotes")) $("#quotes").innerHTML = window.TESTIMONIALS.map(t => `
    <blockquote class="quote" data-reveal><div class="quote__stars" aria-hidden="true">★★★★★</div><p>${esc(t.text)}</p>
    <footer><b>${esc(t.name)}</b>${esc(t.role)}</footer></blockquote>`).join("");
  if ($("#insta")) $("#insta").innerHTML = ["candle", "snack", "mug", "box", "perfume", "bow"].map(ic =>
    `<a href="${S.instagram}" target="_blank" rel="noopener" aria-label="לאינסטגרם">${media({ icon: ic })}</a>`).join("");

  /* event selects */
  $$("select[data-events]").forEach(s => s.insertAdjacentHTML("beforeend", window.EVENTS.map(e => `<option>${e}</option>`).join("")));

  /* budget form (home) */
  const bf = $("#budget-form");
  if (bf) bf.addEventListener("submit", e => {
    e.preventDefault(); const d = Object.fromEntries(new FormData(bf));
    const msg = `היי עדי! 🎁 יש לי תקציב ואשמח לרעיונות:\n• אירוע: ${d.event || "-"}\n• כמות יחידות: ${d.units || "-"}\n• תקציב ליחידה: ${d.budget ? "₪" + d.budget : "-"}\n• תאריך: ${d.date || "-"}\n• הערות: ${d.notes || "-"}`;
    window.open(waLink(msg), "_blank", "noopener");
  });

  /* ---------- Shop ---------- */
  const grid = $("#shop-grid");
  if (grid) {
    const st = { cat: params.get("cat") || "all", event: params.get("event") || "", price: "", sort: "", q: "" };
    $("#tabs").innerHTML = `<button class="tab" data-cat="all">הכל</button>` + CATS.map(c => `<button class="tab" data-cat="${c.id}">${c.short}</button>`).join("");
    if (st.event) $("#f-event").value = st.event;
    const inPrice = (p) => {
      if (!st.price) return true;
      if (st.price === "quote") return p.price == null;
      if (p.price == null) return false;
      const [a, b] = st.price.split("-").map(Number); return p.price >= a && (isNaN(b) || p.price <= b);
    };
    const render = () => {
      const c = catOf(st.cat);
      $$(".tab").forEach(t => { const on = t.dataset.cat === st.cat; t.classList.toggle("is-active", on); t.setAttribute("aria-pressed", on); });
      $("#shop-title").textContent = c ? c.name : "כל המוצרים";
      $("#shop-crumb").textContent = c ? c.name : "כל המוצרים";
      $("#cat-intro").innerHTML = c ? `<b>${c.name}</b> — ${c.desc} כל מוצר מותאם אישית: צבעים, שם, כיתוב וקונספט.` : "";
      $("#cat-intro").style.display = c ? "" : "none";
      document.title = `${c ? c.name : "כל המוצרים"} | ${S.name}`;
      let list = P.filter(p => (st.cat === "all" || p.cat === st.cat) && (!st.event || p.events.includes(st.event)) && inPrice(p) &&
        (!st.q || (p.title + " " + p.desc).includes(st.q)));
      if (st.sort === "low") list.sort((a, b) => (a.price ?? 1e9) - (b.price ?? 1e9));
      if (st.sort === "high") list.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
      if (st.sort === "name") list.sort((a, b) => a.title.localeCompare(b.title, "he"));
      grid.innerHTML = list.map(card).join("");
      $("#result-count").textContent = `${list.length} מוצרים`;
      $("#shop-empty").style.display = list.length ? "none" : "block";
      observe(grid);
      const u = new URLSearchParams(); if (st.cat !== "all") u.set("cat", st.cat); if (st.event) u.set("event", st.event);
      history.replaceState(null, "", "shop.html" + (u.toString() ? "?" + u : ""));
      $$(".nav__link").forEach(a => { const h = a.getAttribute("href"); const on = h === "shop.html" ? st.cat === "all" : h === "shop.html?cat=" + st.cat; a.classList.toggle("is-active", on); });
    };
    $("#tabs").addEventListener("click", e => { const t = e.target.closest(".tab"); if (t) { st.cat = t.dataset.cat; render(); } });
    $("#f-event").addEventListener("change", e => { st.event = e.target.value; render(); });
    $("#f-price").addEventListener("change", e => { st.price = e.target.value; render(); });
    $("#f-sort").addEventListener("change", e => { st.sort = e.target.value; render(); });
    $("#f-search").addEventListener("input", e => { st.q = e.target.value.trim(); render(); });
    if (st.cat !== "all" && !catOf(st.cat)) st.cat = "all";
    render();
  }

  /* ---------- Product page ---------- */
  const pdp = $("#pdp");
  if (pdp) {
    const p = prodOf(params.get("p"));
    if (!p) {
      pdp.innerHTML = `<div class="empty" style="display:block"><h1 class="title">המוצר לא נמצא</h1><p>ייתכן שהמוצר הוסר או שהקישור שגוי.</p><p style="margin-top:18px"><a class="btn" href="shop.html">לכל המוצרים</a></p></div>`;
    } else {
      const c = catOf(p.cat), imgs = imgsOf(p);
      const colors = p.colors || D.colors, branding = p.branding || D.branding;
      document.title = `${p.title} | ${S.name}`;
      $('meta[name="description"]').setAttribute("content", `${p.title} — ${p.desc} ${S.name}, ${S.area}.`);
      const facts = [
        ["wallet", "מחיר", p.price == null ? "לפי הצעה" : `החל מ־₪${p.price} ליחידה`],
        ["users", "כמות מינימלית", p.minQty ? `${p.minQty} יחידות` : "ללא מינימום"],
        ["clock", "זמן הכנה", p.prep || D.prep],
        ["truck", "איסוף ומשלוח", p.shipping || D.shipping]
      ];
      const rows = [
        ["מה כלול", (p.includes || ["המוצר בעיצוב אישי", "אריזה נקייה ומוכנה לנתינה"]).join(" · ")],
        ["מידות", p.size || "לפי הדגם — נשמח לפרט בוואטסאפ"],
        ["אפשרויות צבע", colors.join(" · ")],
        ["אפשרויות מיתוג", branding.join(" · ")],
        ["מתאים ל", p.events.join(" · ")]
      ];
      pdp.innerHTML = `
        <nav class="crumbs" aria-label="פירורי לחם" style="justify-content:flex-start;grid-column:1/-1"><a href="index.html">דף הבית</a><span>/</span><a href="shop.html?cat=${c.id}">${c.name}</a><span>/</span><span>${esc(p.title)}</span></nav>
        <div class="pdp__gallery">
          <div id="pdp-main">${media(p, { cls: "pdp__main", badge: p.soldOut ? `<span class="media__badge media__badge--out">אזל זמנית</span>` : "" })}</div>
          ${imgs.length > 1 ? `<div class="thumbs">${imgs.map((_, i) => `<button data-i="${i}" class="${i ? "" : "is-active"}" aria-label="תמונה ${i + 1}">${media(p, { idx: i })}</button>`).join("")}</div>` : ""}
        </div>
        <div>
          <span class="eyebrow">${c.name}</span>
          <h1>${esc(p.title)}</h1>
          <div class="pdp__price">${priceText(p)}</div>
          <p class="pdp__desc">${esc(p.desc)}</p>
          <div class="pdp__facts">${facts.map(([ic, k, v]) => `<div class="fact">${ui(ic)}<div><small>${k}</small>${v}</div></div>`).join("")}</div>
          <form class="pdp__box" id="pdp-form">
            <h2>ההתאמה האישית שלכם</h2>
            <div class="form-grid">
              <div class="field"><label for="q">כמות יחידות</label><input id="q" name="qty" type="number" inputmode="numeric" min="${p.minQty || 1}" value="${p.minQty || 1}"></div>
              <div class="field"><label for="ev">סוג האירוע</label><select id="ev" name="event" data-events><option value="">בחירה…</option></select></div>
              <div class="field"><label for="nm">שם / כיתוב למיתוג</label><input id="nm" name="text" placeholder="למשל: נועה בת 5"></div>
              <div class="field"><label for="cl">צבעים מועדפים</label><input id="cl" name="colors" placeholder="למשל: ורוד עתיק וזהב"></div>
              <div class="field full"><label for="dd">הקדשה / הערות <small>(לא חובה)</small></label><textarea id="dd" name="notes" rows="2"></textarea></div>
            </div>
            ${p.personalize?.photo ? `<p class="form-note">📷 למוצר הזה אפשר לצרף תמונה — את התמונה שולחים בוואטסאפ מיד אחרי שליחת הבקשה.</p>` : ""}
            <div class="pdp__buttons">
              <button type="submit" class="btn btn--wa btn--block">${ui("wa")} להזמנה או הצעת מחיר בוואטסאפ</button>
              <div class="pdp__row">
                <button type="button" class="btn btn--outline" id="pdp-add">${ui("plus")} הוספה לרשימה</button>
                <a class="btn btn--outline" href="${shareLink(`${p.title} — ${S.name}\n${location.href}`)}" target="_blank" rel="noopener">${ui("share")} שיתוף</a>
              </div>
            </div>
          </form>
          <dl class="details">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
        </div>`;
      const f = $("#pdp-form");
      $$("select[data-events]", f).forEach(s => s.insertAdjacentHTML("beforeend", window.EVENTS.map(e => `<option>${e}</option>`).join("")));
      f.addEventListener("submit", e => {
        e.preventDefault(); const d = Object.fromEntries(new FormData(f));
        const msg = `היי עדי! 🎁 אשמח להזמין / לקבל הצעת מחיר:\n• מוצר: ${p.title}\n• כמות: ${d.qty}\n• אירוע: ${d.event || "-"}\n• כיתוב: ${d.text || "-"}\n• צבעים: ${d.colors || "-"}\n• הערות: ${d.notes || "-"}\n${location.href}`;
        window.open(waLink(msg), "_blank", "noopener");
      });
      $("#pdp-add").addEventListener("click", () => addToList(p.id, f.qty.value));
      $$(".thumbs button").forEach(b => b.addEventListener("click", () => {
        $$(".thumbs button").forEach(x => x.classList.toggle("is-active", x === b));
        $("#pdp-main").innerHTML = media(p, { cls: "pdp__main", idx: +b.dataset.i });
      }));
      const rel = P.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 4);
      $("#related").innerHTML = rel.map(card).join("");
      $("#related-section").hidden = !rel.length;
    }
  }

  /* ---------- Contact: request list + order form ---------- */
  const listEl = $("#request-list");
  const renderList = () => {
    if (!listEl) return;
    const l = getList().filter(x => prodOf(x.id));
    listEl.innerHTML = l.length ? l.map(x => { const p = prodOf(x.id); return `
      <div class="list__item">${media(p)}<div><b>${esc(p.title)}</b><small>${p.price == null ? "מחיר לפי הצעה" : `החל מ־₪${p.price} ליחידה`}</small></div>
        <input id="q-${p.id}" type="number" min="1" value="${x.qty}" data-qty="${p.id}" aria-label="כמות עבור ${esc(p.title)}">
        <button type="button" class="list__remove" data-remove="${p.id}" aria-label="הסרת ${esc(p.title)}">${ui("close")}</button></div>`; }).join("")
      : `<div class="list-empty">הרשימה עדיין ריקה. אפשר להוסיף מוצרים מ<a class="link" href="shop.html">הקטלוג</a> בלחיצה על ＋, או פשוט לכתוב למטה מה מחפשים.</div>`;
  };
  if (listEl) {
    renderList();
    listEl.addEventListener("change", e => { const i = e.target.closest("[data-qty]"); if (!i) return; const l = getList(); const it = l.find(x => x.id === i.dataset.qty); if (it) it.qty = Math.max(1, +i.value || 1); setList(l); });
    listEl.addEventListener("click", e => { const b = e.target.closest("[data-remove]"); if (!b) return; setList(getList().filter(x => x.id !== b.dataset.remove)); renderList(); });
    const of = $("#order-form");
    of.addEventListener("submit", e => {
      e.preventDefault(); const d = Object.fromEntries(new FormData(of));
      const items = getList().filter(x => prodOf(x.id)).map(x => `  – ${prodOf(x.id).title} × ${x.qty}`).join("\n");
      const msg = `היי עדי! 🎁 בקשת הזמנה מהאתר:\n• שם: ${d.name}\n• טלפון: ${d.phone}\n• סוג האירוע: ${d.event || "-"}\n• תאריך האירוע: ${d.date || "-"}\n• מוצרים:\n${items || "  –"}${d.products ? "\n  " + d.products : ""}\n• כמות יחידות: ${d.units || "-"}\n• תקציב ליחידה: ${d.budget ? "₪" + d.budget : "-"}\n• צבעים מועדפים: ${d.colors || "-"}\n• שם / כיתוב למיתוג: ${d.text || "-"}\n• הערות: ${d.notes || "-"}`;
      window.open(waLink(msg), "_blank", "noopener");
      toast("פותחים את וואטסאפ עם הבקשה ✓");
    });
    $("#clear-list")?.addEventListener("click", () => { setList([]); renderList(); });
  }

  /* ---------- Gallery ---------- */
  const gal = $("#gallery-grid");
  if (gal) {
    const works = P.filter(p => imgsOf(p).length).flatMap(p => imgsOf(p).map((_, i) => ({ p, i })));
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

  /* mobile menu: half-screen card, closes on scroll / outside click */
  let menuY = 0;
  const burger = $(".burger");
  const setMenu = (open) => { document.body.classList.toggle("menu-open", open); burger.setAttribute("aria-expanded", open); };
  burger.addEventListener("click", () => { menuY = scrollY; setMenu(!document.body.classList.contains("menu-open")); });
  $$(".nav__link").forEach(l => l.addEventListener("click", () => setMenu(false)));
  document.addEventListener("click", e => { if (!e.target.closest(".header")) setMenu(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

  const header = $(".header"), prog = $(".scroll-progress"), top = $(".to-top");
  const onScroll = () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    header.classList.toggle("is-scrolled", y > 10);
    prog.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
    top.classList.toggle("is-shown", y > 700);
    if (document.body.classList.contains("menu-open") && Math.abs(y - menuY) > 8) setMenu(false);
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  top.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

  observe();
})();
