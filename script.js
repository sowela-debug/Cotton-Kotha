"use strict";
/* ============================================================
   CottonKotha — সম্পূর্ণ ই-কমার্স সাইট (স্ট্যাটিক, ব্যাকএন্ড ছাড়া)
   ------------------------------------------------------------
   বস, লঞ্চের আগে নিচের STORE_CONFIG-এ শুধু এই তথ্যগুলো বসান:
   1) whatsappNumber : দেশের কোডসহ নম্বর, যেমন "8801XXXXXXXXX"
   2) bkashNumber    : বিকাশ নম্বর, যেমন "01XXXXXXXXX"
   3) facebookUrl    : Facebook পেজের লিংক
   ডেলিভারি চার্জ ও প্রোমো কোডও এখান থেকে বদলানো যাবে।
   পণ্য যোগ/বদল করতে নিচের DEFAULT_PRODUCTS দেখুন,
   অথবা সাইটের ফুটারে "অ্যাডমিন" পেজ ব্যবহার করুন।
   ============================================================ */
const STORE_CONFIG = {
  brandName: "CottonKotha",
  currency: "BDT",
  whatsappNumber: "REPLACE_WITH_BUSINESS_NUMBER", // <-- আসল WhatsApp নম্বর বসান (8801...)
  bkashNumber: "REPLACE_WITH_BKASH_NUMBER",       // <-- আসল বিকাশ নম্বর বসান (01...)
  facebookUrl: "https://www.facebook.com/",       // <-- Facebook পেজের লিংক বসান
  tagline: "প্রিমিয়াম কটন টি-শার্ট",
  heroHeading: "আপনার স্টাইল,\nআপনার গল্প।",
  heroSubtext: "প্রতিদিনের আরামের জন্য প্রিমিয়াম কটন টি-শার্ট — ওভারসাইজ, ক্লাসিক, গ্রাফিক আর মিনিমাল কালেকশন, সারাদেশে ক্যাশ অন ডেলিভারিতে।",
  announcement: "🚚 সারাদেশে ক্যাশ অন ডেলিভারি  •  ৳১,৫০০+ অর্ডারে ফ্রি ডেলিভারি  •  প্রোমো কোড COTTON10 = ১০% ছাড়",
  contactPhone: "", contactEmail: "", shopAddress: "",
  currencySymbol: "৳",
  deliveryInsideDhaka: 60,     // ঢাকার ভিতরে ডেলিভারি চার্জ (৳)
  deliveryOutsideDhaka: 120,   // ঢাকার বাইরে ডেলিভারি চার্জ (৳)
  freeDeliveryOver: 1500,      // এই টাকার বেশি অর্ডারে ফ্রি ডেলিভারি
  promoCodes: { COTTON10: 10 } // প্রোমো কোড : ছাড়ের শতাংশ (%)
};

const CATEGORIES = ["Oversized Tees", "Classic Cotton Tees", "Graphic Tees", "Minimalist Essentials"];
const CATEGORY_BN = {
  "Oversized Tees": "ওভারসাইজ টি-শার্ট",
  "Classic Cotton Tees": "ক্লাসিক কটন টি-শার্ট",
  "Graphic Tees": "গ্রাফিক টি-শার্ট",
  "Minimalist Essentials": "মিনিমাল টি-শার্ট"
};
const CATEGORY_IMG = {
  "Oversized Tees": "assets/products/oversized-tee.svg",
  "Classic Cotton Tees": "assets/products/classic-crewneck.svg",
  "Graphic Tees": "assets/products/graphic-tee.svg",
  "Minimalist Essentials": "assets/products/minimal-tee.svg"
};
const ORDER_STATUSES = ["অর্ডার গৃহীত", "প্রসেসিং", "পাঠানো হয়েছে", "ডেলিভারি সম্পন্ন"];

/* পণ্যের তালিকা — দাম/নাম/ছবি আগের সাইট থেকে নেওয়া */
const DEFAULT_PRODUCTS = [
  { id:"essential-oversized-tee", name:"Essential Oversized Tee", category:"Oversized Tees", price:650, oldPrice:850, rating:4.8, reviews:132, stock:42, badge:"New", created:8,
    image:"assets/products/oversized-tee.svg", sizes:["S","M","L","XL"],
    colors:[{name:"Deep Teal",value:"#175058"},{name:"Ivory",value:"#F4EFE5"},{name:"Forest Green",value:"#163D36"}],
    desc:"ঢিলেঢালা ওভারসাইজ ফিট আর নিঃশ্বাস-নেওয়া কটনের আরাম — প্রতিদিনের স্টাইলের জন্য পারফেক্ট।",
    details:"১০০% প্রিমিয়াম কটন, ২০০ GSM। ড্রপ শোল্ডার, রিবড কলার। ঠান্ডা পানিতে উল্টো করে ধুয়ে ছায়ায় শুকান।" },
  { id:"classic-cotton-crewneck", name:"Classic Cotton Crewneck", category:"Classic Cotton Tees", price:450, oldPrice:600, rating:4.7, reviews:210, stock:85, badge:"Popular", created:3,
    image:"assets/products/classic-crewneck.svg", sizes:["S","M","L","XL"],
    colors:[{name:"Warm Ivory",value:"#F4EFE5"},{name:"Charcoal",value:"#2B2B2B"},{name:"Olive",value:"#6D7C5A"}],
    desc:"চিরচেনা ক্লাসিক কটন, পরিষ্কার ফিনিশিং আর সহজে লেয়ার করার মতো ফিট।",
    details:"১০০% কম্বড কটন, ১৮০ GSM। রেগুলার ফিট, ক্রুনেক কলার। মেশিন ওয়াশ করা যাবে।" },
  { id:"midnight-graphic-tee", name:"Midnight Graphic Tee", category:"Graphic Tees", price:750, oldPrice:950, rating:4.9, reviews:98, stock:26, badge:"Graphic", created:7,
    image:"assets/products/graphic-tee.svg", sizes:["M","L","XL"],
    colors:[{name:"Midnight",value:"#1A2026"},{name:"Stone",value:"#C7B9A5"},{name:"Graphite",value:"#37424D"}],
    desc:"সাহসী গ্রাফিক ডিজাইন — ক্যাজুয়াল লুকে আলাদা করে নজর কাড়ার জন্য।",
    details:"প্রিমিয়াম কটন, ২২০ GSM। হাই-ডেনসিটি প্রিন্ট, রং ওঠে না। প্রিন্টের ওপর আয়রন করবেন না।" },
  { id:"forest-minimal-tee", name:"Forest Minimal Tee", category:"Minimalist Essentials", price:550, oldPrice:700, rating:4.6, reviews:76, stock:54, badge:"Fresh", created:5,
    image:"assets/products/minimal-tee.svg", sizes:["S","M","L","XL"],
    colors:[{name:"Forest Green",value:"#163D36"},{name:"Cream",value:"#F6F1E8"},{name:"Stone",value:"#A9A18D"}],
    desc:"গভীর ফরেস্ট রঙের মিনিমাল টি — যেকোনো পোশাকের সঙ্গে সহজে মানিয়ে যায়।",
    details:"১০০% কটন, ১৯০ GSM। মিনিমাল ডিজাইন, সফট হ্যান্ডফিল।" },
  { id:"everyday-ivory-tee", name:"Everyday Ivory Tee", category:"Classic Cotton Tees", price:500, oldPrice:650, rating:4.8, reviews:187, stock:63, badge:"Best", created:4,
    image:"assets/products/everyday-ivory.svg", sizes:["S","M","L","XL","XXL"],
    colors:[{name:"Ivory",value:"#F4EFE5"},{name:"Soft Beige",value:"#E2D7C5"},{name:"Sand",value:"#D0C3A5"}],
    desc:"নরম আইভরি রঙের প্রতিদিনের টি — লেয়ারিং আর দৈনন্দিন আরামের জন্য সেরা।",
    details:"১০০% কম্বড কটন, ১৮০ GSM। প্রি-শ্রাংক, ধোয়ার পর সাইজ বদলায় না।" },
  { id:"urban-statement-tee", name:"Urban Statement Tee", category:"Graphic Tees", price:700, oldPrice:900, rating:4.7, reviews:64, stock:31, badge:"Trend", created:6,
    image:"assets/products/urban-statement.svg", sizes:["S","M","L","XL"],
    colors:[{name:"Forest",value:"#163D36"},{name:"Sand",value:"#DDBB8E"},{name:"Ink",value:"#1B2430"}],
    desc:"স্টেটমেন্ট ডিজাইন আর পরিষ্কার কাট — শহুরে স্টাইলের জন্য তৈরি।",
    details:"প্রিমিয়াম কটন, ২১০ GSM। ডিউরেবল প্রিন্ট ও সেলাই।" },
  { id:"relaxed-fit-basic", name:"Relaxed Fit Basic", category:"Minimalist Essentials", price:600, oldPrice:0, rating:4.5, reviews:58, stock:47, badge:"Core", created:2,
    image:"assets/products/relaxed-basic.svg", sizes:["S","M","L","XL"],
    colors:[{name:"Ash",value:"#A7AEAA"},{name:"Cream",value:"#F9F3EC"},{name:"Moss",value:"#5C6E5D"}],
    desc:"রিল্যাক্সড ফিটের নির্ভরযোগ্য বেসিক টি, নরম আর আরামদায়ক কাপড়ে।",
    details:"১০০% কটন, ১৯০ GSM। রিল্যাক্সড প্রোপোরশন, সফট ফিনিশ।" },
  { id:"signature-cottonkotha-tee", name:"Signature CottonKotha Tee", category:"Oversized Tees", price:800, oldPrice:1050, rating:5.0, reviews:143, stock:19, badge:"Signature", created:9,
    image:"assets/products/signature-tee.svg", sizes:["M","L","XL","XXL"],
    colors:[{name:"Deep Teal",value:"#175058"},{name:"Warm Ivory",value:"#F4EFE5"},{name:"Coffee",value:"#4E3A2D"}],
    desc:"CottonKotha-র সিগনেচার সিলুয়েট — প্রিমিয়াম আরাম আর রিফাইন্ড স্টাইলের মেলবন্ধন।",
    details:"প্রিমিয়াম পিমা কটন, ২৪০ GSM। লিমিটেড এডিশন সিগনেচার ফিট।" }
];

/* ---------- স্টোরেজ ---------- */
const LS = { products:"ck_products_v1", cart:"ck_cart_v1", wishlist:"ck_wishlist_v1", orders:"ck_orders_v1", promo:"ck_promo_v1", settings:"ck_settings_v1", promos:"ck_promos_v1", content:"ck_content_v1" };
function lsGet(key, fallback){ try{ const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }catch(e){ return fallback; } }
function lsSet(key, value){ try{ localStorage.setItem(key, JSON.stringify(value)); }catch(e){} }

