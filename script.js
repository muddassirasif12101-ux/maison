'use strict';
/* Maison Storefront - Complete script.js
   Needs these elements in the HTML: #app, #toast, #hc, #hw, #hu, #sug, #q */

const $ = s => document.querySelector(s);

const ls = {
  g: (k, d) => {
    try {
      const v = JSON.parse(localStorage.getItem(k));
      return v == null ? d : v;
    } catch (e) {
      return d;
    }
  },
  s: (k, v) => {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {
      toast('Storage is full or blocked', 1);
    }
  }
};

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const R = n => 'Rs ' + Math.round(n).toLocaleString('en-PK');
const ec = s => encodeURIComponent(s).replace(/'/g, '%27');

const sha = async t => {
  const txt = 'Maison:' + t;
  if (window.crypto && crypto.subtle) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(txt));
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
  }
  let h = 5381;
  for (let i = 0; i < txt.length; i++) h = ((h << 5) + h + txt.charCodeAt(i)) >>> 0;
  return 'f' + h.toString(16);
};

const CL = {
  Black: '#1b1a17', Ivory: '#efe5d0', Sand: '#cdb892', Olive: '#6b6a45',
  Navy: '#23304a', Rose: '#c9908f', Sage: '#9aa68d', Burgundy: '#6e2a35',
  Charcoal: '#44454a', Camel: '#b58a55'
};
const CN = Object.keys(CL);

const TREE = {
  women: {
    'Casual Wear': ['Casual Shirts', 'Tops', 'Trousers', 'Jeans', 'Everyday Dresses', 'Casual Co-ord Sets'],
    'Western Wear': ['Western Dresses', 'Western Tops', 'Western Shirts', 'Skirts', 'Two-Piece Sets'],
    'Eastern & Festive': ['Embroidered Dresses', 'Formal Suits', 'Luxury Pret', 'Party Wear', 'Festive 2-Piece and 3-Piece Suits']
  },
  men: {
    'Summer Collection': ['Cotton Shalwar Kameez', 'Wash & Wear Shalwar Kameez'],
    'Winter Collection': ['Khaddar Shalwar Kameez'],
    'Casual Wear': ['Casual Shirts', 'T-Shirts', 'Polo Shirts', 'Jeans', 'Casual Trousers', 'Sweatshirts'],
    'Formal Wear': ['Dress Pants', 'Prince Coat', '3-Piece Coat', 'Premium Suits']
  }
};

// Hero aur Men/Women section banners ke liye aapki images:
const SECTION_IMG = {
  women: 'images/co.jpg',
  men: 'images/cotton.jpg'
};

// Same height & scale framing across Hero and Men/Women banners
const BANNER_IMG_STYLE = {
  women: 'width:100%;height:100%;object-fit:cover;object-position:50% 15%;background:#efe6d6;display:block',
  men: 'width:100%;height:100%;object-fit:cover;object-position:50% 15%;background:#efe6d6;display:block'
};

const BANNER_TEXT_STYLE = 'position:absolute;left:24px;right:24px;bottom:24px;z-index:3;color:#ffffff;text-shadow:0 2px 12px rgba(0,0,0,0.75)';
const BANNER_OVERLAY_STYLE = 'position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,0.62),rgba(0,0,0,0.12) 55%,rgba(0,0,0,0));pointer-events:none;z-index:2';

const CAT_IMG = {
  women: {
    'Casual Shirts': 'images/casualw.jpg',
    'Tops': 'images/tops.jpg',
    'Trousers': 'images/trouser.jpg',
    'Jeans': 'images/jeans.jpg',
    'Everyday Dresses': 'images/every.jpg',
    'Casual Co-ord Sets': 'images/co.jpg',

    'Western Dresses': 'images/westrendressed.jpg',
    'Western Tops': 'images/westtops.jpg',
    'Western Shirts': 'images/westshirts.jpg',
    'Skirts': 'images/skirts.jpg',
    'Two-Piece Sets': 'images/2pieces.jpg',

    'Embroidered Dresses': 'images/emdresses.jpg',
    'Formal Suits': 'images/emformal.jpg',
    'Luxury Pret': 'images/emluxry.jpg',
    'Party Wear': 'images/emparty.jpg',
    'Festive 2-Piece and 3-Piece Suits': 'images/em3pieces.jpg'
  },
  men: {
    'Cotton Shalwar Kameez': 'images/cotton.jpg',
    'Wash & Wear Shalwar Kameez': 'images/wash.jpg',
    'Khaddar Shalwar Kameez': 'images/khdar.jpg',
    'Casual Shirts': 'images/casual.jpg',
    'T-Shirts': 'images/t.jpg',
    'Polo Shirts': 'images/polo.jpg',
    'Jeans': 'images/j.jpg',
    'Casual Trousers': 'images/ct.jpg',
    'Sweatshirts': 'images/sweat.jpg',
    'Dress Pants': 'images/dp.jpg',
    'Prince Coat': 'images/prince.jpg',
    '3-Piece Coat': 'images/3piece.jpg',
    'Premium Suits': 'images/premium.jpg'
  }
};

const WOMEN_SECTION_ADJ = {
  'Casual Wear': ['Breeze', 'Ayla', 'Noor', 'Sana', 'Daily', 'Ivory', 'Linen', 'Flora'],
  'Western Wear': ['Vogue', 'Nova', 'Zara', 'Mila', 'Aria', 'Chic', 'Urban', 'Elena'],
  'Eastern & Festive': ['Nishat', 'Ittehad', 'Mehak', 'Zoya', 'Sehr', 'Hoor', 'Amina', 'Reyhan']
};

const MEN_ADJ = ['Royal', 'Classic', 'Heritage', 'Sultan', 'Noble', 'Imperial', 'Signature', 'Grace'];

const FAB = {
  summer: ['Cotton', 'Lawn', 'Linen'],
  winter: ['Khaddar', 'Boski', 'Wool blend'],
  all: ['Cotton blend', 'Denim', 'Crepe', 'Silk blend']
};

function hasCat(g, cat) {
  if (!cat) return true;
  if (g) return Object.values(TREE[g] || {}).some(arr => arr.includes(cat));
  return Object.keys(TREE).some(gn => Object.values(TREE[gn]).some(arr => arr.includes(cat)));
}

function getCatImg(g, cat) {
  if (!hasCat(g, cat)) return '';
  return CAT_IMG[g]?.[cat] || '';
}

