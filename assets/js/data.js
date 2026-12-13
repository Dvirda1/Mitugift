/* =========================================================
   MITUGIFT by Adi — כל התוכן של האתר נמצא כאן
   ---------------------------------------------------------
   • פרטי העסק ........ SITE
   • קולקציה עונתית ... SEASON  (מחליפים לפי החג הקרוב)
   • קטגוריות ......... CATEGORIES
   • מוצרים ........... PRODUCTS
   • המלצות ........... TESTIMONIALS
   ---------------------------------------------------------
   תמונות: שמים קובץ בתיקייה assets/img ומוסיפים למוצר:
     images: ["assets/img/bamba-1.jpg", "assets/img/bamba-2.jpg"]
   תמונה שהיא הדמיה (ולא צילום אמיתי) מסמנים כך:
     images: [{ src: "assets/img/x.jpg", mock: true }]
   price: null  → יוצג "מחיר לפי הצעה"
   soldOut: true → המוצר יסומן "אזל זמנית"
   hidden: true  → המוצר לא יוצג באתר (למשל מוצר עונתי)
   ⚠️ כל המחירים כאן הם מחירים לדוגמה — יש לעדכן למחירים האמיתיים.
   ========================================================= */
window.SITE = {
  name: "MITUGIFT by Adi",
  nameHe: "מיתוגיפט",
  slogan: "מזכרות ומתנות לאירועים",
  phone: "050-595-5980",
  whatsapp: "972505955980",         // פורמט בינלאומי ללא +
  email: "",                         // אופציונלי
  instagram: "https://www.instagram.com/mitugift_byadi/",
  instagramHandle: "mitugift_byadi",
  area: "רחובות",
  delivery: "איסוף עצמי מרחובות או משלוח בתיאום מראש",
  hours: "א׳–ה׳ 09:00–20:00",
  logo: "assets/img/logo.webp"
};

/* קולקציה עונתית — מופיעה בעמוד הבית */
window.SEASON = {
  eyebrow: "הקולקציה העונתית",
  title: "חנוכה בטאץ׳ אישי",
  text: "מארזים קטנים לגן, לכיתה ולצוות — עם שם, צבעים ועיצוב שמתאים בדיוק לכם. אפשר להתאים לכל תקציב.",
  link: "shop.html?cat=holidays",
  button: "למארזי החגים",
  icon: "menorah"
};

/* המצגת בראש דף הבית — אפשר להוסיף תמונה לכל שקופית: images: ["assets/img/slide-1.jpg"] */
window.SLIDES = [
  { eyebrow: "חדש בקולקציה · חנוכה", images: [{src: "assets/img/ig/hanukkah-box-1.jpg", mock: true}], title: "מארזי חנוכה", accent: "בטאץ׳ אישי", text: "מארזים קטנים לגן, לכיתה ולצוות — עם שם, צבעים ועיצוב שמתאים בדיוק לכם.", link: "product.html?p=hanukkah", button: "למארזי חנוכה", icon: "menorah" },
  { eyebrow: "הכי מבוקש · לאירועים", images: ["assets/img/ig/photo-wall-2.jpg"], title: "מזכרות לאירועים", accent: "שהאורחים לוקחים הביתה", text: "נרות, בקבוקוני בושם, מבחנות וברכונים בעיצוב אחיד לפי הקונספט של האירוע.", link: "shop.html?cat=events", button: "למזכרות לאירועים", icon: "candle" },
  { eyebrow: "ימי הולדת · גנים", images: [{src: "assets/img/ig/karaoke-2.jpg", mock: true}], title: "מיתוג לילדים", accent: "בשם ובצבעים שלהם", text: "חטיפים ממותגים, מארזי יום הולדת ומתנות קטנות שהילדים פשוט מתים עליהן.", link: "shop.html?cat=kids", button: "למיתוג לילדים", icon: "snack" },
  { eyebrow: "צוותים · חברות · גננות", images: [{src: "assets/img/ig/notebook-mug-1.jpg", mock: true}], title: "מתנות לצוותים", accent: "בכמויות ובתקציב שלכם", text: "מארזי תודה לגננות ולמורות, ליום האישה ולחגים — ממותגים ומוקפדים.", link: "shop.html?cat=teams", button: "למתנות לצוותים", icon: "coffee" },
  { eyebrow: "מתנה עם משמעות", images: ["assets/img/ig/onesie-1.jpg"], title: "מתנות אישיות", accent: "עם שם, תמונה והקדשה", text: "ספלים, מנורות לילה, חולצות ומגנטים — מתנה שמרגישים שחשבו עליה.", link: "shop.html?cat=personal", button: "למתנות האישיות", icon: "frame" }
];