let products = lsGet(LS.products, null) || JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
let cart = lsGet(LS.cart, []);            // {productId,size,color,qty}
let wishlist = lsGet(LS.wishlist, []);    // [productId]
let orders = lsGet(LS.orders, []);
let appliedPromo = lsGet(LS.promo, "");
/* অ্যাডমিন থেকে বদলানো যায় এমন সেটিংস — STORE_CONFIG হলো ডিফল্ট */
let settings = Object.assign({}, STORE_CONFIG, lsGet(LS.settings, {}));
let promos = lsGet(LS.promos, null) || Object.keys(STORE_CONFIG.promoCodes).map((code) => ({ code, percent: STORE_CONFIG.promoCodes[code], minOrder: 0 }));
const DEFAULT_CONTENT = {
  about: "CottonKotha শুরু হয়েছে একটি সহজ ভাবনা থেকে — বাংলাদেশের আবহাওয়ার উপযোগী, সত্যিকারের আরামদায়ক প্রিমিয়াম কটন টি-শার্ট সবার কাছে পৌঁছে দেওয়া।\n\nআমাদের প্রতিটি টি-শার্ট তৈরি নরম, নিঃশ্বাস-নেওয়া কটনে, যত্নে করা সেলাই আর টেকসই প্রিন্টে — যাতে প্রতিদিনের পোশাক হয় আরাম আর আত্মবিশ্বাসের।\n\nআপনার স্টাইল, আপনার গল্প — CottonKotha সেই গল্পেরই অংশ হতে চায়।",
  delivery: "ডেলিভারি চার্জ: ঢাকার ভিতরে ৳৬০, ঢাকার বাইরে ৳১২০। ৳১,৫০০ বা তার বেশি অর্ডারে ডেলিভারি সম্পূর্ণ ফ্রি।\n\nসময়: ঢাকার ভিতরে ২৪–৪৮ ঘণ্টা, ঢাকার বাইরে ২–৪ কর্মদিবস। অর্ডারের পর আমাদের টিম কল করে অর্ডারটি কনফার্ম করবে।\n\nপেমেন্ট: ক্যাশ অন ডেলিভারিতে পণ্য হাতে পেয়ে ডেলিভারি ম্যানকে টাকা পরিশোধ করুন। বিকাশে আগাম পেমেন্টও করা যাবে।\n\nডেলিভারির সময় পণ্যটি দেখে নিন। কোনো সমস্যা থাকলে সঙ্গে সঙ্গে আমাদের জানান।",
  return: "সাইজে সমস্যা হলে পণ্য পাওয়ার ৭ দিনের মধ্যে এক্সচেঞ্জ করা যাবে, যদি পণ্যটি অব্যবহৃত ও ট্যাগসহ থাকে।\n\nছেঁড়া, দাগযুক্ত বা ভুল পণ্য পেলে ডেলিভারির সময়ই জানান — আমরা বিনা খরচে বদলে দেব।\n\nব্যবহৃত, ধোয়া বা ক্ষতিগ্রস্ত পণ্য রিটার্ন নেওয়া হয় না। এক্সচেঞ্জের জন্য WhatsApp বা ফোনে যোগাযোগ করুন।",
  privacy: "অর্ডারের জন্য দেওয়া আপনার নাম, মোবাইল নম্বর ও ঠিকানা শুধুমাত্র ডেলিভারি ও অর্ডার কনফার্মেশনের কাজে ব্যবহার করা হয়।\n\nআপনার তথ্য কোনো তৃতীয় পক্ষের কাছে বিক্রি বা শেয়ার করা হয় না।\n\nআপনার তথ্য মুছে ফেলতে চাইলে আমাদের সঙ্গে যোগাযোগ করুন।"
};
let content = Object.assign({}, DEFAULT_CONTENT, lsGet(LS.content, {}));

const shopState = { search:"", category:"all", size:"all", maxPrice:1000, sort:"popular", onlyOffer:false };
const detailState = { size:"", color:"", qty:1 };

/* ---------- হেল্পার ---------- */
const $ = (sel, root) => (root || document).querySelector(sel);
const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const bnNum = (n) => String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);
const money = (n) => settings.currencySymbol + bnNum(Math.round(n).toLocaleString("en-IN"));
const byId = (id) => products.find((p) => p.id === id);
const isPlaceholder = (v) => !v || String(v).includes("REPLACE_");
function stars(r){ const full = Math.round(r); return "★★★★★".slice(0, full) + "☆☆☆☆☆".slice(0, 5 - full); }
function toast(msg){
  const wrap = $("#toastWrap"); if (!wrap) return;
  const t = document.createElement("div"); t.className = "toast"; t.textContent = msg;
  wrap.appendChild(t); setTimeout(() => t.classList.add("show"), 10);
  setTimeout(() => { t.classList.remove("show"); setTimeout(() => t.remove(), 300); }, 3200);
  const live = $("#liveStatus"); if (live) live.textContent = msg;
}
function imgTag(p, cls){
  return '<img class="' + (cls || "") + '" src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy" onerror="this.classList.add(\'img-missing\');this.alt=\'' + esc(p.name) + ' (ছবি শীঘ্রই আসছে)\'" />';
}

/* ---------- কার্ট ---------- */
function saveCart(){ lsSet(LS.cart, cart); updateBadges(); }
function cartCountTotal(){ return cart.reduce((s, i) => s + i.qty, 0); }
function cartSubtotal(){ return cart.reduce((s, i) => { const p = byId(i.productId); return s + (p ? p.price * i.qty : 0); }, 0); }
function findPromo(code){ return promos.find((p) => p.code === String(code || "").toUpperCase()); }
function promoDiscount(subtotal){
  const p = findPromo(appliedPromo);
  if (!p || subtotal < (p.minOrder || 0)) return 0;
  return Math.round(subtotal * p.percent / 100);
}
function deliveryCharge(zone, subtotalAfterDiscount){
  if (subtotalAfterDiscount >= settings.freeDeliveryOver) return 0;
  return zone === "inside" ? settings.deliveryInsideDhaka : settings.deliveryOutsideDhaka;
}
function addToCart(productId, size, color, qty){
  const p = byId(productId); if (!p) return;
  if (p.stock <= 0){ toast("দুঃখিত, এই পণ্যটি স্টকে নেই।"); return; }
  const key = (i) => i.productId === productId && i.size === size && i.color === color;
  const found = cart.find(key);
  if (found) found.qty = Math.min(found.qty + qty, 10);
  else cart.push({ productId, size, color, qty });
  saveCart(); renderDrawer();
  toast("কার্টে যোগ হয়েছে: " + p.name + " (" + size + ")");
}
function setCartQty(index, qty){
  if (!cart[index]) return;
  if (qty <= 0) cart.splice(index, 1); else cart[index].qty = Math.min(qty, 10);
  saveCart(); renderDrawer();
  if (location.hash.startsWith("#cart")) render();
}
function toggleWishlist(productId){
  const i = wishlist.indexOf(productId);
  if (i >= 0){ wishlist.splice(i, 1); toast("উইশলিস্ট থেকে সরানো হয়েছে।"); }
  else { wishlist.push(productId); toast("উইশলিস্টে যোগ হয়েছে ♡"); }
  lsSet(LS.wishlist, wishlist); updateBadges();
  if (location.hash.startsWith("#wishlist") || location.hash.startsWith("#shop") || location.hash.startsWith("#offer") || location.hash === "" || location.hash.startsWith("#home")) render();
  else $$("[data-wish='" + productId + "']").forEach((b) => b.classList.toggle("active", wishlist.includes(productId)));
}
function updateBadges(){
  const c = $("#cartCount"), w = $("#wishlistCount");
  if (c){ c.textContent = bnNum(cartCountTotal()); c.hidden = cartCountTotal() === 0; }
  if (w){ w.textContent = bnNum(wishlist.length); w.hidden = wishlist.length === 0; }
}

/* ---------- কার্ট ড্রয়ার ---------- */
function cartItemsHtml(compact){
  if (!cart.length) return '<div class="empty-state"><div class="empty-icon">🛒</div><p>আপনার কার্ট খালি।</p><a class="btn btn-primary" href="#shop">শপিং শুরু করুন</a></div>';
  return cart.map((item, idx) => {
    const p = byId(item.productId); if (!p) return "";
    return '<div class="cart-item">' + imgTag(p, "cart-thumb") +
      '<div class="cart-item-info"><a href="#product/' + p.id + '">' + esc(p.name) + '</a>' +
      '<small>সাইজ: ' + esc(item.size) + ' • রং: ' + esc(item.color) + '</small>' +
      '<div class="qty-row"><button type="button" data-qty="-1" data-idx="' + idx + '" aria-label="কমান">−</button>' +
      '<span>' + bnNum(item.qty) + '</span>' +
      '<button type="button" data-qty="1" data-idx="' + idx + '" aria-label="বাড়ান">+</button>' +
      '<strong>' + money(p.price * item.qty) + '</strong></div></div>' +
      '<button type="button" class="remove-btn" data-remove="' + idx + '" aria-label="সরান">🗑</button></div>';
  }).join("");
}
function freeDeliveryBar(subtotal){
  const target = settings.freeDeliveryOver;
  if (subtotal >= target) return '<p class="free-ok">🎉 অভিনন্দন! আপনার ডেলিভারি সম্পূর্ণ ফ্রি।</p>';
  const pct = Math.min(100, Math.round(subtotal / target * 100));
  return '<div class="free-bar"><p>আর মাত্র <strong>' + money(target - subtotal) + '</strong> কিনলেই ফ্রি ডেলিভারি!</p>' +
    '<div class="bar"><span style="width:' + pct + '%"></span></div></div>';
}
function totalsHtml(zone){
  const sub = cartSubtotal(), disc = promoDiscount(sub);
  const del = cart.length ? deliveryCharge(zone || "inside", sub - disc) : 0;
  return '<div class="totals">' +
    '<div><span>সাবটোটাল</span><strong>' + money(sub) + '</strong></div>' +
    (disc ? '<div class="disc"><span>প্রোমো ছাড় (' + esc(appliedPromo.toUpperCase()) + ')</span><strong>−' + money(disc) + '</strong></div>' : "") +
    '<div><span>ডেলিভারি চার্জ' + (zone ? "" : " (আনুমানিক)") + '</span><strong>' + (del === 0 && cart.length ? "ফ্রি" : money(del)) + '</strong></div>' +
    '<div class="grand"><span>সর্বমোট</span><strong>' + money(sub - disc + del) + '</strong></div></div>';
}
function renderDrawer(){
  const body = $("#drawerBody"); if (!body) return;
  $("#drawerCount").textContent = cart.length ? "(" + bnNum(cartCountTotal()) + "টি)" : "";
  body.innerHTML = cartItemsHtml(true) + (cart.length ?
    freeDeliveryBar(cartSubtotal() - promoDiscount(cartSubtotal())) + totalsHtml() +
    '<a class="btn btn-primary btn-block" href="#checkout" data-close-drawer>চেকআউট করুন →</a>' +
    '<a class="btn btn-ghost btn-block" href="#cart" data-close-drawer>কার্ট দেখুন</a>' : "");
}
function openDrawer(){
  renderDrawer();
  $("#cartDrawer").classList.add("open"); $("#cartDrawer").setAttribute("aria-hidden", "false");
  $("#overlay").hidden = false; document.body.classList.add("no-scroll");
}
function closeDrawer(){
  $("#cartDrawer").classList.remove("open"); $("#cartDrawer").setAttribute("aria-hidden", "true");
  $("#overlay").hidden = true; document.body.classList.remove("no-scroll");
}