function gen() {
  let n = 0;
  const o = [];
  let sd = 7;
  const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  for (const g in TREE) {
    for (const grp in TREE[g]) {
      TREE[g][grp].forEach(c => {
        for (let k = 0; k < 2; k++) {
          n++;
          const isFrag = /Perfume|Attar|Mist/.test(c);
          const isAcc = /Handbag|Scarves|Belt|Jewelry/.test(c);
          const b = /Luxury|Wedding|Premium|Embroid|Formal|Party|Festive|Suit|Prince|3-Piece|Kaftan|Waistcoat/.test(c) ? 9000
            : /Hijab|Mist/.test(c) ? 1800
              : isFrag ? 4500
                : 3800;
          const d = r() < 0.45 ? [10, 15, 20, 30][Math.floor(r() * 4)] : 0;
          const se = /Summer|Lawn|Cotton Sh|Lightweight/.test(grp + c) && !/Winter|Warm/.test(grp + c)
            ? 'summer'
            : /Winter|Khaddar|Boski|Warm|Hoodie|Sweat/.test(grp + c)
              ? 'winter'
              : ['summer', 'winter', 'all'][n % 3];
          const fa = FAB[se];
          const st = n % 11 === 0 ? 0 : n % 7 === 0 ? 3 : 5 + Math.floor(r() * 35);
          const adjList = g === 'women' ? (WOMEN_SECTION_ADJ[grp] || ['Maison']) : MEN_ADJ;
          const ci = getCatImg(g, c);
          o.push({
            id: n, g, grp, cat: c, name: adjList[n % adjList.length] + ' ' + c,
            price: Math.round(b * (0.7 + r() * 0.9) / 100) * 100, d,
            colors: [...CN].sort(() => r() - 0.5).slice(0, 2 + Math.floor(r() * 3)),
            sizes: /Hijab/.test(c) || isAcc ? ['One size'] : isFrag ? ['50ml', '100ml'] : ['S', 'M', 'L', 'XL'],
            fabric: isFrag ? 'Eau de Parfum' : isAcc ? 'Premium Finish' : fa[n % fa.length],
            season: isFrag || isAcc ? 'all' : se,
            stock: st,
            tag: n % 7 === 0 ? 'Best Seller' : n % 5 === 0 ? 'New Arrival' : '',
            sold: Math.floor(r() * 500), rating: +(3.8 + r() * 1.2).toFixed(1),
            desc: isFrag
              ? `A refined ${c.toLowerCase()} blend crafted with warm woody and amber notes for lasting wear.`
              : `A ${c.toLowerCase()} piece cut with a relaxed, tailored line and finished by hand. Soft against the skin and easy to style across the day.`,
            img: ci ? [ci] : []
          });
        }
      });
    }
  }
  return o;
}

function syncProducts() {
  let list = ls.g('prods', null);
  if (!Array.isArray(list) || !list.length) {
    list = gen();
  } else {
    list = list
      .filter(p => TREE[p.g] && Array.isArray(TREE[p.g][p.grp]) && TREE[p.g][p.grp].includes(p.cat))
      .map(p => {
        const ci = getCatImg(p.g, p.cat);
        return { ...p, img: ci ? [ci] : [] };
      });
    if (!list.length) list = gen();
  }
  ls.s('prods', list);
  return list;
}

let P = syncProducts();
const savP = () => ls.s('prods', P);

const S = {
  v: 'home', g: 'women', cat: '', col: '', pid: 0, pg: 'about', step: 1,
  f: {}, sel: {}, co: { pay: 'cod', info: {}, addr: {} },
  atab: 'dash', at: 'orders', oid: '', auth: 'login', next: ''
};
let U = ls.g('session', null);

const users = () => ls.g('users', []);
const orders = () => ls.g('orders', []);
const me = () => users().find(u => u.email === U);
const isAdmin = () => me()?.role === 'admin';
const ck = () => 'cart:' + (U || 'guest');
const cart = () => ls.g(ck(), []);
const wish = () => ls.g('wish:' + (U || 'guest'), []);
const setCart = c => { ls.s(ck(), c); hdr(); };
const coupons = () => ls.g('coupons', [{ code: 'WELCOME10', pct: 10 }, { code: 'EID20', pct: 20 }]);

const SVGP = {
  T: 'M70 40 L100 52 L130 40 L170 62 L152 92 L134 84 L134 205 L66 205 L66 84 L48 92 L30 62 Z',
  L: 'M72 38 L100 48 L128 38 L150 60 L138 88 L146 228 L54 228 L62 88 L50 60 Z',
  B: 'M66 40 L134 40 L142 225 L108 225 L100 110 L92 225 L58 225 Z',
  H: 'M100 40 C150 40 160 110 150 200 C125 215 75 215 50 200 C40 110 50 40 100 40 Z'
};

const IMG_FIT_STYLE = 'width:100%;height:100%;object-fit:cover;object-position:50% 15%;background:#efe6d6;display:block';
const BANNER_BOX_STYLE = 'width:100%;aspect-ratio:4/5;min-height:420px;max-height:540px;overflow:hidden;background:#efe6d6;position:relative;box-sizing:border-box';

function artBySrc(src, alt, c, v = 0, fallbackCat = 'Formal Suits', customImgStyle = '') {
  const st = customImgStyle || IMG_FIT_STYLE;
  if (src) {
    return `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" style="${st}" onerror="this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.style.display='block'">` + svgFallback({ cat: fallbackCat, name: alt, colors: ['Navy'] }, c, v, true);
  }
  return svgFallback({ cat: fallbackCat, name: alt, colors: ['Navy'] }, c, v, false);
}

function art(p, c, v = 0) {
  const src = getCatImg(p.g, p.cat) || (p.img && p.img[0]) || '';
  if (src) {
    return `<img src="${esc(src)}" alt="${esc(p.name)}" loading="lazy" style="${IMG_FIT_STYLE}" onerror="this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.style.display='block'">` + svgFallback(p, c, v, true);
  }
  return svgFallback(p, c, v, false);
}

