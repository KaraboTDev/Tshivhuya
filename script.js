"use strict";

/* =====================================================================
   1. EDIT ME: business details, image paths and WhatsApp number
   ===================================================================== */
const CONFIG = {
  brand: "Tshivhuya",
  whatsapp: "27000000000", // digits only, with country code (e.g. 27821234567)
  phone: "[Contact number]",
  address: "[Physical address]",
  hours: [
    ["Monday – Friday", "[Opening hours]"],
    ["Saturday", "[Opening hours]"],
    ["Sunday & public holidays", "[Opening hours]"],
  ],
  mapsEmbed: "", // paste a Google Maps "embed" URL here
  instagram: "https://www.instagram.com/",
  facebook: "https://www.facebook.com/",
  // Leave "" to use the built-in placeholder. Or set e.g. "images/hero.jpg"
  images: {
    hero: "images/Hero.jpg",
    ingredients: "images/food colouring.jpg",
    tools: "images/spatula1.jpg",
    cake: "images/topper.jpg",
    featured: "images/sprinkles.jpg",
    story: "images/fondant.jpg",
    storyDetail: "images/edible pearls.jpg",
  },
  productImages: {
    "Food Colouring & Flavouring": "images/food colouring.jpg",
    "Fondant & Icing": "images/fondant.jpg",
    "Baking Ingredients": "images/baking powder.jpg",
    "Decorations & Toppings": "images/sprinkles.jpg",
    "Baking Tools": "images/spatula1.jpg",
    "Baking Equipment": "images/baking pan different shapes.jpg",
    Packaging: "images/cake box.jpg",
    "Other Supplies": "images/dessert toppings.jpg",
  },
  featured: ["Fondant", "Cake toppers", "Cake turntables"], // product names shown in "Featured"
};

/* =====================================================================
   2. EDIT ME: product catalogue (no prices). Add image: "images/x.jpg"
   ===================================================================== */