/* ---------- পণ্যের কার্ড ---------- */
function productCard(p){
  const off = p.oldPrice > p.price ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
  const wished = wishlist.includes(p.id);
  return '<article class="product-card">' +
    '<a class="card-media" href="#product/' + p.id + '">' + imgTag(p) +
    (p.badge ? '<span class="badge">' + esc(p.badge) + '</span>' : "") +
    (off ? '<span class="badge badge-off">−' + bnNum(off) + '%</span>' : "") +
    (p.stock <= 0 ? '<span class="badge badge-out">স্টক শেষ</span>' : p.stock <= 20 ? '<span class="badge badge-low">মাত্র ' + bnNum(p.stock) + 'টি বাকি</span>' : "") +
    '</a>' +
    '<button type="button" class="wish-btn' + (wished ? " active" : "") + '" data-wish="' + p.id + '" aria-label="উইশলিস্টে রাখুন">' + (wished ? "♥" : "♡") + '</button>' +
    '<div class="card-body"><small class="card-cat">' + esc(CATEGORY_BN[p.category] || p.category) + '</small>' +
    '<h3><a href="#product/' + p.id + '">' + esc(p.name) + '</a></h3>' +
    '<div class="rating"><span class="stars">' + stars(p.rating || 0) + '</span> ' + bnNum(p.rating || 0) + ' (' + bnNum(p.reviews || 0) + ' রিভিউ)</div>' +
    '<div class="price-row"><strong>' + money(p.price) + '</strong>' +
    (p.oldPrice > p.price ? '<del>' + money(p.oldPrice) + '</del>' : "") + '</div>' +
    '<div class="card-actions"><button type="button" class="btn btn-primary btn-sm" data-quick-add="' + p.id + '"' + (p.stock <= 0 ? " disabled" : "") + '>কার্টে যোগ করুন</button>' +
    '<a class="btn btn-ghost btn-sm" href="#product/' + p.id + '">বিস্তারিত</a></div></div></article>';
}
function bindCardActions(root){
  $$("[data-wish]", root).forEach((b) => b.addEventListener("click", () => toggleWishlist(b.dataset.wish)));
  $$("[data-quick-add]", root).forEach((b) => b.addEventListener("click", () => {
    const p = byId(b.dataset.quickAdd); if (!p) return;
    const size = p.sizes.includes("M") ? "M" : p.sizes[0];
    addToCart(p.id, size, p.colors[0] ? p.colors[0].name : "", 1); openDrawer();
  }));
}
function bindCartButtons(root){
  $$("[data-qty]", root).forEach((b) => b.addEventListener("click", () => {
    const idx = Number(b.dataset.idx); setCartQty(idx, cart[idx].qty + Number(b.dataset.qty));
  }));
  $$("[data-remove]", root).forEach((b) => b.addEventListener("click", () => { setCartQty(Number(b.dataset.remove), 0); toast("কার্ট থেকে সরানো হয়েছে।"); }));
  $$("[data-close-drawer]", root).forEach((a) => a.addEventListener("click", closeDrawer));
}

/* ---------- ভিউ: হোম ---------- */
function viewHome(){
  const featured = products.slice().sort((a, b) => (b.reviews || 0) - (a.reviews || 0)).slice(0, 4);
  const offers = products.filter((p) => p.oldPrice > p.price).slice(0, 4);
  return '<section class="hero"><div class="container hero-grid">' +
    '<div class="hero-copy"><p class="eyebrow">' + esc(settings.brandName) + ' • ' + esc(settings.tagline) + '</p>' +
    '<h1>' + esc(settings.heroHeading).replace(/\n/g, "<br />") + '</h1>' +
    '<p>' + esc(settings.heroSubtext) + '</p>' +
    '<div class="hero-cta"><a class="btn btn-primary btn-lg" href="#shop">এখনই কিনুন</a>' +
    '<a class="btn btn-outline btn-lg" href="#offer">অফার দেখুন 🔥</a></div>' +
    '<div class="trust-row"><span>💵 ক্যাশ অন ডেলিভারি</span><span>🚚 সারাদেশে ডেলিভারি</span><span>↩️ সহজ রিটার্ন</span><span>✅ প্রিমিয়াম কটন</span></div></div>' +
    '<div class="hero-media"><img src="assets/hero-models.png" alt="CottonKotha ওভারসাইজ টি-শার্ট পরা মডেল" onerror="this.classList.add(\'img-missing\')" /></div>' +
    '</div></section>' +
    '<section class="section container" id="categories"><div class="section-head"><h2>ক্যাটাগরি অনুযায়ী কিনুন</h2><a href="#shop">সব দেখুন →</a></div>' +
    '<div class="category-grid">' + CATEGORIES.map((c) =>
      '<button type="button" class="category-card" data-cat-card="' + esc(c) + '">' +
      '<img src="' + CATEGORY_IMG[c] + '" alt="' + esc(CATEGORY_BN[c]) + '" loading="lazy" onerror="this.classList.add(\'img-missing\')" />' +
      '<span>' + esc(CATEGORY_BN[c]) + '</span><small>' + bnNum(products.filter((p) => p.category === c).length) + 'টি পণ্য</small></button>').join("") +
    '</div></section>' +
    '<section class="section container"><div class="section-head"><h2>⭐ সবচেয়ে জনপ্রিয়</h2><a href="#shop">সব পণ্য →</a></div>' +
    '<div class="product-grid">' + featured.map(productCard).join("") + '</div></section>' +
    (promos.length ? '<section class="promo-band container"><div><h2>🎉 ' + esc(promos[0].code) + ' কোডে ' + bnNum(promos[0].percent) + '% ছাড়!</h2><p>চেকআউটে প্রোমো কোড ব্যবহার করুন। ' + money(settings.freeDeliveryOver) + '+ অর্ডারে ডেলিভারিও ফ্রি।</p></div>' +
    '<a class="btn btn-gold btn-lg" href="#offer">অফারের পণ্য দেখুন</a></section>' : "") +
    '<section class="section container"><div class="section-head"><h2>🔥 আজকের অফার</h2><a href="#offer">সব অফার →</a></div>' +
    '<div class="product-grid">' + offers.map(productCard).join("") + '</div></section>' +
    '<section class="section container about-band"><h2>কেন CottonKotha?</h2><div class="why-grid">' +
    '<div><span>🧵</span><h3>প্রিমিয়াম কটন</h3><p>নরম, আরামদায়ক ও টেকসই কাপড় — গরমেও স্বস্তি।</p></div>' +
    '<div><span>💵</span><h3>ক্যাশ অন ডেলিভারি</h3><p>পণ্য হাতে পেয়ে তারপর টাকা পরিশোধ করুন।</p></div>' +
    '<div><span>🚚</span><h3>দ্রুত ডেলিভারি</h3><p>ঢাকায় ২৪–৪৮ ঘণ্টা, সারাদেশে ২–৪ দিন।</p></div>' +
    '<div><span>↩️</span><h3>সহজ এক্সচেঞ্জ</h3><p>সাইজে সমস্যা হলে ৭ দিনের মধ্যে এক্সচেঞ্জ।</p></div>' +
    '</div></section>';
}
function bindHome(){
  $$("[data-cat-card]").forEach((b) => b.addEventListener("click", () => {
    shopState.category = b.dataset.catCard; shopState.onlyOffer = false; location.hash = "#shop";
  }));
  bindCardActions(document);
}