function svgFallback(p, c, v = 0, hidden = false) {
  const s = /Hijab|Perfume|Attar|Mist/.test(p.cat) ? SVGP.H
    : /Trouser|Jeans|Pants|Skirt/.test(p.cat) ? SVGP.B
      : /Dress|Abaya|Tunic|Kaftan|Kameez|Suit|Pret|Party|Wedding|Long|Co-ord|Two-Piece|Fabric|Kurta|Wash|Prince|3-Piece/.test(p.cat) ? SVGP.L
        : SVGP.T;
  const col = CL[c || (p.colors && p.colors[0])] || '#ccc';
  const bg = ['#efe6d6', '#e4d8c1', '#f4eee2'][v % 3];
  return `<svg style="${hidden ? 'display:none;' : ''}width:100%;height:100%;display:block" viewBox="0 0 200 250" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(p.name)}"><rect x="0" y="0" width="200" height="250" fill="${bg}"/><ellipse cx="100" cy="236" rx="50" ry="4" fill="#0002"/><path d="${s}" fill="${col}"/><path d="${s}" fill="none" stroke="#c9a45a" stroke-width="1" stroke-dasharray="3 3" transform="translate(1 1)"/><circle cx="100" cy="58" r="2.2" fill="#c9a45a"/></svg>`;
}

const fp = p => Math.round(p.price * (1 - p.d / 100));

function toast(m, e) {
  const box = $('#toast');
  if (!box) { console.warn(m); return; }
  const d = document.createElement('div');
  d.textContent = m;
  if (e) d.className = 'e';
  box.append(d);
  setTimeout(() => d.remove(), 3200);
}

function hdr() {
  const set = (s, t) => { const el = $(s); if (el) el.textContent = t; };
  set('#hc', cart().reduce((a, i) => a + i.q, 0));
  set('#hw', wish().length);
  set('#hu', U ? (me()?.name || 'Account').split(' ')[0] : 'Account');
}

const VIEWS = ['home', 'shop', 'product', 'cart', 'checkout', 'account', 'admin', 'page', 'done'];

function go(v, o) {
  Object.assign(S, o || {});
  if (S.cat && !hasCat(S.g, S.cat)) S.cat = '';
  S.v = v;
  if (location.hash === '#' + v) render();
  else location.hash = v;
  scrollTo(0, 0);
}

function shop(g, cat, col) {
  const validCat = hasCat(g, cat) ? (cat || '') : '';
  go('shop', { g: g || '', cat: validCat, col: col || '', f: {} });
}
function shopC(g, enc) { shop(g, decodeURIComponent(enc)); }

addEventListener('hashchange', () => {
  const h = location.hash.slice(1);
  S.v = VIEWS.includes(h) ? h : 'home';
  render();
});

function sug(v) {
  const b = $('#sug');
  if (!b) return;
  v = v.trim().toLowerCase();
  if (v.length < 2) { b.innerHTML = ''; return; }
  b.innerHTML = P.filter(p => (p.name + p.cat + p.grp).toLowerCase().includes(v)).slice(0, 6)
    .map(p => `<div onclick="openP(${p.id});$('#sug').innerHTML='';$('#q').value=''">${esc(p.name)} <span class="mut">· ${p.g}</span></div>`).join('') || '<div class="mut">No matches</div>';
}

function doSearch(v) { const b = $('#sug'); if (b) b.innerHTML = ''; go('shop', { g: '', cat: '', col: '', f: { q: v } }); }

function openP(id) {
  S.pid = id; S.sel = {};
  const r = ls.g('recent', []).filter(x => x !== id);
  r.unshift(id);
  ls.s('recent', r.slice(0, 8));
  go('product');
}

const wlOn = id => wish().includes(id);
function tw(id) {
  const w = wish(), i = w.indexOf(id);
  if (i < 0) w.push(id); else w.splice(i, 1);
  ls.s('wish:' + (U || 'guest'), w);
  hdr(); render(1);
}

function card(p) {
  return `<div class="card"><div class="im" style="aspect-ratio:4/5;overflow:hidden;background:#efe6d6" onclick="openP(${p.id})">${art(p)}</div>${p.tag ? `<span class="lab">${p.tag}</span>` : ''}${p.d ? `<span class="lab s">-${p.d}%</span>` : ''}<button class="wl ${wlOn(p.id) ? 'on' : ''}" aria-label="Wishlist" onclick="tw(${p.id})">${wlOn(p.id) ? '♥' : '♡'}</button>
  <div class="b"><div onclick="openP(${p.id})" style="cursor:pointer">${esc(p.name)}</div><div class="pr">${R(fp(p))}${p.d ? `<s>${R(p.price)}</s>` : ''}</div><div class="dots">${p.colors.map(c => `<i title="${c}" style="background:${CL[c]}"></i>`).join('')}</div><div class="sz">${p.sizes.join(' · ')}${p.stock < 1 ? ' · Sold out' : p.stock <= 5 ? ' · Low stock' : ''}</div><div class="acts"><button class="btn o sm" onclick="qv(${p.id})">Quick view</button><button class="btn sm" ${p.stock < 1 ? 'disabled' : ''} onclick="qv(${p.id})">Add to cart</button></div></div></div>`;
}

function qv(id) {
  const p = P.find(x => x.id === id);
  if (!p) return;
  S.sel = {};
  $('#qv')?.remove();
  const o = document.createElement('div');
  o.className = 'ov'; o.id = 'qv';
  o.innerHTML = `<div class="panel" role="dialog" aria-label="Quick view"><div class="im" style="aspect-ratio:4/5;overflow:hidden;background:#efe6d6">${art(p)}</div><div><h3>${esc(p.name)}</h3><p class="pr">${R(fp(p))}${p.d ? ` <s>${R(p.price)}</s>` : ''}</p><p class="mut">${esc(p.desc)}</p>${pick(p)}<button class="btn" onclick="addC(${p.id},1)">Add to cart</button> <button class="btn o" onclick="$('#qv').remove();openP(${p.id})">Full details</button> <button class="btn o sm" onclick="$('#qv').remove()">Close</button></div></div>`;
  o.onclick = e => { if (e.target === o) o.remove(); };
  document.body.append(o);
}

const pzHtml = p => p.sizes.map(s => `<span class="opt ${S.sel.size === s ? 'on' : ''}" onclick="S.sel.size='${s}';rp(${p.id})">${s}</span>`).join('');
const pcHtml = p => p.colors.map(c => `<span class="opt ${S.sel.color === c ? 'on' : ''}" onclick="S.sel.color='${c}';rp(${p.id})">${c}</span>`).join('');
const pick = p => `<label>Size</label><div class="pz">${pzHtml(p)}</div><label>Colour</label><div class="pc">${pcHtml(p)}</div>`;