const CATALOGUE = [
  {
    category: "Food Colouring & Flavouring",
    items: [
      {
        name: "Colour gels",
        description: "Gel colours for tinting icing, buttercream and batter.",
        image: "images/food colouring.jpg",
      },
      {
        name: "Food colourants",
        description: "Food colourants for cakes, icing and decorations.",
        image: "images/food colouring.jpg",
      },
      {
        name: "Barco colouring",
        description: "Barco colouring for baking and decorating.",
        brand: "Barco",
        image: "images/barco food colouring.jpg",
      },
      {
        name: "Baking essences",
        description: "Essences to flavour cakes, icing and desserts.",
        image: "images/essence.jpg",
      },
    ],
  },
  {
    category: "Fondant & Icing",
    items: [
      {
        name: "Fondant",
        description: "Fondant for covering cakes and modelling decorations.",
        image: "images/fondant.jpg",
      },
      {
        name: "Ready-to-roll icing",
        description: "Ready-to-roll icing for smooth cake coverings.",
        image: "images/ready to roll icing.jpg",
      },
      {
        name: "Icing sugar",
        description: "Icing sugar for icings, glazes and dusting.",
        image: "images/icing sugar.jpg",
      },
      {
        name: "Food glue",
        description: "Food glue for sticking edible decorations in place.",
        image: "images/food glue.jpg",
      },
    ],
  },
  {
    category: "Baking Ingredients",
    items: [
      {
        name: "Baking powder",
        description: "A raising agent for cakes, muffins and bakes.",
        image: "images/baking powder.jpg",
      },
      {
        name: "Cocoa powder",
        description: "Cocoa powder for chocolate cakes, icing and desserts.",
        image: "images/cocoa powder.jpg",
      },
      {
        name: "Coconut mix",
        description: "Coconut mix for baking and decorating.",
        image: "images/coconut mix.jpg",
      },
      {
        name: "Butter",
        description: "Butter for baking, buttercream and fillings.",
        image: "images/butter.jpg",
      },
      {
        name: "CMC",
        description: "CMC for firming fondant and modelling paste.",
        image: "images/cmc.jpg",
      },
      {
        name: "Ovalette",
        description: "Ovalette for light, airy sponge cakes.",
        image: "images/ovalette.jpg",
      },
    ],
  },
  {
    category: "Decorations & Toppings",
    items: [
      {
        name: "Sprinkles",
        description: "Sprinkles to add colour and texture to any bake.",
        image: "images/sprinkles.jpg",
      },
      {
        name: "Edible pearls",
        description: "Edible pearls for finishing cakes and cupcakes.",
        image: "images/edible pearls.jpg",
      },
      {
        name: "Vermicelli",
        description: "Vermicelli for topping cakes, cupcakes and desserts.",
        image: "images/vermicelli.jpg",
      },
      {
        name: "Cake toppers",
        description: "Cake toppers to finish a celebration cake.",
        image: "images/topper.jpg",
      },
      {
        name: "Edible metallic leaf",
        description: "Edible metallic leaf for a luxe finishing touch.",
        image: "images/edible leaf.jpg",
      },
    ],
  },
  {
    category: "Baking Tools",
    items: [
      {
        name: "Spatulas",
        description: "Spatulas for mixing, scraping and spreading.",
        image: "images/spatula1.jpg",
      },
      {
        name: "Decorating spatulas",
        description: "Decorating spatulas for smoothing and lifting cake decorations.",
        image: "images/spatula2.jpg",
      },
      {
        name: "Whisks",
        description: "Whisks for batters, creams and icings.",
        image: "images/whisk.jpg",
      },
      {
        name: "Piping bags",
        description: "Piping bags for icing, buttercream and fillings.",
        image: "images/piping bag.jpg",
      },
      {
        name: "Cookie cutters",
        description: "Cookie cutters for biscuits, fondant and pastry.",
        image: "images/moulds.jpg",
      },
      {
        name: "Cake turntables",
        description: "Turntables for smooth icing and easy decorating.",
        image: "images/turntable.jpg",
      },
    ],
  },
  {
    category: "Baking Equipment",
    items: [
      {
        name: "Baking pans",
        description: "Baking pans for cakes, loaves and traybakes.",
        image: "images/baking pan different shapes.jpg",
      },
      {
        name: "Moulds",
        description: "Moulds for chocolate, fondant and baked shapes.",
        image: "images/moulds.jpg",
      },
      {
        name: "Cake boards",
        description: "Cake boards to support and present your cakes.",
        image: "images/cake boards.jpg",
      },
      {
        name: "Dummy cakes",
        description: "Dummy cakes for practising and display designs.",
        image: "images/dummy cakes.jpg",
      },
    ],
  },
  {
    category: "Packaging",
    items: [
      {
        name: "Cake boxes",
        description: "Cake boxes for safe transport and presentation.",
        image: "images/cake box.jpg",
      },
      {
        name: "Foil containers",
        description: "Foil containers for baking, storing and takeaways.",
        image: "images/foil containers.jpg",
      },
      {
        name: "Cake packaging",
        description: "Packaging to present and protect your creations.",
        image: "images/pic11.jpeg",
      },
      {
        name: "Plastic forks",
        description: "Plastic forks for serving cakes and desserts.",
        image: "images/plastic cakes.jpg",
      },
    ],
  },
  {
    category: "Other Supplies",
    items: [
      {
        name: "Ribbon",
        description: "Ribbon to trim cake boards and boxes.",
        image: "images/ribbon.jpg",
      },
      {
        name: "Dowel rods",
        description: "Dowel rods to support tiered cakes.",
        image: "images/dowel rods.jpg",
      },
      {
        name: "Birthday crowns",
        description: "Birthday crowns to add to a celebration.",
        image: "images/birthday crown.jpg",
      },
      {
        name: "Isomalt",
        description: "Isomalt for sugar work and decorative pieces.",
        image: "images/isomalt.jpg",
      },
      {
        name: "Dessert toppings",
        description: "Dessert toppings to finish sweet treats.",
        image: "images/dessert toppings.jpg",
      },
    ],
  },
];