/* ---------- ভিউ: শপ ---------- */
function filteredProducts(){
  let list = products.slice();
  if (shopState.onlyOffer) list = list.filter((p) => p.oldPrice > p.price);
  if (shopState.category !== "all") list = list.filter((p) => p.category === shopState.category);
  if (shopState.size !== "all") list = list.filter((p) => (p.sizes || []).includes(shopState.size));
  list = list.filter((p) => p.price <= shopState.maxPrice);
  if (shopState.search){
    const q = shopState.search.toLowerCase();
    list = list.filter((p) => (p.name + " " + p.category + " " + (CATEGORY_BN[p.category] || "")).toLowerCase().includes(q));
  }
  const sorters = {
    popular: (a, b) => (b.reviews || 0) - (a.reviews || 0),
    "price-asc": (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price,
    newest: (a, b) => (b.created || 0) - (a.created || 0),
    rating: (a, b) => (b.rating || 0) - (a.rating || 0)
  };
  return list.sort(sorters[shopState.sort] || sorters.popular);
}
function viewShop(){
  const list = filteredProducts();
  const sizes = ["S", "M", "L", "XL", "XXL"];
  return '<section class="section container"><h1 class="page-title">' + (shopState.onlyOffer ? "🔥 অফারের পণ্য" : "🛍️ সব পণ্য") + '</h1>' +
  '<div class="shop-layout"><aside class="filters" aria-label="ফিল্টার">' +
    '<label>খুঁজুন<input type="search" id="fSearch" placeholder="পণ্যের নাম…" value="' + esc(shopState.search) + '" /></label>' +
    '<label>ক্যাটাগরি<select id="fCategory"><option value="all">সব ক্যাটাগরি</option>' +
      CATEGORIES.map((c) => '<option value="' + esc(c) + '"' + (shopState.category === c ? " selected" : "") + '>' + esc(CATEGORY_BN[c]) + '</option>').join("") + '</select></label>' +
    '<label>সাইজ<select id="fSize"><option value="all">সব সাইজ</option>' +
      sizes.map((s) => '<option' + (shopState.size === s ? " selected" : "") + '>' + s + '</option>').join("") + '</select></label>' +
    '<label>সর্বোচ্চ দাম: <strong id="fPriceVal">' + money(shopState.maxPrice) + '</strong>' +
      '<input type="range" id="fPrice" min="400" max="1000" step="50" value="' + shopState.maxPrice + '" /></label>' +
    '<label>সাজান<select id="fSort">' +
      [["popular","সবচেয়ে জনপ্রিয়"],["price-asc","দাম: কম → বেশি"],["price-desc","দাম: বেশি → কম"],["newest","নতুন আগে"],["rating","রেটিং অনুযায়ী"]]
        .map(([v, t]) => '<option value="' + v + '"' + (shopState.sort === v ? " selected" : "") + '>' + t + '</option>').join("") + '</select></label>' +
    '<button type="button" class="btn btn-ghost" id="fReset">ফিল্টার মুছুন</button>' +
  '</aside><div class="shop-main">' +
    '<p class="result-count">' + bnNum(list.length) + 'টি পণ্য পাওয়া গেছে</p>' +
    (list.length ? '<div class="product-grid">' + list.map(productCard).join("") + '</div>'
      : '<div class="empty-state"><div class="empty-icon">🔍</div><p>এই ফিল্টারে কোনো পণ্য পাওয়া যায়নি।</p><button type="button" class="btn btn-primary" id="fReset2">সব পণ্য দেখুন</button></div>') +
  '</div></div></section>';
}
function bindShop(){
  const rerender = () => { const pos = window.scrollY; render(); window.scrollTo(0, pos); const s = $("#fSearch"); if (s && document.activeElement !== s && shopState.search) { /* keep focus simple */ } };
  const search = $("#fSearch");
  if (search) search.addEventListener("input", () => { shopState.search = search.value.trim();
    const main = $(".shop-main"); const list = filteredProducts();
    if (main){ main.innerHTML = '<p class="result-count">' + bnNum(list.length) + 'টি পণ্য পাওয়া গেছে</p>' +
      (list.length ? '<div class="product-grid">' + list.map(productCard).join("") + '</div>' : '<div class="empty-state"><div class="empty-icon">🔍</div><p>কোনো পণ্য পাওয়া যায়নি।</p></div>');
      bindCardActions(main); } });
  const cat = $("#fCategory"); if (cat) cat.addEventListener("change", () => { shopState.category = cat.value; rerender(); });
  const size = $("#fSize"); if (size) size.addEventListener("change", () => { shopState.size = size.value; rerender(); });
  const price = $("#fPrice"); if (price) price.addEventListener("input", () => { shopState.maxPrice = Number(price.value); $("#fPriceVal").textContent = money(shopState.maxPrice); });
  if (price) price.addEventListener("change", rerender);
  const sort = $("#fSort"); if (sort) sort.addEventListener("change", () => { shopState.sort = sort.value; rerender(); });
  const reset = () => { Object.assign(shopState, { search:"", category:"all", size:"all", maxPrice:1000, sort:"popular", onlyOffer:false }); render(); };
  const r1 = $("#fReset"); if (r1) r1.addEventListener("click", reset);
  const r2 = $("#fReset2"); if (r2) r2.addEventListener("click", reset);
  bindCardActions(document);
}

/* ---------- ভিউ: পণ্যের বিস্তারিত ---------- */
function viewProduct(id){
  const p = byId(id);
  if (!p) return '<section class="section container"><div class="empty-state"><div class="empty-icon">😕</div><p>পণ্যটি পাওয়া যায়নি।</p><a class="btn btn-primary" href="#shop">শপে ফিরুন</a></div></section>';
  if (!detailState.color || !p.colors.some((c) => c.name === detailState.color)) detailState.color = p.colors[0] ? p.colors[0].name : "";
  const off = p.oldPrice > p.price ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
  const related = products.filter((x) => x.category === p.category && x.id !== p.id)
    .concat(products.filter((x) => x.category !== p.category)).slice(0, 4);
  const wished = wishlist.includes(p.id);
  return '<section class="section container"><p class="crumb"><a href="#home">হোম</a> › <a href="#shop">শপ</a> › ' + esc(p.name) + '</p>' +
  '<div class="detail-grid"><div class="detail-media">' + imgTag(p) +
    (off ? '<span class="badge badge-off big">−' + bnNum(off) + '% ছাড়</span>' : "") + '</div>' +
  '<div class="detail-info"><small class="card-cat">' + esc(CATEGORY_BN[p.category] || p.category) + '</small>' +
    '<h1>' + esc(p.name) + '</h1>' +
    '<div class="rating"><span class="stars">' + stars(p.rating || 0) + '</span> ' + bnNum(p.rating || 0) + ' • ' + bnNum(p.reviews || 0) + 'টি রিভিউ</div>' +
    '<div class="price-row big"><strong>' + money(p.price) + '</strong>' + (p.oldPrice > p.price ? '<del>' + money(p.oldPrice) + '</del><span class="save">সাশ্রয় ' + money(p.oldPrice - p.price) + '</span>' : "") + '</div>' +
    '<p class="stock-line">' + (p.stock > 20 ? '✅ স্টকে আছে' : p.stock > 0 ? '⚠️ মাত্র ' + bnNum(p.stock) + 'টি বাকি — তাড়াতাড়ি অর্ডার করুন!' : '❌ স্টক শেষ') + '</p>' +
    '<p>' + esc(p.desc) + '</p>' +
    '<div class="opt-group"><span class="opt-label">রং: <strong id="selColorName">' + esc(detailState.color) + '</strong></span><div class="swatches">' +
      p.colors.map((c) => '<button type="button" class="swatch' + (detailState.color === c.name ? " active" : "") + '" data-color="' + esc(c.name) + '" style="background:' + esc(c.value) + '" aria-label="রং ' + esc(c.name) + '" title="' + esc(c.name) + '"></button>').join("") + '</div></div>' +
    '<div class="opt-group"><span class="opt-label">সাইজ বেছে নিন <span class="req">*</span></span><div class="size-row">' +
      p.sizes.map((s) => '<button type="button" class="size-btn' + (detailState.size === s ? " active" : "") + '" data-size="' + s + '">' + s + '</button>').join("") +
      '</div><p class="field-error" id="sizeError" hidden>অনুগ্রহ করে একটি সাইজ বেছে নিন।</p>' +
      '<details class="size-chart"><summary>📏 সাইজ চার্ট দেখুন</summary><table><thead><tr><th>সাইজ</th><th>বুক (ইঞ্চি)</th><th>লম্বা (ইঞ্চি)</th></tr></thead><tbody>' +
      [["S","৩৮","২৭"],["M","৪০","২৮"],["L","৪২","২৯"],["XL","৪৪","৩০"],["XXL","৪৬","৩১"]].map((r) => '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>').join("") +
      '</tbody></table></details></div>' +
    '<div class="opt-group qty-group"><span class="opt-label">পরিমাণ</span><div class="qty-row big">' +
      '<button type="button" id="dQtyMinus" aria-label="কমান">−</button><span id="dQty">' + bnNum(detailState.qty) + '</span>' +
      '<button type="button" id="dQtyPlus" aria-label="বাড়ান">+</button></div></div>' +
    '<div class="detail-actions"><button type="button" class="btn btn-outline btn-lg" id="dAddCart"' + (p.stock <= 0 ? " disabled" : "") + '>🛒 কার্টে যোগ করুন</button>' +
    '<button type="button" class="btn btn-primary btn-lg" id="dBuyNow"' + (p.stock <= 0 ? " disabled" : "") + '>⚡ এখনই কিনুন</button>' +
    '<button type="button" class="btn btn-ghost btn-lg' + (wished ? " wished" : "") + '" data-wish="' + p.id + '">' + (wished ? "♥ উইশলিস্টে আছে" : "♡ উইশলিস্ট") + '</button></div>' +
    '<div class="detail-tabs"><h3>পণ্যের বিবরণ</h3><p>' + esc(p.details || "") + '</p>' +
    '<h3>ডেলিভারি ও রিটার্ন</h3><p>ঢাকার ভিতরে ডেলিভারি ' + money(settings.deliveryInsideDhaka) + ' (২৪–৪৮ ঘণ্টা), ঢাকার বাইরে ' + money(settings.deliveryOutsideDhaka) + ' (২–৪ দিন)। ' + money(settings.freeDeliveryOver) + '+ অর্ডারে ফ্রি ডেলিভারি। সাইজে সমস্যা হলে ৭ দিনের মধ্যে এক্সচেঞ্জ করা যাবে।</p></div>' +
  '</div></div>' +
  '<div class="section-head"><h2>আপনার আরও পছন্দ হতে পারে</h2></div>' +
  '<div class="product-grid">' + related.map(productCard).join("") + '</div></section>';
}
function bindProduct(id){
  const p = byId(id); if (!p) return;
  $$("[data-color]").forEach((b) => b.addEventListener("click", () => {
    detailState.color = b.dataset.color;
    $$("[data-color]").forEach((x) => x.classList.toggle("active", x === b));
    $("#selColorName").textContent = detailState.color;
  }));
  $$("[data-size]").forEach((b) => b.addEventListener("click", () => {
    detailState.size = b.dataset.size;
    $$("[data-size]").forEach((x) => x.classList.toggle("active", x === b));
    $("#sizeError").hidden = true;
  }));
  const q = $("#dQty");
  $("#dQtyMinus").addEventListener("click", () => { detailState.qty = Math.max(1, detailState.qty - 1); q.textContent = bnNum(detailState.qty); });
  $("#dQtyPlus").addEventListener("click", () => { detailState.qty = Math.min(10, detailState.qty + 1); q.textContent = bnNum(detailState.qty); });
  const ensureSize = () => {
    if (!detailState.size){ $("#sizeError").hidden = false; toast("আগে একটি সাইজ বেছে নিন।"); return false; }
    return true;
  };
  $("#dAddCart").addEventListener("click", () => { if (ensureSize()){ addToCart(p.id, detailState.size, detailState.color, detailState.qty); openDrawer(); } });
  $("#dBuyNow").addEventListener("click", () => { if (ensureSize()){ addToCart(p.id, detailState.size, detailState.color, detailState.qty); location.hash = "#checkout"; } });
  bindCardActions(document);
}

/* ---------- ভিউ: কার্ট পেজ ---------- */
function promoHtml(){
  return '<form class="promo-form" id="promoForm"><label for="promoInput">প্রোমো কোড</label><div>' +
    '<input id="promoInput" placeholder="যেমন: COTTON10" value="' + esc(appliedPromo) + '" />' +
    '<button class="btn btn-outline" type="submit">প্রয়োগ করুন</button></div>' +
    '<p class="field-error" id="promoError" hidden>এই প্রোমো কোডটি সঠিক নয়।</p></form>';
}
function bindPromo(onDone){
  const form = $("#promoForm"); if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const code = $("#promoInput").value.trim().toUpperCase();
    if (!code){ appliedPromo = ""; lsSet(LS.promo, ""); (onDone||render)(); return; }
    const promo = findPromo(code);
    if (promo && cartSubtotal() >= (promo.minOrder || 0)){
      appliedPromo = code; lsSet(LS.promo, code);
      toast("প্রোমো কোড প্রয়োগ হয়েছে — " + bnNum(promo.percent) + "% ছাড়! 🎉"); (onDone||render)();
    } else {
      const err = $("#promoError"); err.hidden = false;
      err.textContent = promo ? "এই কোডের জন্য সর্বনিম্ন অর্ডার " + money(promo.minOrder) + " হতে হবে।" : "এই প্রোমো কোডটি সঠিক নয়।";
    }
  });
}
function viewCart(){
  if (!cart.length) return '<section class="section container"><h1 class="page-title">🛒 আপনার কার্ট</h1>' +
    '<div class="empty-state"><div class="empty-icon">🛒</div><p>কার্ট খালি। পছন্দের টি-শার্ট বেছে নিন!</p><a class="btn btn-primary" href="#shop">শপে যান</a></div></section>';
  return '<section class="section container"><h1 class="page-title">🛒 আপনার কার্ট</h1><div class="cart-layout">' +
    '<div class="cart-list">' + cartItemsHtml() + '<a class="btn btn-ghost" href="#shop">← আরও শপিং করুন</a></div>' +
    '<aside class="summary-card"><h2>অর্ডার সামারি</h2>' + freeDeliveryBar(cartSubtotal() - promoDiscount(cartSubtotal())) +
    promoHtml() + totalsHtml() +
    '<a class="btn btn-primary btn-block btn-lg" href="#checkout">চেকআউট করুন →</a>' +
    '<p class="muted">💵 ক্যাশ অন ডেলিভারি আছে — পণ্য হাতে পেয়ে টাকা দিন।</p></aside>' +
    '</div></section>';
}
function bindCartPage(){ bindCartButtons(document); bindPromo(); }