function rp(id) {
  const p = P.find(x => x.id === id), q = $('#qv');
  if (q) {
    q.querySelector('.pz').innerHTML = pzHtml(p);
    q.querySelector('.pc').innerHTML = pcHtml(p);
  } else render(1);
}

function addC(id, fromQ, buy) {
  const p = P.find(x => x.id === id);
  if (!p) return;
  if (!S.sel.size || !S.sel.color) return toast('Choose a size and colour first', 1);
  if (p.stock < 1) return toast('This item is sold out', 1);
  const q = +S.sel.q || 1, c = cart();
  const i = c.find(x => x.id === id && x.size === S.sel.size && x.color === S.sel.color);
  if (i) i.q = Math.min(i.q + q, p.stock);
  else c.push({ id, size: S.sel.size, color: S.sel.color, q: Math.min(q, p.stock) });
  setCart(c);
  if (fromQ) $('#qv')?.remove();
  toast('Added to cart');
  if (buy) go('checkout', { step: 1 });
}

function tot() {
  const c = cart();
  let sub = 0;
  c.forEach(i => { const p = P.find(x => x.id === i.id); if (p) sub += fp(p) * i.q; });
  const cp = coupons().find(x => x.code === ls.g('coupon', ''));
  const disc = cp ? Math.round(sub * cp.pct / 100) : 0;
  const del = !c.length || sub - disc >= 5000 ? 0 : 250;
  return { sub, disc, del, total: sub - disc + del, cp };
}

function render(keep) {
  const y = scrollY;
  const map = { home, shop: shopV, product: prodV, cart: cartV, checkout: checkV, account: accV, admin: admV, page: pageV, done: doneV };
  const f = map[S.v] || home;
  $('#app').innerHTML = f();
  hdr();
  if (keep) scrollTo(0, y);
  document.title = 'Maison – ' + ({ home: 'Men’s & Women’s Fashion', shop: 'Shop', product: 'Product', cart: 'Your bag', checkout: 'Checkout', account: 'Account', admin: 'Admin', page: 'Info', done: 'Order confirmed' }[S.v] || '');
}

function strip(t, arr, lnk) {
  return `<section><div class="sh"><h2>${t}</h2>${lnk || ''}</div><div class="grid">${arr.map(card).join('')}</div></section>`;
}

function home() {
  const rv = ls.g('recent', []).map(i => P.find(p => p.id === i && hasCat(p.g, p.cat))).filter(Boolean).slice(0, 4);
  const featTiles = [
    ['women', 'Embroidered Dresses', 'Embroidered Dresses'],
    ['men', 'Prince Coat', 'Prince Coats'],
    ['men', '3-Piece Coat', '3-Piece Coats'],
    ['men', 'Cotton Shalwar Kameez', 'Cotton Shalwar Kameez']
  ].filter(([g, cat]) => hasCat(g, cat));

  return `<div class="hero"><div><h1>Dress with intent.</h1><p>Embroidered formals to shalwar kameez, prince coats to signature fragrances. One house for men and women, cut well and made to wear on repeat.</p><button class="btn" onclick="shop('women')">Shop women</button> <button class="btn o" onclick="shop('men')">Shop men</button></div><div class="art"><div style="aspect-ratio:4/5;overflow:hidden;background:#efe6d6">${artBySrc(SECTION_IMG.women, 'Women Hero', 'Charcoal', 0, 'Casual Co-ord Sets', BANNER_IMG_STYLE.women)}</div><div style="aspect-ratio:4/5;overflow:hidden;background:#efe6d6">${artBySrc(SECTION_IMG.men, 'Men Hero', 'Navy', 2, 'Cotton Shalwar Kameez', BANNER_IMG_STYLE.men)}</div></div></div>
  <div class="two" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;align-items:stretch">
    <div class="ban" style="${BANNER_BOX_STYLE}" onclick="shop('women')">${artBySrc(SECTION_IMG.women, 'Women', 'Burgundy', 2, 'Casual Co-ord Sets', BANNER_IMG_STYLE.women)}<div style="${BANNER_OVERLAY_STYLE}"></div><div class="t" style="${BANNER_TEXT_STYLE}"><h2 style="color:#ffffff;margin:0">Women</h2><span style="color:#ffffff">Casual, western, eastern &amp; festive</span></div></div>
    <div class="ban" style="${BANNER_BOX_STYLE}" onclick="shop('men')">${artBySrc(SECTION_IMG.men, 'Men', 'Navy', 2, 'Cotton Shalwar Kameez', BANNER_IMG_STYLE.men)}<div style="${BANNER_OVERLAY_STYLE}"></div><div class="t" style="${BANNER_TEXT_STYLE}"><h2 style="color:#ffffff;margin:0">Men</h2><span style="color:#ffffff">Summer, winter, casual &amp; formal</span></div></div>
  </div>
  ${strip('New arrivals', P.filter(p => p.tag === 'New Arrival').slice(0, 4), `<a onclick="shop('','','new')">View all</a>`)}
  ${strip('Best sellers', [...P].sort((a, b) => b.sold - a.sold).slice(0, 4), `<a onclick="shop('','','best')">View all</a>`)}
  <section><div class="sh"><h2>Featured collections</h2></div><div class="tiles">${featTiles.map(([g, cat, lbl]) => `<div class="tile" onclick="shop('${g}','${cat}')"><h3>${lbl}</h3></div>`).join('')}</div></section>
  <section><div class="sh"><h2>Seasonal</h2></div><div class="two"><div class="tile" onclick="shop('','','summer')"><h3>Summer collection</h3></div><div class="tile" onclick="shop('','','winter')"><h3>Winter collection</h3></div></div></section>
  <section class="panel"><div class="sh" style="margin:0"><h2>Offers</h2></div><p>Take 10% off with <b>WELCOME10</b> or 20% off with <b>EID20</b> at checkout. Delivery is free over Rs 5,000.</p><button class="btn" onclick="shop('','','sale')">Shop the sale</button></section>
  ${strip('Trending now', [...P].sort((a, b) => b.rating * b.sold - a.rating * a.sold).slice(4, 8))}${rv.length ? strip('Recently viewed', rv) : ''}
  <section><div class="sh"><h2>What customers say</h2></div><div class="tiles">${[['Ayesha K.', 'The embroidered dress drapes beautifully and the stitching is clean. Delivery came a day early.'], ['Hamza R.', 'Finally a prince coat that keeps its sharp tailoring. Sizing was spot on.'], ['Mahnoor S.', 'Easy exchange when I picked the wrong size. Will order again.']].map(r => `<div class="panel"><div class="stars">★★★★★</div><p>${r[1]}</p><b>${r[0]}</b></div>`).join('')}</div></section>
  <section class="panel"><h2>Join the list</h2><p class="mut">New drops and private sale access, once a week at most.</p><form onsubmit="return news(event)" style="display:flex;gap:8px;max-width:460px"><input type="email" required placeholder="Email address" aria-label="Email"><button class="btn">Subscribe</button></form></section>`;
}