/* =====================================================================
   3. Rendering logic (you shouldn't need to edit below)
   ===================================================================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const PRODUCTS = CATALOGUE.flatMap((c, ci) =>
  c.items.map((it, i) => ({
    ...it,
    category: c.category,
    id: ci * 100 + i,
    ci,
  })),
);
const CATS = CATALOGUE.map((c) => c.category);
const esc = (s) =>
  String(s).replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );
const waLink = (text) =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;

/* ---- placeholder artwork (used until you add real photos) ---- */
function placeholder(kind, label, seed = 7) {
  let s = seed * 9301 + 49297;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const C = ["#EFCB79", "#B85D3F", "#89947A", "#F8F1E5", "#553421", "#F0E6D6"],
    c = () => C[Math.floor(r() * C.length)];
  const BG = {
    hero: ["#3a2619", "#1a120e"],
    ingredients: ["#EFD9B0", "#D8B889"],
    tools: ["#9BA68C", "#76826a"],
    cake: ["#F3E9D9", "#E2CDB0"],
    story: ["#6a4029", "#3b2416"],
    featured: ["#EFCB79", "#DDAE50"],
    layer: null,
  }[kind] || ["#F0E6D6", "#E3D2B8"];
  const W = kind === "hero" ? 1600 : 900,
    H = kind === "hero" ? 1000 : 1125,
    prod = kind === "product";
  let o = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">`;
  if (BG)
    o += `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${BG[0]}"/><stop offset="1" stop-color="${BG[1]}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#g)"/>`;
  if (BG)
    for (let i = 0; i < 4; i++)
      o += `<circle cx="${r() * W}" cy="${r() * H}" r="${70 + r() * 150}" fill="${c()}" opacity=".3"/>`;
  for (let i = 0; i < (prod ? 1 : 5); i++) {
    const w = prod ? 300 : 120 + r() * 120,
      h = w * (1.1 + r() * 0.5),
      x = prod ? W / 2 - w / 2 : r() * (W - w),
      y = prod ? H * 0.3 : H * 0.25 + r() * H * 0.5;
    o += `<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="16" fill="${c()}"/><rect x="${w * 0.1}" y="-28" width="${w * 0.8}" height="34" rx="6" fill="#241B16" opacity=".85"/></g>`;
  }
  for (let i = 0; i < (prod ? 26 : 80); i++) {
    const x = r() * W,
      y = r() * H;
    o += `<rect x="${x}" y="${y}" width="34" height="10" rx="5" fill="${c()}" transform="rotate(${r() * 180} ${x} ${y})"/>`;
  }
  if (kind === "cake") {
    [
      [520, "#F8F1E5"],
      [400, "#EFCB79"],
      [280, "#B85D3F"],
    ].forEach(([w, f], i) => {
      o += `<rect x="${W / 2 - w / 2}" y="${H * 0.74 - i * 170}" width="${w}" height="160" rx="10" fill="${f}"/><circle cx="${W / 2}" cy="${H * 0.74 - i * 170}" r="16" fill="#553421"/>`;
    });
  }
  const text = esc(label).toUpperCase();
  o += `<text x="${prod ? W / 2 : 40}" y="${H - 46}" ${prod ? 'text-anchor="middle"' : ""} font-family="Arial,sans-serif" font-weight="700" font-size="${prod ? 38 : 22}" letter-spacing="3" fill="#241B16" opacity=".6">${prod ? text : "PLACEHOLDER · " + text}</text>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(o + "</svg>");
}
function setImg(img, key, kind, label, seed) {
  const fallback = () => {
    img.onerror = null;
    img.src = placeholder(kind, label, seed);
  };
  const src = key && CONFIG.images[key];
  img.onerror = fallback;
  img.decoding = "async";
  if (src) img.src = src;
  else fallback();
}
$$("img[data-img]").forEach((img) =>
  setImg(
    img,
    img.dataset.img,
    img.dataset.kind,
    img.dataset.img,
    +img.dataset.seed || 7,
  ),
);

/* ---- smooth scrolling (Lenis, with native fallback) ---- */
let lenis = null;
try {
  if (window.Lenis && !reduce) {
    lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    const raf = (t) => {
      lenis.raf(t);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
    lenis.on("scroll", queueUpdate);
  }
} catch (e) {
  lenis = null;
}
if (!lenis) {
  document.documentElement.classList.add("native");
  addEventListener("scroll", queueUpdate, { passive: true });
}
function scrollToEl(el) {
  if (lenis)
    lenis.scrollTo(el, {
      offset:
        el.id === "home"
          ? 0
          : -parseInt(
              getComputedStyle(document.documentElement).getPropertyValue(
                "--nav",
              ),
            ) + 1,
    });
  else
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}
const lockScroll = (on) => {
  document.body.classList.toggle("lock", on);
  if (lenis) on ? lenis.stop() : lenis.start();
};

/* ---- scroll updates: nav state, parallax, story scenes ---- */
const nav = $("#nav"),
  story = $("#story"),
  scenes = $$(".scene"),
  dots = $$(".dots i");
const para = new Set();
const pio = new IntersectionObserver(
  (es) =>
    es.forEach((e) =>
      e.isIntersecting ? para.add(e.target) : para.delete(e.target),
    ),
  { rootMargin: "20% 0px" },
);
if (!reduce) $$("[data-speed]").forEach((el) => pio.observe(el));
let storyOn = false;
new IntersectionObserver(([e]) => {
  storyOn = e.isIntersecting;
  queueUpdate();
}).observe(story);
let ticking = false;
function queueUpdate() {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(update);
  }
}
function update() {
  ticking = false;
  nav.classList.toggle("solid", scrollY > 40);
  const vh = innerHeight;
  para.forEach((el) => {
    const r = el.getBoundingClientRect(),
      k = parseFloat(el.dataset.speed);
    el.style.transform = `translate3d(0,${((r.top + r.height / 2 - vh / 2) * -k).toFixed(1)}px,0)`;
  });
  if (storyOn) {
    const r = story.getBoundingClientRect(),
      p = Math.min(1, Math.max(0, -r.top / (r.height - vh))),
      x = p * 3;
    scenes.forEach((sc, i) => {
      const d = x - (i + 0.5),
        o = Math.min(1, Math.max(0, 1.6 - Math.abs(d) * 2.2));
      sc.style.opacity = o.toFixed(3);
      sc.style.visibility = o < 0.01 ? "hidden" : "visible";
      sc.firstElementChild.style.transform = `scale(${(1.14 - 0.1 * Math.min(1, Math.max(0, x - i))).toFixed(3)})`;
      sc.querySelector(".tx").style.transform =
        `translateY(${(d * 36).toFixed(1)}px)`;
    });
    const a = Math.min(2, Math.floor(x));
    dots.forEach((d, i) => d.classList.toggle("on", i === a));
  }
}

/* ---- headings split into lines, then reveals ---- */
$$("[data-lines]").forEach((h) => {
  h.setAttribute("aria-label", h.textContent.trim());
  h.innerHTML = h.dataset.lines
    .split("|")
    .map(
      (t, i) =>
        `<span class="ln" aria-hidden="true"><span style="--i:${i}">${t}</span></span>`,
    )
    .join("");
});
function reveals() {
  const els = $$("[data-reveal],[data-lines]");
  if (reduce || !("IntersectionObserver" in window)) {
    els.forEach((e) => e.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver(
    (es) =>
      es
        .filter((e) => e.isIntersecting)
        .forEach((e, i) => {
          const d = e.target.dataset.delay ? +e.target.dataset.delay : i * 90;
          if (e.target.hasAttribute("data-lines"))
            e.target.style.setProperty("--d", d / 1000 + "s");
          else e.target.style.transitionDelay = d + "ms";
          e.target.classList.add("in");
          io.unobserve(e.target);
        }),
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
  );
  els.forEach((e) => io.observe(e));
}

/* ---- hero intro (Web Animations API) ---- */
function heroIntro() {
  if (reduce || !Element.prototype.animate) return;
  $(".hero-media").animate([{ opacity: 0 }, { opacity: 1 }], {
    duration: 1600,
    easing: "ease-out",
  });
  nav.animate(
    [
      { opacity: 0, transform: "translateY(-16px)" },
      { opacity: 1, transform: "none" },
    ],
    {
      duration: 900,
      delay: 500,
      easing: "cubic-bezier(.2,.7,.2,1)",
      fill: "backwards",
    },
  );
}

/* ---- mobile menu ---- */
const burger = $("#burger"),
  mmenu = $("#mmenu");
function setMenu(open) {
  mmenu.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  lockScroll(open);
  if (open) $("a", mmenu).focus({ preventScroll: true });
}
burger.addEventListener("click", () =>
  setMenu(!mmenu.classList.contains("open")),
);
matchMedia("(min-width:901px)").addEventListener(
  "change",
  (e) => e.matches && mmenu.classList.contains("open") && setMenu(false),
);

/* ---- catalogue ---- */
const state = { cat: "All", q: "" };
const grid = $("#grid"),
  chipsBox = $("#chips"),
  count = $("#count");
function cardHTML(p) {
  const msg = waLink(
    `Hi ${CONFIG.brand}, I'd like to enquire about: ${p.name} (${p.category}).`,
  );
  return `<article class="card pre"><button class="card-open" type="button" data-id="${p.id}" aria-label="View details: ${esc(p.name)}">
    <div class="pxw"><img data-p="${p.id}" loading="lazy" alt="${esc(p.name)}" width="900" height="1125"></div>
    <div class="b"><p class="cat">${esc(p.category)}</p><h3>${esc(p.name)}</h3></div></button>
    <a class="enq" href="${msg}" target="_blank" rel="noopener" aria-label="Enquire about ${esc(p.name)} on WhatsApp"><span>ENQUIRE</span><span aria-hidden="true">&nearr;</span></a></article>`;
}
function hydrate(root) {
  $$("img[data-p]", root).forEach((img) => {
    const p = PRODUCTS.find((x) => x.id == img.dataset.p);
    setImg(img, null, "product", p.name, p.id + 3);
    const productImage = p.image || CONFIG.productImages[p.category];
    if (productImage) {
      img.onerror = () => {
        img.onerror = null;
        img.src = placeholder("product", p.name, p.id + 3);
      };
      img.src = productImage;
    }
    img.removeAttribute("data-p");
  });
  const cards = $$(".card.pre", root);
  requestAnimationFrame(() =>
    requestAnimationFrame(() =>
      cards.forEach((c, i) => {
        c.style.transitionDelay = Math.min(i, 12) * 35 + "ms";
        c.classList.remove("pre");
      }),
    ),
  );
}
function filtered() {
  const q = state.q.trim().toLowerCase();
  return PRODUCTS.filter(
    (p) =>
      (state.cat === "All" || p.category === state.cat) &&
      (!q ||
        [p.name, p.category, p.description, p.brand || ""]
          .join(" ")
          .toLowerCase()
          .includes(q)),
  );
}
let swap;
function renderGrid(animate = true) {
  const list = filtered();
  const paint = () => {
    grid.innerHTML = list.length
      ? list.map(cardHTML).join("")
      : `<p class="empty">No products match your search. Try another word or category.</p>`;
    count.textContent = `${list.length} item${list.length === 1 ? "" : "s"}`;
    hydrate(grid);
  };
  clearTimeout(swap);
  if (animate && !reduce) {
    $$(".card", grid).forEach((c) => c.classList.add("pre"));
    swap = setTimeout(paint, 220);
  } else paint();
}
function renderChips() {
  chipsBox.innerHTML = ["All", ...CATS]
    .map(
      (c) =>
        `<button class="chip" type="button" data-cat="${esc(c)}" aria-pressed="${c === state.cat}">${esc(c)}</button>`,
    )
    .join("");
}
function setCat(c, scroll) {
  state.cat = c;
  renderChips();
  renderGrid();
  if (scroll) scrollToEl($("#products"));
}
chipsBox.addEventListener("click", (e) => {
  const b = e.target.closest(".chip");
  if (b) setCat(b.dataset.cat);
});
$("#q").addEventListener("input", (e) => {
  state.q = e.target.value;
  renderGrid();
});
$("#f-cats").innerHTML = CATS.slice(0, 5)
  .map(
    (c) => `<li><a href="#products" data-fcat="${esc(c)}">${esc(c)}</a></li>`,
  )
  .join("");