/* ---------- ভিউ: চেকআউট ---------- */
function viewCheckout(){
  if (!cart.length) return '<section class="section container"><h1 class="page-title">চেকআউট</h1>' +
    '<div class="empty-state"><div class="empty-icon">🛒</div><p>কার্ট খালি থাকায় চেকআউট করা যাচ্ছে না।</p><a class="btn btn-primary" href="#shop">শপে যান</a></div></section>';
  const bkashReady = !isPlaceholder(settings.bkashNumber);
  return '<section class="section container"><h1 class="page-title">🧾 চেকআউট</h1>' +
  '<form id="checkoutForm" novalidate><div class="checkout-layout"><div class="form-card">' +
    '<h2>ডেলিভারির তথ্য</h2>' +
    '<label>আপনার নাম <span class="req">*</span><input name="name" required placeholder="যেমন: মোঃ রাহিম উদ্দিন" autocomplete="name" /></label>' +
    '<label>মোবাইল নম্বর <span class="req">*</span><input name="phone" required placeholder="01XXXXXXXXX" inputmode="tel" autocomplete="tel" /></label>' +
    '<p class="field-error" id="phoneError" hidden>সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (01 দিয়ে শুরু)।</p>' +
    '<div class="form-row"><label>জেলা <span class="req">*</span><input name="district" required placeholder="যেমন: ঢাকা" /></label>' +
    '<label>এলাকা / থানা<input name="area" placeholder="যেমন: মিরপুর" /></label></div>' +
    '<label>সম্পূর্ণ ঠিকানা <span class="req">*</span><textarea name="address" required rows="2" placeholder="বাসা/হোল্ডিং, রোড, এলাকা…"></textarea></label>' +
    '<label>অর্ডার নোট (ঐচ্ছিক)<input name="note" placeholder="বিশেষ কোনো নির্দেশনা থাকলে লিখুন" /></label>' +
    '<h2>ডেলিভারি এলাকা</h2><div class="radio-cards">' +
      '<label class="radio-card"><input type="radio" name="zone" value="inside" checked /> <span><strong>ঢাকার ভিতরে</strong><small>চার্জ ' + money(settings.deliveryInsideDhaka) + ' • ২৪–৪৮ ঘণ্টা</small></span></label>' +
      '<label class="radio-card"><input type="radio" name="zone" value="outside" /> <span><strong>ঢাকার বাইরে</strong><small>চার্জ ' + money(settings.deliveryOutsideDhaka) + ' • ২–৪ দিন</small></span></label>' +
    '</div>' +
    '<h2>পেমেন্ট পদ্ধতি</h2><div class="radio-cards">' +
      '<label class="radio-card"><input type="radio" name="payment" value="cod" checked /> <span><strong>💵 ক্যাশ অন ডেলিভারি</strong><small>পণ্য হাতে পেয়ে টাকা পরিশোধ করুন</small></span></label>' +
      '<label class="radio-card"><input type="radio" name="payment" value="bkash" /> <span><strong>📱 বিকাশ (ম্যানুয়াল)</strong><small>আগে পেমেন্ট করে TrxID দিন</small></span></label>' +
    '</div>' +
    '<div id="bkashBox" hidden>' + (bkashReady
      ? '<p class="bkash-info">বিকাশ নম্বর (Send Money): <strong>' + esc(settings.bkashNumber) + '</strong><br />মোট টাকা পাঠিয়ে নিচে Transaction ID লিখুন।</p>'
      : '<p class="bkash-info warn">⚠️ বিকাশ নম্বর এখনো সেট করা হয়নি। আপাতত ক্যাশ অন ডেলিভারি বেছে নিন।</p>') +
      '<label>বিকাশ Transaction ID <span class="req">*</span><input name="trxId" placeholder="যেমন: 9HX7K2LMNP" /></label>' +
      '<p class="field-error" id="trxError" hidden>বিকাশ পেমেন্টের Transaction ID দিন।</p></div>' +
  '</div>' +
  '<aside class="summary-card"><h2>অর্ডার সামারি</h2><div class="summary-items">' +
    cart.map((i) => { const p = byId(i.productId); return p ? '<div class="summary-item"><span>' + esc(p.name) + ' <small>(' + esc(i.size) + ', ' + esc(i.color) + ') × ' + bnNum(i.qty) + '</small></span><strong>' + money(p.price * i.qty) + '</strong></div>' : ""; }).join("") +
    '</div>' + promoHtml() + '<div id="checkoutTotals">' + totalsHtml("inside") + '</div>' +
    '<button type="submit" class="btn btn-primary btn-block btn-lg">✅ অর্ডার কনফার্ম করুন</button>' +
    '<p class="muted">অর্ডার করলেই আমরা কল করে কনফার্ম করব।</p></aside>' +
  '</div></form></section>';
}
function bindCheckout(){
  const form = $("#checkoutForm"); if (!form) return;
  const refreshTotals = () => {
    const zone = form.querySelector("[name=zone]:checked").value;
    $("#checkoutTotals").innerHTML = totalsHtml(zone);
  };
  bindPromo(refreshTotals);
  $$("[name=zone]", form).forEach((r) => r.addEventListener("change", refreshTotals));
  $$("[name=payment]", form).forEach((r) => r.addEventListener("change", () => {
    $("#bkashBox").hidden = form.querySelector("[name=payment]:checked").value !== "bkash";
  }));
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const name = String(fd.get("name") || "").trim();
    const phone = String(fd.get("phone") || "").replace(/[\s-]/g, "");
    const district = String(fd.get("district") || "").trim();
    const address = String(fd.get("address") || "").trim();
    const payment = String(fd.get("payment") || "cod");
    const trxId = String(fd.get("trxId") || "").trim();
    let ok = true;
    if (!name || !district || !address){ toast("নাম, জেলা ও ঠিকানা অবশ্যই দিতে হবে।"); ok = false; }
    const phoneOk = /^01[3-9]\d{8}$/.test(phone);
    $("#phoneError").hidden = phoneOk; if (!phoneOk) ok = false;
    if (payment === "bkash"){
      const trxOk = trxId.length >= 6 && !isPlaceholder(settings.bkashNumber);
      $("#trxError").hidden = trxOk; if (!trxOk){ ok = false; toast("বিকাশ Transaction ID দিন, অথবা ক্যাশ অন ডেলিভারি বেছে নিন।"); }
    }
    if (!ok) return;
    const zone = String(fd.get("zone") || "inside");
    const sub = cartSubtotal(), disc = promoDiscount(sub);
    const del = deliveryCharge(zone, sub - disc);
    const now = new Date();
    const order = {
      id: "CK-" + now.getFullYear() + String(now.getMonth() + 1).padStart(2, "0") + String(now.getDate()).padStart(2, "0") +
          "-" + Math.floor(1000 + Math.random() * 9000),
      date: now.toISOString(), status: ORDER_STATUSES[0],
      customer: { name, phone, district, area: String(fd.get("area") || "").trim(), address, note: String(fd.get("note") || "").trim() },
      zone, payment, trxId: payment === "bkash" ? trxId : "",
      items: cart.map((i) => { const p = byId(i.productId); return { productId: i.productId, name: p ? p.name : i.productId, size: i.size, color: i.color, qty: i.qty, price: p ? p.price : 0 }; }),
      subtotal: sub, discount: disc, promo: appliedPromo || "", delivery: del, total: sub - disc + del
    };
    orders.unshift(order); lsSet(LS.orders, orders);
    cart = []; appliedPromo = ""; lsSet(LS.promo, ""); saveCart(); renderDrawer();
    location.hash = "#order/" + order.id;
  });
}