function news(e) {
  e.preventDefault();
  const em = e.target[0].value.trim(), l = ls.g('news', []);
  if (!l.includes(em)) l.push(em);
  ls.s('news', l);
  e.target.reset();
  toast('You’re subscribed');
  return false;
}

function shopV() {
  const F = S.f, q = (F.q || '').toLowerCase(), C = S.col;
  let L = P.filter(p => (!S.g || p.g === S.g) && (!S.cat || p.cat === S.cat) && (!q || (p.name + p.cat + p.grp + p.fabric).toLowerCase().includes(q)));
  if (C === 'new') L = L.filter(p => p.tag === 'New Arrival');
  if (C === 'best') L = L.filter(p => p.tag === 'Best Seller' || p.sold > 350);
  if (C === 'sale') L = L.filter(p => p.d);
  if (C === 'summer' || C === 'winter') L = L.filter(p => p.season === C);
  const all = L;
  if (F.price) L = L.filter(p => fp(p) <= +F.price);
  if (F.size) L = L.filter(p => p.sizes.includes(F.size));
  if (F.color) L = L.filter(p => p.colors.includes(F.color));
  if (F.fabric) L = L.filter(p => p.fabric === F.fabric);
  if (F.season) L = L.filter(p => p.season === F.season);
  if (F.av === 'in') L = L.filter(p => p.stock > 0);
  L = [...L];
  if (F.sort === 'new') L.sort((a, b) => b.id - a.id);
  if (F.sort === 'best') L.sort((a, b) => b.sold - a.sold);
  if (F.sort === 'lo') L.sort((a, b) => fp(a) - fp(b));
  if (F.sort === 'hi') L.sort((a, b) => fp(b) - fp(a));

  const sel = (k, label, arr) => `<select aria-label="${label}" onchange="S.f['${k}']=this.value;render(1)"><option value="">${label}</option>${arr.map(a => {
    const val = Array.isArray(a) ? a[0] : a, lab = Array.isArray(a) ? a[1] : a;
    return `<option ${String(F[k]) === String(val) ? 'selected' : ''} value="${esc(val)}">${esc(lab)}</option>`;
  }).join('')}</select>`;

  const cats = S.g ? Object.entries(TREE[S.g]) : [];
  const names = { new: 'New arrivals', best: 'Best sellers', sale: 'Sale', summer: 'Summer collection', winter: 'Winter collection' };
  const ttl = (S.g ? S.g[0].toUpperCase() + S.g.slice(1) + '’s ' : '') + (S.cat || names[C] || (F.q ? 'Results for “' + esc(F.q) + '”' : 'Collection'));
  const gs = S.g ? `'${S.g}'` : `''`;
  return `<h1 style="font-size:48px">${ttl}</h1><p class="mut">${L.length} of ${all.length} products</p>${S.g ? `<div class="chips"><span class="chip ${!S.cat && !C ? 'on' : ''}" onclick="shop('${S.g}')">All</span>${['new', 'best', 'sale', 'summer', 'winter'].map(c => `<span class="chip ${C === c ? 'on' : ''}" onclick="shop('${S.g}','','${c}')">${{ new: 'New arrivals', best: 'Best sellers', sale: 'Sale', summer: 'Summer', winter: 'Winter' }[c]}</span>`).join('')}</div>${cats.map(([g, a]) => `<div class="chips"><b style="margin-right:6px">${g}</b>${a.map(c => `<span class="chip ${S.cat === c ? 'on' : ''}" onclick="shopC(${gs},'${ec(c)}')">${esc(c)}</span>`).join('')}</div>`).join('')}` : ''}
  <div class="flt">${sel('price', 'Price', [[3000, 'Up to Rs 3,000'], [6000, 'Up to Rs 6,000'], [10000, 'Up to Rs 10,000'], [20000, 'Up to Rs 20,000']])}${sel('size', 'Size', ['S', 'M', 'L', 'XL', 'One size', '50ml', '100ml'])}${sel('color', 'Colour', CN)}${sel('fabric', 'Fabric', [...new Set(P.map(p => p.fabric))])}${sel('season', 'Season', ['summer', 'winter', 'all'])}${sel('av', 'Availability', [['in', 'In stock']])}${sel('sort', 'Sort', [['new', 'Newest'], ['best', 'Best selling'], ['lo', 'Price: low to high'], ['hi', 'Price: high to low']])}<button class="btn o sm" onclick="S.f={};render(1)">Clear</button></div>
  ${L.length ? `<div class="grid">${L.map(card).join('')}</div>` : '<div class="panel"><b>Nothing matches these filters.</b><p class="mut">Clear a filter or try another category.</p></div>'}`;
}

const REV = [['Sana M.', 5, 'Fabric feels premium and the fit is true to size.'], ['Bilal A.', 4, 'Good quality. The colour is slightly deeper than I expected.'], ['Hira T.', 5, 'Wore it to a wedding and got compliments all night.']];