/* שני "פלאיירים" מתחת למצגת (מוצר + מחיר) */
window.PROMOS = [
  { product: "hanukkah",    eyebrow: "לחנוכה",          title: "מארזי חנוכה",  sub: "לגן, לכיתה ולצוות" },
  { product: "teacher-box", eyebrow: "תודה מכל הלב",    title: "מארז לגננת",   sub: "ולמורה — בעיצוב אישי" }
];

/* המוצר המודגש בדף הבית */
window.SPOTLIGHT = {
  product: "candles", eyebrow: "הכי מבוקש", title: "נרות ממותגים לאירוע",
  points: ["תווית בעיצוב אישי עם שמות ותאריך", "בצבעים של האירוע שלכם", "מינימום 20 יחידות · מוכן תוך 5–10 ימי עבודה"],
  more: ["perfume", "matches", "dragee", "blessings", "tubes"]
};

window.CATEGORIES = [
  { id: "kids",     name: "מיתוג לילדים וימי הולדת", short: "מיתוג לילדים",    icon: "snack",  desc: "חטיפים ממותגים, מנורות לילה, כוסות ומארזי יום הולדת." },
  { id: "events",   name: "מזכרות לאירועים",          short: "מזכרות לאירועים", icon: "candle", desc: "נרות, בקבוקוני בושם, מבחנות וברכונים לכל שמחה." },
  { id: "personal", name: "מתנות אישיות",             short: "מתנות אישיות",    icon: "mug",    desc: "ספלים, חולצות, מגנטים ומתנות עם שם, תמונה או הקדשה." },
  { id: "holidays", name: "מארזים לחגים",             short: "מארזים לחגים",    icon: "box",    desc: "חנוכה, ט״ו בשבט, פורים, פסח וראש השנה." },
  { id: "teams",    name: "מתנות לצוותים ולעובדים",   short: "צוותים ועובדים",  icon: "coffee", desc: "מארזים לגננות ולמורות, ליום המורה ולחברות בכמויות." },
  { id: "branding", name: "מיתוג בהתאמה אישית",       short: "מיתוג אישי",      icon: "tag",    desc: "מדבקות, עטיפות, תגיות, כרטיסי ברכה וקונספט עיצובי." }
];

window.EVENTS = ["יום הולדת", "גן ובית ספר", "חתונה וחינה", "ברית ולידה", "בר ובת מצווה", "הפרשת חלה ומקווה", "חגים", "צוותים וחברות", "מתנה אישית"];

/* ברירות מחדל לכל המוצרים (אפשר לדרוס בכל מוצר) */
window.DEFAULTS = {
  prep: "5–10 ימי עבודה מאישור העיצוב",
  shipping: "איסוף עצמי מרחובות או משלוח בתיאום",
  branding: ["שם", "תאריך", "כיתוב אישי", "צבעים לפי האירוע"],
  colors: ["לבחירתכם — לפי קונספט האירוע"]
};