/* ---------- অর্ডার: কনফার্মেশন / তালিকা / ট্র্যাক ---------- */
function orderText(o){
  const lines = ["আসসালামু আলাইকুম! আমি CottonKotha থেকে অর্ডার করতে চাই।", "অর্ডার নম্বর: " + o.id, ""];
  o.items.forEach((i) => lines.push("• " + i.name + " (" + i.size + ", " + i.color + ") × " + i.qty + " = ৳" + (i.price * i.qty)));
  lines.push("", "সাবটোটাল: ৳" + o.subtotal);
  if (o.discount) lines.push("ছাড়: −৳" + o.discount);
  lines.push("ডেলিভারি: " + (o.delivery === 0 ? "ফ্রি" : "৳" + o.delivery), "সর্বমোট: ৳" + o.total, "",
    "নাম: " + o.customer.name, "মোবাইল: " + o.customer.phone,
    "ঠিকানা: " + o.customer.address + (o.customer.area ? ", " + o.customer.area : "") + ", " + o.customer.district,
    "পেমেন্ট: " + (o.payment === "bkash" ? "বিকাশ (TrxID: " + o.trxId + ")" : "ক্যাশ অন ডেলিভারি"));
  if (o.customer.note) lines.push("নোট: " + o.customer.note);
  return lines.join("\n");
}
function statusSteps(o){
  const idx = Math.max(0, ORDER_STATUSES.indexOf(o.status));
  return '<ol class="status-steps">' + ORDER_STATUSES.map((s, i) =>
    '<li class="' + (i <= idx ? "done" : "") + '"><span>' + (i < idx ? "✓" : bnNum(i + 1)) + '</span>' + s + '</li>').join("") + '</ol>';
}
function orderCard(o, detailed){
  const d = new Date(o.date);
  return '<article class="order-card"><div class="order-head"><strong>' + esc(o.id) + '</strong>' +
    '<span class="status-pill">' + esc(o.status) + '</span></div>' +
    '<small>' + bnNum(d.toLocaleDateString("en-GB")) + ' • ' + esc(o.customer.name) + ' • ' + esc(o.customer.phone) + '</small>' +
    '<ul class="order-items">' + o.items.map((i) => '<li>' + esc(i.name) + ' <small>(' + esc(i.size) + ', ' + esc(i.color) + ') × ' + bnNum(i.qty) + '</small><strong>' + money(i.price * i.qty) + '</strong></li>').join("") + '</ul>' +
    '<div class="totals"><div><span>সাবটোটাল</span><strong>' + money(o.subtotal) + '</strong></div>' +
    (o.discount ? '<div class="disc"><span>ছাড়</span><strong>−' + money(o.discount) + '</strong></div>' : "") +
    '<div><span>ডেলিভারি</span><strong>' + (o.delivery === 0 ? "ফ্রি" : money(o.delivery)) + '</strong></div>' +
    '<div class="grand"><span>সর্বমোট (' + (o.payment === "bkash" ? "বিকাশ" : "ক্যাশ অন ডেলিভারি") + ')</span><strong>' + money(o.total) + '</strong></div></div>' +
    (detailed ? '<p class="muted">ডেলিভারির ঠিকানা: ' + esc(o.customer.address) + (o.customer.area ? ", " + esc(o.customer.area) : "") + ', ' + esc(o.customer.district) + '</p>' + statusSteps(o) : "") +
    '</article>';
}
function viewOrderConfirm(id){
  const o = orders.find((x) => x.id === id);
  if (!o) return '<section class="section container"><div class="empty-state"><div class="empty-icon">😕</div><p>অর্ডারটি পাওয়া যায়নি।</p><a class="btn btn-primary" href="#shop">শপে যান</a></div></section>';
  const waReady = !isPlaceholder(settings.whatsappNumber);
  return '<section class="section container narrow"><div class="confirm-hero"><div class="confirm-icon">🎉</div>' +
    '<h1>ধন্যবাদ! আপনার অর্ডার গৃহীত হয়েছে</h1><p>অর্ডার নম্বর: <strong>' + esc(o.id) + '</strong><br />আমরা শীঘ্রই ' + esc(o.customer.phone) + ' নম্বরে কল করে কনফার্ম করব।</p></div>' +
    orderCard(o, true) +
    (waReady
      ? '<a class="btn btn-whatsapp btn-block btn-lg" target="_blank" rel="noopener" href="https://wa.me/' + esc(settings.whatsappNumber) + '?text=' + encodeURIComponent(orderText(o)) + '">💬 WhatsApp-এ অর্ডারটি পাঠান (দ্রুত কনফার্মের জন্য)</a>'
      : '<div class="notice-warn">⚠️ <strong>দোকান মালিকের জন্য:</strong> WhatsApp নম্বর এখনো সেট করা হয়নি, তাই অর্ডারটি WhatsApp-এ পাঠানো যাচ্ছে না। script.js-এর STORE_CONFIG-এ whatsappNumber বসান। ক্রেতা হিসেবে আপনি নিচের বাটনে অর্ডারের বিবরণ কপি করে রাখতে পারেন।</div>' +
        '<button type="button" class="btn btn-outline btn-block" id="copyOrderBtn">📋 অর্ডারের বিবরণ কপি করুন</button>') +
    '<div class="confirm-actions"><a class="btn btn-ghost" href="#track">📦 অর্ডার ট্র্যাক করুন</a><a class="btn btn-primary" href="#shop">আরও শপিং করুন</a></div></section>';
}
function bindOrderConfirm(id){
  const btn = $("#copyOrderBtn"); const o = orders.find((x) => x.id === id);
  if (btn && o) btn.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(orderText(o)); toast("অর্ডারের বিবরণ কপি হয়েছে ✅"); }
    catch (e) { toast("কপি করা যায়নি — স্ক্রিনশট নিয়ে রাখুন।"); }
  });
}
function viewOrders(){
  return '<section class="section container narrow"><h1 class="page-title">🧾 আমার অর্ডার</h1>' +
    (orders.length ? orders.map((o) => orderCard(o, true)).join("")
      : '<div class="empty-state"><div class="empty-icon">🧾</div><p>এখনো কোনো অর্ডার করেননি।</p><a class="btn btn-primary" href="#shop">শপিং শুরু করুন</a></div>') +
    '</section>';
}
function viewTrack(){
  return '<section class="section container narrow"><h1 class="page-title">📦 অর্ডার ট্র্যাক করুন</h1>' +
    '<form id="trackForm" class="track-form"><label>অর্ডার নম্বর<input id="trackInput" placeholder="যেমন: CK-20261229-1234" required /></label>' +
    '<button class="btn btn-primary" type="submit">ট্র্যাক করুন</button></form><div id="trackResult"></div></section>';
}
function bindTrack(){
  const form = $("#trackForm"); if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = $("#trackInput").value.trim().toUpperCase();
    const o = orders.find((x) => x.id.toUpperCase() === q);
    $("#trackResult").innerHTML = o ? orderCard(o, true)
      : '<div class="empty-state"><div class="empty-icon">🔍</div><p>এই নম্বরে কোনো অর্ডার পাওয়া যায়নি। নম্বরটি ঠিকমতো লিখেছেন কি না দেখুন।</p></div>';
  });
}
function viewWishlist(){
  const list = wishlist.map(byId).filter(Boolean);
  return '<section class="section container"><h1 class="page-title">♡ আমার উইশলিস্ট</h1>' +
    (list.length ? '<div class="product-grid">' + list.map(productCard).join("") + '</div>'
      : '<div class="empty-state"><div class="empty-icon">♡</div><p>উইশলিস্ট খালি। পছন্দের পণ্যে ♡ চাপুন!</p><a class="btn btn-primary" href="#shop">শপে যান</a></div>') +
    '</section>';
}

/* ---------- আমাদের কথা ও নীতিমালা ---------- */
function viewAbout(){
  return '<section class="section container narrow"><h1 class="page-title">আমাদের কথা</h1>' +
  '<div class="prose"><p>' + esc(content.about) + '</p>' +
  '<p><a class="btn btn-primary" href="#shop">কালেকশন দেখুন</a></p></div></section>';
}
const POLICY_TITLES = { delivery:"🚚 ডেলিভারি নীতি", return:"↩️ রিটার্ন ও এক্সচেঞ্জ", privacy:"🔒 প্রাইভেসি পলিসি" };
function viewPolicy(key){
  const k = POLICY_TITLES[key] ? key : "delivery";
  return '<section class="section container narrow"><h1 class="page-title">' + POLICY_TITLES[k] + '</h1>' +
    '<div class="prose"><p>' + esc(content[k]) + '</p></div></section>';
}