$("#f-cats").addEventListener("click", (e) => {
  const a = e.target.closest("[data-fcat]");
  if (a) {
    e.preventDefault();
    setCat(a.dataset.fcat, true);
  }
});

/* featured */
const feat = $("#featured");
feat.innerHTML = CONFIG.featured
  .map((n) => PRODUCTS.find((p) => p.name === n))
  .filter(Boolean)
  .map(cardHTML)
  .join("");
hydrate(feat);

/* ---- product modal ---- */
const dlg = $("#modal");
let lastFocus = null;
function openModal(id) {
  const p = PRODUCTS.find((x) => x.id == id);
  if (!p) return;
  lastFocus = document.activeElement;
  $("#m-cat").textContent = p.category;
  $("#m-name").textContent = p.name;
  $("#m-desc").textContent = p.description || "";
  const b = $("#m-brand");
  b.hidden = !p.brand;
  b.textContent = p.brand ? "Brand: " + p.brand : "";
  const img = $("#m-img");
  img.alt = p.name;
  img.onerror = () => {
    img.onerror = null;
    img.src = placeholder("product", p.name, p.id + 3);
  };
  const productImage = p.image || CONFIG.productImages[p.category];
  img.src = productImage || placeholder("product", p.name, p.id + 3);
  $("#m-enq").href = waLink(
    `Hi ${CONFIG.brand}, I'd like to enquire about: ${p.name} (${p.category}).`,
  );
  dlg.showModal();
  lockScroll(true);
  requestAnimationFrame(() => dlg.classList.add("open"));
}
function closeModal() {
  dlg.classList.remove("open");
  setTimeout(
    () => {
      dlg.close();
      lockScroll(false);
      lastFocus && lastFocus.focus({ preventScroll: true });
    },
    reduce ? 0 : 320,
  );
}
document.addEventListener("click", (e) => {
  const o = e.target.closest(".card-open");
  if (o) openModal(o.dataset.id);
});
$("#m-x").addEventListener("click", closeModal);
dlg.addEventListener("click", (e) => {
  if (!e.target.closest(".m-box")) closeModal();
});
dlg.addEventListener("cancel", (e) => {
  e.preventDefault();
  closeModal();
});