window.PRODUCTS = [
  /* ---- מיתוג לילדים וימי הולדת ---- */
  { id: "bamba", images: ["assets/img/ig/bday-1.jpg"],        cat: "kids", title: "במבה בעיטוף אישי",          price: 4.5, minQty: 20, icon: "snack",   featured: true, events: ["יום הולדת", "גן ובית ספר", "ברית ולידה"], desc: "שקית במבה עטופה בעיצוב אישי עם שם הילד/ה, גיל וצבעי המסיבה.", includes: ["במבה", "עטיפה מודפסת בעיצוב אישי"] },
  { id: "wafers", images: [{src: "assets/img/ig/simchat-torah.jpg", mock: true}, "assets/img/ig/bday-1.jpg"],       cat: "kids", title: "וופלים וחטיפים ממותגים",    price: 5,   minQty: 20, icon: "snack",   events: ["יום הולדת", "גן ובית ספר"], desc: "חטיפים אהובים בעטיפה ממותגת — מושלם לשולחן מתוקים ולחלוקה בגן." },
  { id: "bubbles", images: [{src: "assets/img/ig/bubbles-bday.jpg", mock: true}],      cat: "kids", title: "בועות סבון ממותגות",         price: 6,   minQty: 15, icon: "bubbles", events: ["יום הולדת", "גן ובית ספר", "חתונה וחינה"], desc: "בקבוקוני בועות עם מדבקה אישית. כיף לילדים וגם לרגע היציאה מהחופה." },
  { id: "popcorn",      cat: "kids", title: "פופקורן ממותג",              price: 6,   minQty: 15, icon: "popcorn", events: ["יום הולדת", "גן ובית ספר"], desc: "שקיות או קופסאות פופקורן בעיצוב אישי — לסרט, למסיבה או לחלוקה." },
  { id: "tropit",       cat: "kids", title: "טרופית ממותגת",              price: 4,   minQty: 20, icon: "drink",   events: ["יום הולדת", "גן ובית ספר"], desc: "טרופית עם שרוול מודפס בשם ובצבעי האירוע." },
  { id: "night-lamp", images: [{src: "assets/img/ig/nightlight-1.jpg", mock: true}, {src: "assets/img/ig/nightlight-2.jpg", mock: true}, {src: "assets/img/ig/nightlight-4.jpg", mock: true}],   cat: "kids", title: "מנורת לילה עם תמונה ושם",   price: 89,  icon: "lamp",    featured: true, events: ["יום הולדת", "ברית ולידה", "מתנה אישית"], desc: "מנורת לילה חרוטה עם תמונה ושם — מתנה שמאירה את החדר כל ערב.", personalize: { photo: true }, size: "כ־15×20 ס״מ (משתנה לפי דגם)" },
  { id: "kids-cup", images: [{src: "assets/img/ig/winter-kids.jpg", mock: true}],     cat: "kids", title: "כוס לילדים עם שם",           price: 35,  icon: "cup",     events: ["יום הולדת", "גן ובית ספר", "מתנה אישית"], desc: "כוס עמידה לילדים בעיצוב אישי עם שם ואיור." },
  { id: "karaoke", images: [{src: "assets/img/ig/karaoke-2.jpg", mock: true}, {src: "assets/img/ig/karaoke-1.jpg", mock: true}, {src: "assets/img/ig/karaoke-3.jpg", mock: true}, {src: "assets/img/ig/karaoke-4.jpg", mock: true}],      cat: "kids", title: "ערכת קריוקי ורמקול ממותג",   price: 120, icon: "mic",     events: ["יום הולדת"], desc: "מיקרופון קריוקי או רמקול עם מיתוג אישי — מתנת יום הולדת שאי אפשר לשכוח." },
  { id: "tattoos",      cat: "kids", title: "קעקועי מים בהתאמה אישית",   price: 3,   minQty: 20, icon: "star",    events: ["יום הולדת", "גן ובית ספר"], desc: "דפי קעקועים בעיצוב אישי לפי נושא המסיבה." },
  { id: "birthday-box", images: ["assets/img/ig/bday-1.jpg", {src: "assets/img/ig/bubbles-bday.jpg", mock: true}], cat: "kids", title: "מארז יום הולדת",             price: 45,  icon: "box",     featured: true, events: ["יום הולדת", "גן ובית ספר"], desc: "מארז מפנק לילד/ת יום ההולדת או לחלוקה לחברים — מותאם לגיל ולתקציב.", includes: ["תכולה לפי בחירה ותקציב", "אריזה ממותגת", "כרטיס ברכה"] },
  { id: "shabbat-box", images: [{src: "assets/img/ig/shabbat-parent.jpg", mock: true}],  cat: "kids", title: "מארז אבא ואמא של שבת",       price: 55,  icon: "candle",  events: ["גן ובית ספר"], desc: "מארז מעוצב לאבא ואמא של שבת בגן, עם שם הילד/ה." },
  { id: "piggy-bank",   cat: "kids", title: "קופת חיסכון בעיצוב אישי",   price: 65,  icon: "box",     images: [{src: "assets/img/ig/piggy-bank.jpg", mock: true}], events: ["יום הולדת", "ברית ולידה", "מתנה אישית"], desc: "קופת חיסכון עם תמונה, שם ואיור — מתנה מתוקה שמלמדת לחסוך.", personalize: { photo: true } },
  { id: "dreidels",     cat: "kids", title: "סביבונים ממותגים",           price: 10,  minQty: 10, icon: "star", images: ["assets/img/ig/dreidel-2.jpg", "assets/img/ig/dreidel-1.jpg"], events: ["גן ובית ספר", "חגים"], desc: "סביבונים עם שם ותמונה — לחנוכה בגן ובכיתה." },

  /* ---- מזכרות לאירועים ---- */
  { id: "candles", images: ["assets/img/ig/shabbat-3.jpg", {src: "assets/img/ig/shabbat-1.jpg", mock: true}, {src: "assets/img/ig/shabbat-2.jpg", mock: true}],      cat: "events", title: "נרות ממותגים",                     price: 9,  minQty: 20, icon: "candle",  featured: true, events: ["חתונה וחינה", "הפרשת חלה ומקווה", "בר ובת מצווה", "ברית ולידה"], desc: "נרות ריחניים עם תווית בעיצוב אישי — מזכרת שנשארת ומאירה." },
  { id: "matches",      cat: "events", title: "קופסאות גפרורים ממותגות",          price: 5,  minQty: 30, icon: "matches", events: ["חתונה וחינה", "הפרשת חלה ומקווה"], desc: "קופסאות גפרורים קטנות ומעוצבות, מושלמות לצד נר או כמזכרת עצמאית." },
  { id: "perfume",      cat: "events", title: "בקבוקוני בושם ממותגים",            price: 12, minQty: 20, icon: "perfume", events: ["חתונה וחינה", "בר ובת מצווה", "הפרשת חלה ומקווה"], desc: "בקבוקוני בושם בעיצוב אישי — מזכרת אלגנטית לכל אירוע." },
  { id: "tubes", images: ["assets/img/ig/meringue-2.jpg", {src: "assets/img/ig/meringue-1.jpg", mock: true}],        cat: "events", title: "מבחנות מעוצבות",                    price: 7,  minQty: 20, icon: "tube",    events: ["ברית ולידה", "יום הולדת", "בר ובת מצווה"], desc: "מבחנות עם סוכריות או תכולה לבחירה ומדבקה אישית." },
  { id: "dragee", images: [{src: "assets/img/ig/henna-1.jpg", mock: true}],       cat: "events", title: "מזכרות עם סוכריות דרז׳ה",          price: 8,  minQty: 20, icon: "bow",     events: ["חתונה וחינה", "ברית ולידה"], desc: "שקיקים או קופסאות עם סוכריות דרז׳ה, סרט ותגית אישית." },
  { id: "blessings", images: [{src: "assets/img/ig/brita-card.jpg", mock: true}],    cat: "events", title: "ברכונים וכרטיסי ברכה",              price: 6,  minQty: 20, icon: "card",    events: ["חתונה וחינה", "בר ובת מצווה", "ברית ולידה"], desc: "ברכונים מעוצבים בהתאמה לאירוע, עם שמות ותאריך." },
  { id: "challah",      cat: "events", title: "מזכרות להפרשת חלה ומקווה",         price: 15, minQty: 10, icon: "heart",   events: ["הפרשת חלה ומקווה"], desc: "מזכרות עדינות ומרגשות לערב הפרשת חלה או לליווי למקווה." },
  { id: "wedding", images: [{src: "assets/img/ig/henna-1.jpg", mock: true}, {src: "assets/img/ig/brita-card.jpg", mock: true}, "assets/img/ig/meringue-2.jpg"],      cat: "events", title: "מזכרות לחתונות, חינות ובריתות",    price: 10, minQty: 20, icon: "rings",   events: ["חתונה וחינה", "ברית ולידה"], desc: "מגוון מזכרות בעיצוב אחיד לפי הקונספט של האירוע שלכם." },
  { id: "photo-wall",   cat: "events", title: "עמדות צילום וקירות בלונים",       price: 799, icon: "frame",   featured: true, images: ["assets/img/ig/photo-wall-2.jpg", "assets/img/ig/photo-wall-1.jpg", "assets/img/ig/balloon-wall-1.jpg", "assets/img/ig/brit-wall-1.jpg"], events: ["בר ובת מצווה", "ברית ולידה", "יום הולדת", "חתונה וחינה"], desc: "עמדת צילום מעוצבת עם קיר בלונים ושלט אישי — מעוצבת עד הפרט האחרון לפי הקונספט של האירוע." },
  { id: "fans",         cat: "events", title: "מניפות עץ ממותגות",                price: 9,  minQty: 20, icon: "star", images: [{src: "assets/img/ig/fan.jpg", mock: true}], events: ["חתונה וחינה", "בר ובת מצווה"], desc: "מניפות עץ בעיצוב אישי — יפות, שימושיות ונשארות גם אחרי האירוע." },
  { id: "sunglasses",   cat: "events", title: "משקפי שמש ממותגים",                price: 12, minQty: 15, icon: "star", images: [{src: "assets/img/ig/sunglasses-1.jpg", mock: true}], events: ["חתונה וחינה", "יום הולדת"], desc: "משקפי שמש ורודים עם כרטיס בעיצוב אישי — למסיבת רווקות או מסיבת בריכה." },

  /* ---- מתנות אישיות ---- */
  { id: "mug", images: [{src: "assets/img/ig/notebook-mug-1.jpg", mock: true}, {src: "assets/img/ig/hanukkah-coffee.jpg", mock: true}],          cat: "personal", title: "ספל בעיצוב אישי",          price: 45, icon: "mug",      featured: true, events: ["מתנה אישית", "יום הולדת", "צוותים וחברות"], desc: "ספל קרמי עם שם, תמונה או משפט שתבחרו.", personalize: { photo: true }, size: "330 מ״ל" },
  { id: "shirt",        cat: "personal", title: "חולצה מודפסת",              price: 55, icon: "shirt",    events: ["מתנה אישית", "יום הולדת", "צוותים וחברות"], desc: "חולצת כותנה בהדפסה אישית — למתנה, לקבוצה או לאירוע.", colors: ["לבן", "שחור", "בז׳", "צבעים נוספים לפי זמינות"] },
  { id: "onesie", images: ["assets/img/ig/onesie-1.jpg", "assets/img/ig/onesie-2.jpg"],       cat: "personal", title: "בגד גוף לתינוק",             price: 49, icon: "onesie",   events: ["ברית ולידה", "מתנה אישית"], desc: "בגד גוף רך עם שם או משפט מתוק — מתנת לידה מרגשת.", size: "מידות 0–24 חודשים" },
  { id: "magnets",      cat: "personal", title: "מגנטים עם תמונות",           price: 15, icon: "magnet",   events: ["מתנה אישית", "חתונה וחינה", "בר ובת מצווה"], desc: "מגנטים בהדפסה איכותית של התמונות שלכם.", personalize: { photo: true } },
  { id: "mousepad", images: [{src: "assets/img/ig/bottle-mousepad.jpg", mock: true}],     cat: "personal", title: "פד לעכבר בעיצוב אישי",      price: 39, icon: "mousepad", events: ["מתנה אישית", "צוותים וחברות"], desc: "פד לעכבר עם תמונה, לוגו או כיתוב.", personalize: { photo: true } },
  { id: "kippah",       cat: "personal", title: "כיפות ממותגות",              price: 12, minQty: 10, icon: "kippah", events: ["בר ובת מצווה", "חתונה וחינה", "ברית ולידה"], desc: "כיפות עם הדפסה או רקמה של שם ותאריך האירוע." },
  { id: "notebook", images: [{src: "assets/img/ig/notebook-mug-2.jpg", mock: true}, {src: "assets/img/ig/notebook-mug-1.jpg", mock: true}, {src: "assets/img/ig/notebook-mug-3.jpg", mock: true}],     cat: "personal", title: "מחברות ועטים ממותגים",       price: 25, icon: "notebook", events: ["גן ובית ספר", "צוותים וחברות", "מתנה אישית"], desc: "מחברת עם כריכה אישית ועט תואם." },
  { id: "photo-gift", images: [{src: "assets/img/ig/women-box-1.jpg", mock: true}, {src: "assets/img/ig/nightlight-1.jpg", mock: true}],   cat: "personal", title: "מתנה עם תמונה והקדשה",       price: 60, icon: "frame",    featured: true, events: ["מתנה אישית", "יום הולדת"], desc: "מתנה אישית עם תמונה, שם או הקדשה — נבחר יחד את המוצר המתאים.", personalize: { photo: true } },
  { id: "keychain",     cat: "personal", title: "מחזיק מפתחות מעץ",          price: 25, icon: "heart",    images: [{src: "assets/img/ig/keychain-1.jpg", mock: true}], events: ["מתנה אישית", "צוותים וחברות"], desc: "מחזיק מפתחות מעץ עם חריטה — מזמור לתודה, ברכה או שם." },

  /* ---- מארזים לחגים ---- */
  { id: "hanukkah", images: [{src: "assets/img/ig/hanukkah-box-1.jpg", mock: true}, {src: "assets/img/ig/hanukkah-box-2.jpg", mock: true}, {src: "assets/img/ig/hanukkah-coffee.jpg", mock: true}, {src: "assets/img/ig/hanukkah-coffee-2.jpg", mock: true}, "assets/img/ig/dreidel-2.jpg"],     cat: "holidays", title: "מארזי חנוכה",                    price: 35, icon: "menorah", seasonal: true, featured: true, events: ["חגים", "גן ובית ספר", "צוותים וחברות"], desc: "מארזי חנוכה ממותגים לגן, לכיתה ולצוות." },
  { id: "tubishvat",    cat: "holidays", title: "ערכות שתילה והנבטה לט״ו בשבט", price: 25, icon: "plant",   events: ["חגים", "גן ובית ספר"], desc: "ערכה חמודה לשתילה והנבטה עם מיתוג אישי." },
  { id: "purim",        cat: "holidays", title: "משלוחי מנות לפורים",             price: 30, icon: "box",     events: ["חגים", "גן ובית ספר", "צוותים וחברות"], desc: "משלוחי מנות בעיצוב אישי לפי נושא ותקציב." },
  { id: "passover",     cat: "holidays", title: "מארזי פסח",                      price: 45, icon: "wine",    events: ["חגים", "צוותים וחברות"], desc: "מארזים חגיגיים לפסח — ללקוחות, לעובדים ולמשפחה." },
  { id: "rosh-hashana", images: [{src: "assets/img/ig/rosh-hashana-1.jpg", mock: true}, {src: "assets/img/ig/rosh-hashana-2.jpg", mock: true}], cat: "holidays", title: "מארזי ראש השנה",                 price: 45, icon: "honey",   events: ["חגים", "צוותים וחברות"], desc: "מארזי דבש ומתוקים לשנה טובה, בעיצוב אישי." },

  /* ---- מתנות לצוותים ולעובדים ---- */
  { id: "teacher-box", images: [{src: "assets/img/ig/teacher-thermos.jpg", mock: true}, {src: "assets/img/ig/notebook-mug-3.jpg", mock: true}],  cat: "teams", title: "מארז לגננת ולמורה",       price: 60,   icon: "box",    featured: true, events: ["גן ובית ספר"], desc: "מארז תודה מרגש בהתאמה אישית — מכל הילדים או מילד/ה אחד/ת." },
  { id: "end-of-year",  cat: "teams", title: "מתנות לסוף שנה",            price: 25,   icon: "heart",  events: ["גן ובית ספר"], desc: "מתנות קטנות ומושקעות לסיום השנה, גם בתקציב של ועד." },
  { id: "teachers-day", images: [{src: "assets/img/ig/notebook-mug-3.jpg", mock: true}, {src: "assets/img/ig/notebook-mug-2.jpg", mock: true}], cat: "teams", title: "מתנות ליום המורה",          price: 30,   icon: "notebook", events: ["גן ובית ספר"], desc: "מתנות אישיות לצוות החינוכי." },
  { id: "womens-day", images: [{src: "assets/img/ig/women-box-1.jpg", mock: true}, {src: "assets/img/ig/women-box-2.jpg", mock: true}, {src: "assets/img/ig/teacher-thermos.jpg", mock: true}],   cat: "teams", title: "מתנות ליום האישה",          price: 35,   icon: "perfume", events: ["צוותים וחברות"], desc: "מארזים מפנקים לעובדות, בעיצוב ממותג." },
  { id: "coffee-box", images: [{src: "assets/img/ig/hanukkah-coffee-2.jpg", mock: true}, {src: "assets/img/ig/hanukkah-coffee.jpg", mock: true}],   cat: "teams", title: "מארז קפה וספל",             price: 55,   icon: "coffee", events: ["צוותים וחברות"], desc: "ספל ממותג עם קפה ומתוקים — מתנה שתמיד שמחים לקבל." },
  { id: "wine-box", images: [{src: "assets/img/ig/rosh-hashana-2.jpg", mock: true}],     cat: "teams", title: "מארז יין ושוקולדים",        price: 120,  icon: "wine",   events: ["צוותים וחברות", "חגים"], desc: "מארז מהודר עם יין, שוקולדים ומיתוג אישי." },
  { id: "company",      cat: "teams", title: "מארזים לחברות בכמויות",     price: null, icon: "boxes",  events: ["צוותים וחברות", "חגים"], desc: "מארזים ממותגים לעובדים וללקוחות בכל כמות — נבנה יחד לפי התקציב." },

  /* ---- מיתוג בהתאמה אישית ---- */
  { id: "stickers",     cat: "branding", title: "מדבקות ממותגות",           price: 1.5,  minQty: 24, icon: "sticker", events: ["יום הולדת", "חתונה וחינה", "צוותים וחברות"], desc: "מדבקות עגולות או מלבניות בעיצוב אישי." },
  { id: "wrappers",     cat: "branding", title: "עיצוב עטיפות",              price: 2,    minQty: 20, icon: "snack",   events: ["יום הולדת", "חתונה וחינה"], desc: "עטיפות מודפסות לחטיפים, שוקולדים ובקבוקים." },
  { id: "tags",         cat: "branding", title: "תגיות למתנות",              price: 1.5,  minQty: 20, icon: "tag",     events: ["חתונה וחינה", "חגים", "צוותים וחברות"], desc: "תגיות מעוצבות עם חבל או סרט." },
  { id: "cards", images: [{src: "assets/img/ig/brita-card.jpg", mock: true}],        cat: "branding", title: "כרטיסי ברכה",               price: 4,    minQty: 10, icon: "card",    events: ["מתנה אישית", "חגים", "צוותים וחברות"], desc: "כרטיסי ברכה בעיצוב אישי, עם או בלי מעטפה." },
  { id: "concept",      cat: "branding", title: "התאמת קונספט עיצובי לאירוע", price: null, icon: "palette", events: ["חתונה וחינה", "בר ובת מצווה", "יום הולדת"], desc: "יוצרים יחד שפה עיצובית אחת לכל המוצרים באירוע — צבעים, שמות ולוגו אישי." }
];

/* ⚠️ המלצות לדוגמה בלבד — להחליף בהמלצות אמיתיות של לקוחות */
window.TESTIMONIALS = [
  { name: "שם הלקוחה", role: "מזכרות להפרשת חלה", text: "כאן תופיע המלצה אמיתית של לקוחה. מומלץ להוסיף גם תמונה מההזמנה." },
  { name: "שם הלקוח",  role: "יום הולדת בגן",      text: "כאן תופיע המלצה אמיתית של לקוח. משפט או שניים שמספרים איך הייתה החוויה." },
  { name: "שם הלקוחה", role: "מארזים לצוות",       text: "כאן תופיע המלצה אמיתית של לקוחה. אפשר להעתיק מהודעות וואטסאפ (באישור)." }
];