/* ---------- অ্যাডমিন ---------- */
function saveProducts(){ lsSet(LS.products, products); }
function colorsToText(colors){ return (colors || []).map((c) => c.name + ":" + c.value).join(", "); }
function textToColors(text){
  const list = String(text || "").split(",").map((part) => {
    const i = part.lastIndexOf(":");
    if (i < 0) return null;
    const name = part.slice(0, i).trim(), value = part.slice(i + 1).trim();
    return name && value ? { name, value } : null;
  }).filter(Boolean);
  return list.length ? list : [{ name: "Deep Teal", value: "#175058" }, { name: "Ivory", value: "#F4EFE5" }];
}
function viewAdmin(){
  const s = settings;
  const field = (label, name, value, attrs) =>
    '<label>' + label + '<input name="' + name + '" value="' + esc(value) + '" ' + (attrs || "") + ' /></label>';
  return '<section class="section container"><h1 class="page-title">🛠️ অ্যাডমিন প্যানেল</h1>' +
  '<div class="notice-warn">ℹ️ <strong>গুরুত্বপূর্ণ:</strong> এখানকার সব পরিবর্তন <strong>শুধু এই ব্রাউজারেই</strong> সেভ হয় (স্ট্যাটিক সাইট, এখনো ব্যাকএন্ড নেই) — সব ভিজিটরের কাছে অটোমেটিক প্রকাশ হয় না। ব্যাকআপ বা অন্য ডিভাইসে নিতে নিচের <strong>এক্সপোর্ট JSON</strong> ব্যবহার করুন; স্থায়ীভাবে সবার জন্য বদলাতে script.js আপডেট করে GitHub-এ আপলোড করতে হবে।</div>' +

  '<div class="admin-section"><h2>🏪 দোকানের সেটিংস</h2><form id="adminSettingsForm" class="form-card">' +
    '<div class="form-row">' + field("দোকানের নাম", "brandName", s.brandName) + field("ট্যাগলাইন", "tagline", s.tagline) + '</div>' +
    '<label>হিরো হেডিং (নতুন লাইনের জন্য Enter)<textarea name="heroHeading" rows="2">' + esc(s.heroHeading) + '</textarea></label>' +
    '<label>হিরো সাবটেক্সট<textarea name="heroSubtext" rows="2">' + esc(s.heroSubtext) + '</textarea></label>' +
    field("উপরে ঘোষণা বার (announcement)", "announcement", s.announcement) +
    '<div class="form-row">' + field("WhatsApp নম্বর (8801…)", "whatsappNumber", s.whatsappNumber) + field("বিকাশ নম্বর (01…)", "bkashNumber", s.bkashNumber) + '</div>' +
    '<div class="form-row">' + field("যোগাযোগের ফোন", "contactPhone", s.contactPhone) + field("ইমেইল", "contactEmail", s.contactEmail, 'type="email"') + '</div>' +
    '<div class="form-row">' + field("দোকানের ঠিকানা", "shopAddress", s.shopAddress) + field("Facebook পেজের লিংক", "facebookUrl", s.facebookUrl) + '</div>' +
    '<div class="form-row">' +
      '<label>ডেলিভারি চার্জ — ঢাকার ভিতরে (৳)<input name="deliveryInsideDhaka" type="number" min="0" value="' + s.deliveryInsideDhaka + '" /></label>' +
      '<label>ডেলিভারি চার্জ — ঢাকার বাইরে (৳)<input name="deliveryOutsideDhaka" type="number" min="0" value="' + s.deliveryOutsideDhaka + '" /></label></div>' +
    '<div class="form-row">' +
      '<label>ফ্রি ডেলিভারি — এই টাকার বেশি অর্ডারে<input name="freeDeliveryOver" type="number" min="0" value="' + s.freeDeliveryOver + '" /></label>' +
      field("মুদ্রার চিহ্ন", "currencySymbol", s.currencySymbol) + '</div>' +
    '<button class="btn btn-primary" type="submit">💾 সেটিংস সেভ করুন</button></form></div>' +

  '<div class="admin-section"><h2>🎟️ প্রোমো কোড</h2><div id="promoList">' +
    (promos.length ? promos.map((p, i) =>
      '<div class="promo-row"><label>কোড<input data-promo-code="' + i + '" value="' + esc(p.code) + '" /></label>' +
      '<label>ছাড় (%)<input data-promo-percent="' + i + '" type="number" min="1" max="90" value="' + p.percent + '" /></label>' +
      '<label>সর্বনিম্ন অর্ডার (৳)<input data-promo-min="' + i + '" type="number" min="0" value="' + (p.minOrder || 0) + '" /></label>' +
      '<button type="button" class="btn btn-outline btn-sm" data-promo-save="' + i + '">সেভ</button>' +
      '<button type="button" class="btn btn-danger btn-sm" data-promo-delete="' + i + '">মুছুন</button></div>').join("")
      : '<p class="muted">কোনো প্রোমো কোড নেই।</p>') +
    '</div><form id="promoAddForm" class="promo-row">' +
      '<label>নতুন কোড<input name="code" required placeholder="যেমন: EID20" /></label>' +
      '<label>ছাড় (%)<input name="percent" type="number" min="1" max="90" required /></label>' +
      '<label>সর্বনিম্ন অর্ডার (৳)<input name="minOrder" type="number" min="0" value="0" /></label>' +
      '<button class="btn btn-primary btn-sm" type="submit">➕ যোগ করুন</button></form></div>' +

  '<div class="admin-section"><h2>👕 পণ্য ব্যবস্থাপনা</h2><div class="admin-grid">' +
  '<div class="form-card"><h3 id="adminFormTitle">নতুন পণ্য যোগ করুন</h3>' +
  '<form id="adminProductForm"><input type="hidden" name="id" />' +
    '<label>পণ্যের নাম *<input name="name" required placeholder="যেমন: Premium Polo Tee" /></label>' +
    '<div class="form-row"><label>দাম (৳) *<input name="price" type="number" min="1" required /></label>' +
    '<label>আগের দাম (৳)<input name="oldPrice" type="number" min="0" placeholder="ছাড় না থাকলে খালি" /></label></div>' +
    '<div class="form-row"><label>ক্যাটাগরি<select name="category">' + CATEGORIES.map((c) => '<option value="' + esc(c) + '">' + esc(CATEGORY_BN[c]) + '</option>').join("") + '</select></label>' +
    '<label>স্টক (পরিমাণ)<input name="stock" type="number" min="0" value="20" /></label></div>' +
    '<div class="form-row"><label>রেটিং (০–৫)<input name="rating" type="number" min="0" max="5" step="0.1" value="5" /></label>' +
    '<label>রিভিউ সংখ্যা<input name="reviews" type="number" min="0" value="0" /></label></div>' +
    '<label>ছবির পাথ / URL<input name="image" placeholder="assets/products/oversized-tee.svg" /></label>' +
    '<label>অথবা ডিভাইস থেকে ছবি আপলোড<input type="file" id="adminImageFile" accept="image/*" />' +
    '<span class="file-note">ছবি ব্রাউজারেই সেভ হবে — ছোট ছবি (৫০০KB-এর নিচে) ব্যবহার করুন, বড় ছবিতে স্টোরেজ ভরে যেতে পারে।</span></label>' +
    '<div class="form-row"><label>সাইজ (কমা দিয়ে)<input name="sizes" value="S,M,L,XL" /></label>' +
    '<label>ব্যাজ<input name="badge" placeholder="New / Popular…" /></label></div>' +
    '<label>রং (নাম:#হেক্স, কমা দিয়ে)<input name="colors" value="Deep Teal:#175058, Ivory:#F4EFE5" /></label>' +
    '<label>বিবরণ<textarea name="desc" rows="2" placeholder="পণ্য সম্পর্কে বাংলায় লিখুন"></textarea></label>' +
    '<label>কাপড় / বিস্তারিত তথ্য<textarea name="details" rows="2" placeholder="যেমন: ১০০% কটন, ২০০ GSM…"></textarea></label>' +
    '<button class="btn btn-primary btn-block" type="submit">💾 পণ্য সেভ করুন</button>' +
    '<button class="btn btn-ghost btn-block" type="button" id="adminFormReset">ফর্ম খালি করুন</button></form></div>' +
  '<div><h3>পণ্যের তালিকা (' + bnNum(products.length) + 'টি)</h3><div class="admin-list">' +
    products.map((p) => '<div class="admin-row">' + imgTag(p, "cart-thumb") + '<div><strong>' + esc(p.name) + '</strong><small>' + money(p.price) + ' • স্টক ' + bnNum(p.stock) + (p.stock <= 0 ? " (স্টক শেষ)" : "") + ' • ' + esc(CATEGORY_BN[p.category] || p.category) + '</small></div>' +
      '<button type="button" class="btn btn-ghost btn-sm" data-edit="' + p.id + '">এডিট</button>' +
      '<button type="button" class="btn btn-danger btn-sm" data-delete="' + p.id + '">মুছুন</button></div>').join("") +
  '</div></div></div></div>' +

  '<div class="admin-section"><h2>📄 নীতিমালা ও কনটেন্ট</h2><form id="adminContentForm" class="form-card">' +
    '<label>আমাদের কথা (About)<textarea name="about" rows="5">' + esc(content.about) + '</textarea></label>' +
    '<label>ডেলিভারি নীতি<textarea name="delivery" rows="5">' + esc(content.delivery) + '</textarea></label>' +
    '<label>রিটার্ন ও এক্সচেঞ্জ নীতি<textarea name="return" rows="5">' + esc(content.return) + '</textarea></label>' +
    '<label>প্রাইভেসি পলিসি<textarea name="privacy" rows="5">' + esc(content.privacy) + '</textarea></label>' +
    '<p class="file-note">সাধারণ টেক্সট লিখুন — নতুন প্যারাগ্রাফের জন্য ফাঁকা লাইন দিন।</p>' +
    '<button class="btn btn-primary" type="submit">💾 কনটেন্ট সেভ করুন</button></form></div>' +

  '<div class="admin-section"><h2>🧾 অর্ডারসমূহ (' + bnNum(orders.length) + 'টি)</h2>' +
    (orders.length ? '<div class="admin-list">' + orders.map((o) => '<div class="admin-row"><div><strong>' + esc(o.id) + '</strong><small>' + esc(o.customer.name) + ' • ' + esc(o.customer.phone) + ' • ' + money(o.total) + ' • ' + (o.payment === "bkash" ? "বিকাশ" : "COD") + '</small></div>' +
      '<select data-order-status="' + esc(o.id) + '" aria-label="অর্ডারের অবস্থা">' +
      ORDER_STATUSES.map((st) => '<option' + (o.status === st ? " selected" : "") + '>' + st + '</option>').join("") + '</select></div>').join("") + '</div>'
      : '<p class="muted">এই ব্রাউজারে এখনো কোনো অর্ডার নেই।</p>') + '</div>' +

  '<div class="admin-section"><h2>💾 ব্যাকআপ ও রিসেট</h2><div class="form-card">' +
    '<button class="btn btn-outline btn-block" id="exportBtn" type="button">⬇️ সবকিছু এক্সপোর্ট করুন (সেটিংস + পণ্য + প্রোমো + কনটেন্ট + অর্ডার) JSON</button>' +
    '<label>JSON ব্যাকআপ ইমপোর্ট করুন<input type="file" id="importFile" accept="application/json,.json" /></label>' +
    '<button class="btn btn-danger btn-block" id="resetAllBtn" type="button">↺ সবকিছু ডিফল্টে রিসেট করুন</button>' +
  '</div></div></section>';
}
function bindAdmin(){
  /* সেটিংস */
  const sForm = $("#adminSettingsForm");
  if (sForm) sForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(sForm);
    ["brandName","tagline","heroHeading","heroSubtext","announcement","whatsappNumber","bkashNumber",
     "contactPhone","contactEmail","shopAddress","facebookUrl","currencySymbol"]
      .forEach((k) => { settings[k] = String(fd.get(k) || "").trim(); });
    ["deliveryInsideDhaka","deliveryOutsideDhaka","freeDeliveryOver"]
      .forEach((k) => { settings[k] = Math.max(0, Number(fd.get(k)) || 0); });
    lsSet(LS.settings, settings); applySettings(); renderDrawer();
    toast("সেটিংস সেভ হয়েছে — সারা সাইটে প্রয়োগ হয়েছে ✅");
  });
  /* প্রোমো */
  const savePromos = () => lsSet(LS.promos, promos);
  $$("[data-promo-save]").forEach((b) => b.addEventListener("click", () => {
    const i = Number(b.dataset.promoSave);
    const code = $('[data-promo-code="' + i + '"]').value.trim().toUpperCase();
    const percent = Number($('[data-promo-percent="' + i + '"]').value);
    const minOrder = Number($('[data-promo-min="' + i + '"]').value) || 0;
    if (!code || !(percent > 0 && percent <= 90)){ toast("সঠিক কোড ও ছাড়ের % দিন।"); return; }
    promos[i] = { code, percent, minOrder }; savePromos(); toast("প্রোমো কোড আপডেট হয়েছে ✅"); render();
  }));
  $$("[data-promo-delete]").forEach((b) => b.addEventListener("click", () => {
    const p = promos[Number(b.dataset.promoDelete)];
    if (p && confirm('"' + p.code + '" প্রোমো কোডটি মুছে ফেলবেন?')){
      promos.splice(Number(b.dataset.promoDelete), 1); savePromos(); toast("প্রোমো কোড মুছে ফেলা হয়েছে।"); render();
    }
  }));
  const pForm = $("#promoAddForm");
  if (pForm) pForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(pForm);
    const code = String(fd.get("code") || "").trim().toUpperCase();
    const percent = Number(fd.get("percent"));
    if (!code || !(percent > 0 && percent <= 90)){ toast("সঠিক কোড ও ছাড়ের % দিন।"); return; }
    if (findPromo(code)){ toast("এই কোডটি আগেই আছে।"); return; }
    promos.push({ code, percent, minOrder: Number(fd.get("minOrder")) || 0 });
    savePromos(); toast("নতুন প্রোমো কোড যোগ হয়েছে 🎟️"); render();
  });
  /* পণ্য */
  const form = $("#adminProductForm");
  const imgFile = $("#adminImageFile");
  if (imgFile) imgFile.addEventListener("change", () => {
    const file = imgFile.files[0]; if (!file) return;
    if (file.size > 700 * 1024) toast("⚠️ ছবিটি বড় (" + Math.round(file.size / 1024) + "KB) — ব্রাউজার স্টোরেজ ভরে যেতে পারে। ছোট ছবি ভালো।");
    const reader = new FileReader();
    reader.onload = () => { form.image.value = reader.result; toast("ছবি লোড হয়েছে — এখন পণ্য সেভ করুন।"); };
    reader.readAsDataURL(file);
  });
  if (form) form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const name = String(fd.get("name") || "").trim();
    const price = Number(fd.get("price"));
    if (!name || !(price > 0)){ toast("নাম ও সঠিক দাম দিন।"); return; }
    const existingId = String(fd.get("id") || "");
    const data = {
      name, price, oldPrice: Number(fd.get("oldPrice")) || 0,
      category: String(fd.get("category")), stock: Number(fd.get("stock")) || 0,
      rating: Math.min(5, Math.max(0, Number(fd.get("rating")) || 0)),
      reviews: Number(fd.get("reviews")) || 0,
      image: String(fd.get("image") || "").trim() || "assets/products/oversized-tee.svg",
      sizes: String(fd.get("sizes") || "M").split(",").map((x) => x.trim().toUpperCase()).filter(Boolean),
      badge: String(fd.get("badge") || "").trim(),
      colors: textToColors(fd.get("colors")),
      desc: String(fd.get("desc") || "").trim(),
      details: String(fd.get("details") || "").trim()
    };
    if (existingId){
      const p = byId(existingId); if (p) Object.assign(p, data);
      toast("পণ্য আপডেট হয়েছে ✅");
    } else {
      products.unshift(Object.assign({
        id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + "-" + Date.now().toString(36),
        created: Date.now()
      }, data));
      toast("নতুন পণ্য যোগ হয়েছে ✅");
    }
    saveProducts(); render();
  });
  const resetFormBtn = $("#adminFormReset");
  if (resetFormBtn) resetFormBtn.addEventListener("click", () => { form.reset(); form.id.value = ""; $("#adminFormTitle").textContent = "নতুন পণ্য যোগ করুন"; });
  $$("[data-edit]").forEach((b) => b.addEventListener("click", () => {
    const p = byId(b.dataset.edit); if (!p || !form) return;
    form.id.value = p.id; form.name.value = p.name; form.price.value = p.price;
    form.oldPrice.value = p.oldPrice || ""; form.category.value = p.category;
    form.stock.value = p.stock; form.rating.value = p.rating || 0; form.reviews.value = p.reviews || 0;
    form.image.value = String(p.image || "").startsWith("data:") ? "" : p.image;
    form.sizes.value = (p.sizes || []).join(","); form.badge.value = p.badge || "";
    form.colors.value = colorsToText(p.colors);
    form.desc.value = p.desc || ""; form.details.value = p.details || "";
    $("#adminFormTitle").textContent = "পণ্য এডিট করুন: " + p.name;
    form.scrollIntoView({ behavior: "smooth" });
  }));
  $$("[data-delete]").forEach((b) => b.addEventListener("click", () => {
    const p = byId(b.dataset.delete);
    if (p && confirm('"' + p.name + '" পণ্যটি মুছে ফেলবেন?')){
      products = products.filter((x) => x.id !== p.id); saveProducts(); toast("পণ্য মুছে ফেলা হয়েছে।"); render();
    }
  }));
  /* কনটেন্ট */
  const cForm = $("#adminContentForm");
  if (cForm) cForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(cForm);
    ["about","delivery","return","privacy"].forEach((k) => { content[k] = String(fd.get(k) || ""); });
    lsSet(LS.content, content); toast("কনটেন্ট সেভ হয়েছে ✅");
  });
  /* অর্ডারের অবস্থা */
  $$("[data-order-status]").forEach((sel) => sel.addEventListener("change", () => {
    const o = orders.find((x) => x.id === sel.dataset.orderStatus);
    if (o){ o.status = sel.value; lsSet(LS.orders, orders); toast(o.id + " → " + sel.value); }
  }));
  /* এক্সপোর্ট / ইমপোর্ট / রিসেট */
  const exportBtn = $("#exportBtn");
  if (exportBtn) exportBtn.addEventListener("click", () => {
    const data = { app: "CottonKotha", version: 1, exportedAt: new Date().toISOString(), settings, promos, products, content, orders };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
    a.download = "cottonkotha-backup.json"; a.click(); URL.revokeObjectURL(a.href);
    toast("ব্যাকআপ ডাউনলোড হয়েছে ⬇️");
  });
  const importFile = $("#importFile");
  if (importFile) importFile.addEventListener("change", () => {
    const file = importFile.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        if (!data || typeof data !== "object" || (!data.products && !data.settings)) throw new Error("bad file");
        if (!confirm("ব্যাকআপ থেকে সব ডেটা ফিরিয়ে আনবেন? বর্তমান সেটিংস/পণ্য বদলে যাবে।")) return;
        if (data.settings){ settings = Object.assign({}, STORE_CONFIG, data.settings); lsSet(LS.settings, settings); }
        if (Array.isArray(data.promos)){ promos = data.promos; lsSet(LS.promos, promos); }
        if (Array.isArray(data.products)){ products = data.products; saveProducts(); }
        if (data.content){ content = Object.assign({}, DEFAULT_CONTENT, data.content); lsSet(LS.content, content); }
        if (Array.isArray(data.orders)){ orders = data.orders; lsSet(LS.orders, orders); }
        applySettings(); renderDrawer(); toast("ব্যাকআপ ইমপোর্ট হয়েছে ✅"); render();
      } catch (err) { toast("এই ফাইলটি সঠিক CottonKotha ব্যাকআপ নয়।"); }
    };
    reader.readAsText(file);
  });
  const resetAllBtn = $("#resetAllBtn");
  if (resetAllBtn) resetAllBtn.addEventListener("click", () => {
    if (!confirm("সবকিছু (সেটিংস, পণ্য, প্রোমো, কনটেন্ট) ডিফল্টে ফিরিয়ে নেবেন? অর্ডার ও কার্ট মুছবে না।")) return;
    settings = Object.assign({}, STORE_CONFIG);
    promos = Object.keys(STORE_CONFIG.promoCodes).map((code) => ({ code, percent: STORE_CONFIG.promoCodes[code], minOrder: 0 }));
    products = JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
    content = Object.assign({}, DEFAULT_CONTENT);
    [LS.settings, LS.promos, LS.products, LS.content].forEach((k) => { try { localStorage.removeItem(k); } catch (e) {} });
    applySettings(); renderDrawer(); toast("সবকিছু ডিফল্টে ফিরিয়ে আনা হয়েছে।"); render();
  });
}