/* ---- links, WhatsApp, visit details ---- */
$$("[data-wa]").forEach((a) => {
  a.href = waLink(`Hi ${CONFIG.brand}, I'd like to make an enquiry.`);
  a.target = "_blank";
  a.rel = "noopener";
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && mmenu.classList.contains("open")) {
    setMenu(false);
    burger.focus();
  }
});
document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="#"]:not([data-wa]):not([data-fcat])');
  if (!a) return;
  const el = a.getAttribute("href").length > 1 && $(a.getAttribute("href"));
  if (!el) return;
  e.preventDefault();
  if (mmenu.classList.contains("open")) setMenu(false);
  requestAnimationFrame(() => {
    scrollToEl(el);
    history.replaceState(null, "", a.getAttribute("href"));
  });
});
const links = $$(".nav-l a[href^='#'], .mmenu nav a");
const sio = new IntersectionObserver(
  (es) =>
    es.forEach(
      (e) =>
        e.isIntersecting &&
        links.forEach((l) =>
          l.setAttribute(
            "aria-current",
            l.getAttribute("href") === "#" + e.target.id,
          ),
        ),
    ),
  { rootMargin: "-45% 0px -50% 0px" },
);
$$("main section[id]").forEach((s) => sio.observe(s));

const placeholderish = (v) =>
  /^\[/.test(v) || CONFIG.whatsapp === "27000000000";
$("#v-addr").textContent = CONFIG.address;
$("#v-phone").textContent = CONFIG.phone;
$("#v-wa").textContent =
  CONFIG.whatsapp === "27000000000"
    ? "[WhatsApp number]"
    : "+" + CONFIG.whatsapp;
$("#v-hours").innerHTML = CONFIG.hours
  .map(([d, t]) => `<li><span>${esc(d)}</span><span>${esc(t)}</span></li>`)
  .join("");
$("#directions").href = /^\[/.test(CONFIG.address)
  ? "https://www.google.com/maps"
  : "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(CONFIG.address);
if (placeholderish(CONFIG.address)) $("#v-note").hidden = false;
if (CONFIG.mapsEmbed)
  $("#map").innerHTML =
    `<iframe src="${esc(CONFIG.mapsEmbed)}" loading="lazy" title="Map showing the Tshivhuya store location" referrerpolicy="no-referrer-when-downgrade"></iframe>`;
$("#f-ig").href = CONFIG.instagram;
$("#f-fb").href = CONFIG.facebook;
$("#year").textContent = new Date().getFullYear();

/* ---- start ---- */
renderChips();
renderGrid(false);
heroIntro();
reveals();
update();