function prodV() {
  const p = P.find(x => x.id === S.pid);
  if (!p) return home();
  if (!S.sel.color && p.colors.length === 1) S.sel.color = p.colors[0];
  S.sel.q = S.sel.q || 1;
  const rel = P.filter(x => x.id !== p.id && (x.cat === p.cat || (x.grp === p.grp && x.g === p.g))).slice(0, 4);
  return `<p class="mut"><a onclick="shop('${p.g}')">${p.g}</a> / <a onclick="shopC('${p.g}','${ec(p.cat)}')">${esc(p.cat)}</a></p><div class="pd"><div class="gal"><div class="m" id="gm" style="aspect-ratio:4/5;overflow:hidden;background:#efe6d6">${art(p, S.sel.color, 0)}</div><div class="th">${[0, 1, 2].map(v => `<div style="aspect-ratio:4/5;overflow:hidden;background:#efe6d6" onclick="$('#gm').innerHTML=this.innerHTML">${art(p, S.sel.color, v)}</div>`).join('')}</div></div>
  <div><h1 style="font-size:44px">${esc(p.name)}</h1><div class="stars">${'★'.repeat(Math.round(p.rating))} <span class="mut">${p.rating} · ${REV.length} reviews</span></div><p class="pr" style="font-size:22px">${R(fp(p))}${p.d ? ` <s>${R(p.price)}</s> <span class="stars">-${p.d}%</span>` : ''}</p><p>${esc(p.desc)}</p><p><b>Fabric:</b> ${esc(p.fabric)} · <b>Season:</b> ${p.season}</p>
  <p>${p.stock < 1 ? '<span class="err">Sold out</span>' : p.stock <= 5 ? `<span class="err">Only ${p.stock} left</span>` : '<span style="color:var(--ok)">In stock</span>'}</p>${pick(p)}<details><summary>Size guide</summary><table><tr><th>Size</th><th>Chest (in)</th><th>Length (in)</th></tr><tr><td>S</td><td>36</td><td>27</td></tr><tr><td>M</td><td>38</td><td>28</td></tr><tr><td>L</td><td>40</td><td>29</td></tr><tr><td>XL</td><td>42</td><td>30</td></tr></table></details>
  <label>Quantity</label><div style="display:flex;gap:6px;align-items:center;margin-bottom:14px"><button class="btn o sm" onclick="S.sel.q=Math.max(1,S.sel.q-1);render(1)">−</button><b>${S.sel.q}</b><button class="btn o sm" onclick="S.sel.q=Math.min(${Math.max(1, p.stock)},S.sel.q+1);render(1)">+</button></div>
  <button class="btn" ${p.stock < 1 ? 'disabled' : ''} onclick="addC(${p.id})">Add to cart</button> <button class="btn o" ${p.stock < 1 ? 'disabled' : ''} onclick="addC(${p.id},0,1)">Buy now</button> <button class="btn o" onclick="tw(${p.id})">${wlOn(p.id) ? 'Remove from wishlist' : 'Add to wishlist'}</button>
  <div class="note"><b>Delivery:</b> 2–5 working days across Pakistan. Rs 250, free over Rs 5,000. Cash on delivery available.<br><b>Returns:</b> exchange or return within 7 days if unworn with tags.</div></div></div>
  <section><h2>Customer reviews</h2>${REV.map(r => `<div class="panel" style="margin-top:10px"><span class="stars">${'★'.repeat(r[1])}</span> <b>${r[0]}</b><p style="margin:4px 0 0">${r[2]}</p></div>`).join('')}</section>${rel.length ? strip('Related products', rel) : ''}`;
}

function cartV() {
  const c = cart().filter(i => P.find(x => x.id === i.id));
  if (!c.length) return `<h1 style="font-size:44px">Your bag</h1><div class="panel"><b>Your bag is empty.</b><p class="mut">Add something you love and it will wait here, even after you sign in again.</p><button class="btn" onclick="shop('women')">Shop women</button> <button class="btn o" onclick="shop('men')">Shop men</button></div>`;
  const t = tot();
  const rows = cart().map((i, k) => {
    const p = P.find(x => x.id === i.id);
    if (!p) return '';
    return `<tr><td><div class="ci"><div class="t" style="width:56px;height:70px;overflow:hidden;background:#efe6d6">${art(p, i.color)}</div><div><b>${esc(p.name)}</b><br><span class="mut">${R(fp(p))}</span></div></div></td><td><select onchange="chg(${k},'size',this.value)" aria-label="Size">${p.sizes.map(s => `<option ${s === i.size ? 'selected' : ''}>${s}</option>`).join('')}</select><select onchange="chg(${k},'color',this.value)" aria-label="Colour" style="margin-top:4px">${p.colors.map(s => `<option ${s === i.color ? 'selected' : ''}>${s}</option>`).join('')}</select></td><td style="white-space:nowrap"><button class="btn o sm" onclick="qt(${k},-1)">−</button> ${i.q} <button class="btn o sm" onclick="qt(${k},1)">+</button></td><td>${R(fp(p) * i.q)}</td><td><button class="btn o sm" onclick="rm(${k})">Remove</button></td></tr>`;
  }).join('');
  return `<h1 style="font-size:44px">Your bag</h1><div class="cols"><div class="panel"><table>${rows}</table><p><button class="btn o" onclick="shop('')">Continue shopping</button></p></div>
  <div class="panel"><h3>Summary</h3><p>Subtotal <b style="float:right">${R(t.sub)}</b></p>${t.disc ? `<p>Discount (${esc(t.cp.code)}) <b style="float:right">−${R(t.disc)}</b></p>` : ''}<p>Delivery <b style="float:right">${t.del ? R(t.del) : 'Free'}</b></p><hr><p>Total <b style="float:right;font-size:20px">${R(t.total)}</b></p>
  <form onsubmit="return cpn(event)" style="display:flex;gap:6px"><input placeholder="Coupon code" aria-label="Coupon code" value="${esc(ls.g('coupon', ''))}"><button class="btn o">Apply</button></form><br><button class="btn" style="width:100%" onclick="go('checkout',{step:1})">Proceed to checkout</button></div></div>`;
}

function chg(k, f, v) {
  const c = cart();
  if (!c[k]) return;
  c[k][f] = v;
  const d = c.findIndex((x, j) => j !== k && x.id === c[k].id && x.size === c[k].size && x.color === c[k].color);
  if (d >= 0) { c[d].q += c[k].q; c.splice(k, 1); }
  setCart(c); render(1);
}
function qt(k, d) {
  const c = cart();
  const p = c[k] && P.find(x => x.id === c[k].id);
  if (!p) return;
  c[k].q = Math.max(1, Math.min(Math.max(1, p.stock), c[k].q + d));
  setCart(c); render(1);
}
function rm(k) { const c = cart(); c.splice(k, 1); setCart(c); render(1); }
function cpn(e) {
  e.preventDefault();
  const v = e.target[0].value.trim().toUpperCase();
  if (!v) { ls.s('coupon', ''); render(1); return false; }
  if (!coupons().find(x => x.code === v)) { toast('That coupon code isn’t valid', 1); return false; }
  ls.s('coupon', v); toast('Coupon applied'); render(1); return false;
}