/* ---------- রাউটার ---------- */
function render(){
  const hash = location.hash || "#home";
  const app = $("#app");
  closeDrawer();
  $("#mobileNav").hidden = true; $("#menuBtn").setAttribute("aria-expanded", "false");
  let html = "", bind = null;
  if (hash === "#home" || hash === "#" || hash === ""){ html = viewHome(); bind = bindHome; }
  else if (hash === "#categories"){ html = viewHome(); bind = () => { bindHome(); const el = $("#categories"); if (el) el.scrollIntoView(); }; }
  else if (hash === "#shop"){ shopState.onlyOffer = false; html = viewShop(); bind = bindShop; }
  else if (hash === "#offer"){ shopState.onlyOffer = true; html = viewShop(); bind = bindShop; }
  else if (hash.startsWith("#product/")){ const id = decodeURIComponent(hash.slice(9)); detailState.size = ""; detailState.qty = 1; html = viewProduct(id); bind = () => bindProduct(id); }
  else if (hash === "#cart"){ html = viewCart(); bind = bindCartPage; }
  else if (hash === "#checkout"){ html = viewCheckout(); bind = bindCheckout; }
  else if (hash.startsWith("#order/")){ const id = decodeURIComponent(hash.slice(7)); html = viewOrderConfirm(id); bind = () => bindOrderConfirm(id); }
  else if (hash === "#orders"){ html = viewOrders(); }
  else if (hash === "#track"){ html = viewTrack(); bind = bindTrack; }
  else if (hash === "#wishlist"){ html = viewWishlist(); bind = () => bindCardActions(document); }
  else if (hash === "#about"){ html = viewAbout(); }
  else if (hash.startsWith("#policy/")){ html = viewPolicy(hash.slice(8)); }
  else if (hash === "#admin"){ html = viewAdmin(); bind = bindAdmin; }
  else { html = viewHome(); bind = bindHome; }
  app.innerHTML = html;
  if (bind) bind();
  updateBadges();
  if (hash !== "#categories") window.scrollTo(0, 0);
}

/* ---------- শুরু ---------- */
function applySettings(){
  const bar = $("#announcementBar"); if (bar) bar.textContent = settings.announcement;
  $$(".brand span").forEach((el) => { el.textContent = settings.brandName; });
  document.title = settings.brandName + " — " + settings.tagline + " | সারাদেশে ক্যাশ অন ডেলিভারি";
  const fb = $("#footerFacebook"); if (fb) fb.href = settings.facebookUrl || "#";
  const wa = $("#footerWhatsApp"), contact = $("#footerContact");
  if (!isPlaceholder(settings.whatsappNumber)){
    if (wa){ wa.href = "https://wa.me/" + settings.whatsappNumber; wa.removeAttribute("title"); }
    if (contact) contact.textContent = "WhatsApp / মোবাইল: +" + settings.whatsappNumber + (settings.contactPhone ? " • ফোন: " + settings.contactPhone : "");
  } else {
    if (wa){ wa.removeAttribute("href"); wa.title = "WhatsApp নম্বর শীঘ্রই যোগ করা হবে"; }
    if (contact) contact.textContent = settings.contactPhone ? "মোবাইল: " + settings.contactPhone : "WhatsApp / মোবাইল: শীঘ্রই যোগ করা হবে";
  }
  const email = $("#footerEmail"); if (email){ email.textContent = settings.contactEmail ? "ইমেইল: " + settings.contactEmail : ""; email.hidden = !settings.contactEmail; }
  const addr = $("#footerAddress"); if (addr){ addr.textContent = settings.shopAddress ? "ঠিকানা: " + settings.shopAddress : ""; addr.hidden = !settings.shopAddress; }
  const del = $("#footerDelivery");
  if (del) del.innerHTML = "ডেলিভারি: ঢাকার ভিতরে " + money(settings.deliveryInsideDhaka) + ", ঢাকার বাইরে " + money(settings.deliveryOutsideDhaka) + "<br />" + money(settings.freeDeliveryOver) + "+ অর্ডারে ফ্রি ডেলিভারি";
}
function init(){
  $("#year").textContent = bnNum(new Date().getFullYear());
  applySettings();
  $("#cartBtn").addEventListener("click", openDrawer);
  $("#closeDrawerBtn").addEventListener("click", closeDrawer);
  $("#overlay").addEventListener("click", closeDrawer);
  $("#drawerBody").addEventListener("click", (e) => {
    const q = e.target.closest("[data-qty]"), r = e.target.closest("[data-remove]"), c = e.target.closest("[data-close-drawer]");
    if (q) setCartQty(Number(q.dataset.idx), cart[Number(q.dataset.idx)].qty + Number(q.dataset.qty));
    if (r){ setCartQty(Number(r.dataset.remove), 0); toast("কার্ট থেকে সরানো হয়েছে।"); }
    if (c) closeDrawer();
  });
  const menuBtn = $("#menuBtn"), mobileNav = $("#mobileNav");
  menuBtn.addEventListener("click", () => {
    const open = mobileNav.hidden; mobileNav.hidden = !open;
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  $("#headerSearchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    shopState.search = $("#headerSearchInput").value.trim(); shopState.onlyOffer = false;
    if (location.hash === "#shop") render(); else location.hash = "#shop";
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape"){ closeDrawer(); mobileNav.hidden = true; } });
  window.addEventListener("hashchange", render);
  renderDrawer(); render();
}
document.addEventListener("DOMContentLoaded", init);