const fld = (l, id, v, t = 'text', req = 1) => `<label for="${id}">${l}</label><input id="${id}" type="${t}" value="${esc(v || '')}" ${req ? 'required' : ''}>`;

function checkV() {
  const c = cart();
  if (!c.length) return cartV();
  if (!U || !me()) {
    S.auth = 'login'; S.next = 'checkout';
    return `<div class="note">Please sign in or create an account to place your order. Your bag is saved.</div>` + accV();
  }
  const m = me(), st = S.step, I = S.co.info, A = S.co.addr, t = tot();
  const steps = ['Customer information', 'Shipping address', 'Order summary', 'Payment'];
  let b = '';
  if (st === 1) b = `<form onsubmit="return co1(event)">${fld('Full name', 'n', I.name || m.name)}${fld('Email address', 'e', I.email || m.email, 'email')}${fld('Phone number', 'p', I.phone || m.phone, 'tel')}<br><button class="btn">Continue</button></form>`;
  if (st === 2) {
    const ad = (m.addrs && m.addrs[0]) || {};
    b = `<form onsubmit="return co2(event)">${fld('Country', 'co', A.country || 'Pakistan')}<div class="row">${fld('City', 'ci', A.city || ad.city)}${fld('Area', 'ar', A.area || ad.area)}</div>${fld('Complete address', 'ad', A.line || ad.line)}${fld('Postal code', 'pc', A.zip || ad.zip)}<br><button type="button" class="btn o" onclick="S.step=1;render()">Back</button> <button class="btn">Continue</button></form>`;
  }
  if (st === 3) {
    b = `<table>${c.map(i => {
      const p = P.find(x => x.id === i.id);
      if (!p) return '';
      return `<tr><td><div class="ci"><div class="t" style="width:56px;height:70px;overflow:hidden;background:#efe6d6">${art(p, i.color)}</div><div><b>${esc(p.name)}</b><br><span class="mut">${i.size} · ${i.color} · × ${i.q}</span></div></div></td><td>${R(fp(p))}</td><td>${R(fp(p) * i.q)}</td></tr>`;
    }).join('')}</table><p>Subtotal ${R(t.sub)} · Delivery ${t.del ? R(t.del) : 'Free'} · Discount −${R(t.disc)}</p><p><b>Total ${R(t.total)}</b></p><button class="btn o" onclick="S.step=2;render()">Back</button> <button class="btn" onclick="S.step=4;render()">Continue to payment</button>`;
  }
  if (st === 4) {
    b = `<label class="opt on" style="display:block;padding:14px"><input type="radio" checked style="width:auto"> <b>Cash on delivery</b><br><span class="mut">Pay when your order arrives. Payment status starts as Pending.</span></label><label class="opt" style="display:block;padding:14px;opacity:.6"><input type="radio" disabled style="width:auto"> <b>Online payment (card, JazzCash, Easypaisa)</b><br><span class="mut">Not available in this preview. It needs a payment gateway account and a server to verify each payment before an order is marked paid.</span></label><p>Total payable: <b>${R(t.total)}</b></p><button class="btn o" onclick="S.step=3;render()">Back</button> <button class="btn" onclick="placeOrder()">Place order</button>`;
  }
  return `<h1 style="font-size:44px">Checkout</h1><div class="chips">${steps.map((s, i) => `<span class="chip ${st === i + 1 ? 'on' : ''}">${i + 1}. ${s}</span>`).join('')}</div><div class="panel">${b}</div>`;
}

function co1(e) {
  e.preventDefault();
  S.co.info = { name: $('#n').value.trim(), email: $('#e').value.trim(), phone: $('#p').value.trim() };
  if (!/^[0-9+\-\s]{7,15}$/.test(S.co.info.phone)) { toast('Enter a valid phone number', 1); return false; }
  S.step = 2; render(); return false;
}
function co2(e) {
  e.preventDefault();
  S.co.addr = { country: $('#co').value.trim(), city: $('#ci').value.trim(), area: $('#ar').value.trim(), line: $('#ad').value.trim(), zip: $('#pc').value.trim() };
  S.step = 3; render(); return false;
}

function placeOrder() {
  const c = cart();
  if (!c.length) return go('cart');
  for (const i of c) {
    const p = P.find(x => x.id === i.id);
    if (!p || p.stock < i.q) {
      toast(`${p ? p.name : 'An item'} no longer has enough stock`, 1);
      return go('cart');
    }
  }
  const t = tot();
  const o = {
    id: 'NR' + Date.now().toString().slice(-8),
    uid: U,
    date: new Date().toISOString(),
    info: S.co.info, addr: S.co.addr,
    items: c.map(i => { const p = P.find(x => x.id === i.id); return { id: p.id, name: p.name, size: i.size, color: i.color, q: i.q, price: fp(p) }; }),
    sub: t.sub, disc: t.disc, del: t.del, total: t.total,
    coupon: t.cp ? t.cp.code : '',
    pay: 'cod', payStatus: 'Pending', status: 'Processing'
  };
  c.forEach(i => { const p = P.find(x => x.id === i.id); p.stock -= i.q; p.sold += i.q; });
  savP();
  const all = orders(); all.unshift(o); ls.s('orders', all);
  setCart([]);
  ls.s('coupon', '');
  S.co = { pay: 'cod', info: {}, addr: {} };
  S.step = 1;
  go('done', { oid: o.id });
}

function doneV() {
  const o = orders().find(x => x.id === S.oid);
  if (!o) return home();
  return `<div class="panel"><h1 style="font-size:44px">Thank you, order placed</h1><p>Your order number is <b>${esc(o.id)}</b>. We will deliver to ${esc(o.addr.line)}, ${esc(o.addr.area)}, ${esc(o.addr.city)} within 2–5 working days.</p><p>Total to pay on delivery: <b>${R(o.total)}</b></p><button class="btn" onclick="go('account',{at:'orders'})">View my orders</button> <button class="btn o" onclick="shop('')">Keep shopping</button></div>`;
}

async function doLogin(e) {
  e.preventDefault();
  const em = $('#le').value.trim().toLowerCase(), pw = await sha($('#lp').value);
  const u = users().find(x => x.email === em && x.pass === pw);
  if (!u) return toast('Invalid email or password', 1);
  U = u.email; ls.s('session', U); toast('Signed in');
  const nxt = S.next || 'account'; S.next = ''; go(nxt);
  return false;
}

async function doReg(e) {
  e.preventDefault();
  const name = $('#rn').value.trim(), email = $('#re').value.trim().toLowerCase(), pass = await sha($('#rp').value);
  const us = users();
  if (us.some(x => x.email === email)) return toast('An account with this email already exists', 1);
  const g = ls.g('cart:guest', []), gw = ls.g('wish:guest', []);
  us.push({ name, email, phone: $('#rph').value.trim(), pass, role: us.length ? 'customer' : 'admin', addrs: [] });
  ls.s('users', us);
  U = email; ls.s('session', U);
  if (g.length) { ls.s('cart:' + U, g); ls.s('cart:guest', []); }
  if (gw.length) { ls.s('wish:' + U, gw); ls.s('wish:guest', []); }
  toast('Account created');
  const nxt = S.next || 'account'; S.next = ''; go(nxt);
  return false;
}

function logout() { U = null; ls.s('session', null); toast('Signed out'); go('home'); }

function accV() {
  if (!U || !me()) {
    return `<div class="two"><div class="panel"><h2>Sign in</h2><form onsubmit="return doLogin(event)">${fld('Email', 'le', '', 'email')}${fld('Password', 'lp', '', 'password')}<br><button class="btn">Sign in</button></form></div>
    <div class="panel"><h2>Create account</h2><form onsubmit="return doReg(event)">${fld('Full name', 'rn')}${fld('Email', 're', '', 'email')}${fld('Phone', 'rph', '', 'tel')}${fld('Password', 'rp', '', 'password')}<br><button class="btn">Create account</button></form></div></div>`;
  }
  const m = me();
  const myO = orders().filter(o => o.uid === U);
  const wP = wish().map(id => P.find(p => p.id === id)).filter(Boolean);
  let body = '';
  if (S.at === 'orders') {
    body = myO.length ? myO.map(o => `<div class="panel" style="margin-bottom:10px"><b>Order ${esc(o.id)}</b> · <span class="mut">${new Date(o.date).toLocaleDateString()}</span> · <b>${esc(o.status)}</b> (${esc(o.payStatus)})<p>${o.items.map(i => `${esc(i.name)} (${i.size}, ${i.color}) × ${i.q}`).join('<br>')}</p><p><b>Total: ${R(o.total)}</b></p></div>`).join('') : '<div class="panel"><p class="mut">No orders yet.</p><button class="btn" onclick="shop(\'\')">Start shopping</button></div>';
  } else if (S.at === 'wish') {
    body = wP.length ? `<div class="grid">${wP.map(card).join('')}</div>` : '<div class="panel"><p class="mut">Your wishlist is empty.</p></div>';
  } else if (S.at === 'prof') {
    body = `<div class="panel"><form onsubmit="return saveProf(event)">${fld('Full name', 'pn', m.name)}${fld('Email', 'pe', m.email, 'email')}${fld('Phone', 'pp', m.phone, 'tel')}<br><button class="btn">Save changes</button></form></div>`;
  }
  return `<div class="sh"><h1 style="font-size:44px">Hello, ${esc(m.name.split(' ')[0])}</h1><div>${isAdmin() ? `<button class="btn o sm" onclick="go('admin')">Admin</button> ` : ''}<button class="btn o sm" onclick="logout()">Sign out</button></div></div>
  <div class="chips"><span class="chip ${S.at === 'orders' ? 'on' : ''}" onclick="S.at='orders';render()">Orders (${myO.length})</span><span class="chip ${S.at === 'wish' ? 'on' : ''}" onclick="S.at='wish';render()">Wishlist (${wP.length})</span><span class="chip ${S.at === 'prof' ? 'on' : ''}" onclick="S.at='prof';render()">Profile</span></div>${body}`;
}

function saveProf(e) {
  e.preventDefault();
  const us = users(), idx = us.findIndex(x => x.email === U);
  if (idx < 0) return false;
  us[idx].name = $('#pn').value.trim();
  us[idx].phone = $('#pp').value.trim();
  ls.s('users', us);
  toast('Profile updated'); render(); return false;
}

function admV() {
  if (!isAdmin()) return '<div class="panel"><b>Admin access only.</b></div>';
  const allO = orders();
  const rev = allO.reduce((a, o) => a + o.total, 0);
  return `<h1 style="font-size:44px">Admin dashboard</h1><div class="tiles"><div class="panel"><span class="mut">Products</span><h2>${P.length}</h2></div><div class="panel"><span class="mut">Orders</span><h2>${allO.length}</h2></div><div class="panel"><span class="mut">Revenue</span><h2>${R(rev)}</h2></div></div>
  <section><h2>Recent orders</h2>${allO.length ? allO.map(o => `<div class="panel" style="margin-bottom:10px"><b>${esc(o.id)}</b> · ${esc(o.info?.name || '')} · ${R(o.total)} · <select onchange="setOrdSt('${o.id}',this.value)">${['Processing', 'Shipped', 'Delivered', 'Cancelled'].map(s => `<option ${o.status === s ? 'selected' : ''}>${s}</option>`).join('')}</select></div>`).join('') : '<p class="mut">No orders placed yet.</p>'}</section>`;
}

function setOrdSt(id, st) {
  const all = orders(), o = all.find(x => x.id === id);
  if (o) { o.status = st; ls.s('orders', all); toast('Order status updated'); }
}

function pageV() {
  const pages = {
    about: ['About Maison', 'Maison brings tailored eastern and western silhouettes together with thoughtful fabrics and clean finishing.'],
    contact: ['Contact us', 'Email: support@maison.pk · WhatsApp: +92 300 0000000 · Mon–Sat, 10 AM – 7 PM.'],
    shipping: ['Shipping & Returns', 'Standard delivery across Pakistan takes 2–5 working days (Rs 250, free over Rs 5,000). Exchanges accepted within 7 days.'],
    privacy: ['Privacy Policy', 'Your account, bag, and order details are stored locally in your browser for this storefront preview.']
  };
  const [t, b] = pages[S.pg] || pages.about;
  return `<div class="panel"><h1 style="font-size:44px">${t}</h1><p>${b}</p></div>`;
}

render();