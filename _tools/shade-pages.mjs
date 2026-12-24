// Builds the four shade pages: /blonde-pearl/, /icy-cool-blonde/, /silver-ash-blonde/ and /irish-copper/.
//
// Prices, Amazon links and the shade data come from window.BLONDZ in index.html, and the header, footer and icons are
// copied from index.html too. Edit them there and run this again from the site folder:
//   node _tools/shade-pages.mjs
// The words of each page live in shade-words.mjs. GitHub Pages does not publish folders that start with "_".
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { PAGES, COMPARE, FORMULA, UPDATED } from "./shade-words.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://www.blondzonly.com";

const home = fs.readFileSync(path.join(ROOT, "index.html"), "utf8").replace(/\r\n/g, "\n");
const pick = (re, what) => { const m = home.match(re); if (!m) throw new Error(`index.html: ${what} not found`); return m[1] ?? m[0]; };
const B = vm.runInNewContext("(" + pick(/window\.BLONDZ = (\{[\s\S]*?\n\});/, "window.BLONDZ") + ")");
const HOME_LD = JSON.parse(pick(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/, "structured data"))["@graph"];
const SHADE = Object.fromEntries(B.shades.map((s) => [s.id, s]));
const US = B.regions.us;

const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const url = (id) => `${SITE}${SHADE[id].page}`;
const asin = (s) => s.amazon.us.match(/\/dp\/([A-Z0-9]{10})/)[1];
const linked = (t) => esc(t).replace(/\{([a-z-]+)\}/g, (_, id) => `<a href="${SHADE[id].page}">${SHADE[id].name}</a>`);
const plain = (t) => t.replace(/\{([a-z-]+)\}/g, (_, id) => SHADE[id].name);
const srcset = (id, side) => `/assets/img/ba-${id}-${side}-sm.webp 720w, /assets/img/ba-${id}-${side}.webp 1119w`;
const bottleSet = (s) => [560, 740].map((h) => `/assets/img/bottle-${s.id}-${h}.webp ${Math.round((s.bottleWidth * h) / 1100)}w`)
  .concat(`/assets/img/bottle-${s.id}.webp ${s.bottleWidth}w`).join(", ");

/* ---------- color wheel: the pair that cancels out is lit, and the hair that is left sits in the middle ---------- */
const HUES = ["#F3D23C", "#F0B23A", "#EA8B35", "#DF6437", "#CF4242", "#A93A70", "#7B3FA3", "#5747AB", "#3B67B6", "#3C909D", "#5CA65B", "#AAC14B"];
function wheel(id, w) {
  const R = 196, r = 122;
  const pt = (d, rr) => `${(250 + rr * Math.cos((d * Math.PI) / 180)).toFixed(1)} ${(250 + rr * Math.sin((d * Math.PI) / 180)).toFixed(1)}`;
  const segments = HUES.map((color, i) => {
    const on = w.on.includes(i), mid = -90 + i * 30 + w.turn, a = mid - 14.2, b = mid + 14.2, out = on ? R + 12 : R;
    return `<path d="M${pt(a, out)}A${out} ${out} 0 0 1 ${pt(b, out)}L${pt(b, r)}A${r} ${r} 0 0 0 ${pt(a, r)}Z" fill="${color}"${on ? "" : ' opacity=".26"'}/>`;
  }).join("");
  return `<figure class="wheel">
        <svg viewBox="0 0 500 500" role="img" aria-label="Color wheel with ${w.top.toLowerCase()} at the top and ${w.bottom.toLowerCase()} at the bottom. They are opposite each other, so they cancel out.">
          <clipPath id="wheel-c"><circle cx="250" cy="250" r="88"/></clipPath>
          ${segments}
          <image href="/assets/img/hair-${id}.webp" x="162" y="162" width="176" height="176" clip-path="url(#wheel-c)"/>
          <path d="M250 133v20m-6-6 6 6 6-6M250 367v-20m-6 6 6-6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="250" y="26" text-anchor="middle">${w.top}</text>
          <text x="250" y="492" text-anchor="middle">${w.bottom}</text>
        </svg>
        <figcaption>Opposite colors cancel out. In the middle, the tone that is left (illustrative).</figcaption>
      </figure>`;
}

/* ---------- pieces shared with the home page ---------- */
const sprite = pick(/<svg width="0" height="0"[\s\S]*?\n<\/svg>/, "icons");
const announce = pick(/<aside class="announce"[\s\S]*?<\/aside>/, "announcement").replace('href="#reviews"', 'href="/#reviews"');
const header = pick(/<header class="site-header">[\s\S]*?<\/header>/, "header")
  .replace('href="#top" aria-label="Blondz Only, back to top"', 'href="/" aria-label="Blondz Only, home"')
  .replace('href="#shades"', 'href="/#shades"').replace('href="#results"', 'href="/#results"').replace('href="#reviews"', 'href="/#reviews"');
const footer = pick(/<footer class="site-footer">[\s\S]*?<\/footer>/, "footer");
const buybar = pick(/<aside class="buybar"[\s\S]*?<\/aside>/, "buy bar");
const dialog = pick(/<dialog class="lightbox"[\s\S]*?<\/dialog>/, "photo viewer");
const lost = (announce + header + footer + buybar + dialog).match(/<a [^>]*href="#(?!how")[^"]*"/);
if (lost) throw new Error(`This link would not work outside the home page: ${lost[0]}`);

// The shared pieces come with Blonde Pearl: point them to the shade of the page.
const forShade = (html, s) => html
  .split(esc(SHADE["blonde-pearl"].amazon.us)).join(esc(s.amazon.us))
  .replace(/(js-buy-name">, |js-buybar-name">)Blonde Pearl/g, `$1${s.name}`)
  .replace(/(js-buybar-price">)[^<]*/, `$1${s.price.us}, ${US.sizeShort}`)
  .replace(/src="assets\/img\/swatch-blonde-pearl\.webp"/, `src="/assets/img/swatch-${s.id}.webp"`);

/* ---------- structured data ---------- */
function jsonld(id, p, s) {
  const u = url(id), org = { "@id": `${SITE}/#organization` };
  const product = HOME_LD.find((n) => n["@type"] === "Product" && n.sku === asin(s));
  const film = HOME_LD.find((n) => n["@id"] === `${SITE}/#video-salon-${id}`);
  if (!product || !film) throw new Error(`index.html: no structured data for ${s.name}`);
  const graph = [
    { "@type": "Organization", ...org, name: "Blondz Only", url: `${SITE}/`, email: "info@blondzonly.com", logo: `${SITE}/images/logo-black.png` },
    { "@type": "WebSite", "@id": `${SITE}/#website`, url: `${SITE}/`, name: "Blondz Only", alternateName: "BlondzOnly", inLanguage: "en", publisher: org },
    {
      "@type": "WebPage", "@id": `${u}#webpage`, url: u, name: p.title, description: p.description, inLanguage: "en", dateModified: UPDATED,
      isPartOf: { "@id": `${SITE}/#website` }, breadcrumb: { "@id": `${u}#breadcrumb` }, mainEntity: { "@id": product["@id"] },
      primaryImageOfPage: `${SITE}/assets/img/og-${id}.jpg`,
    },
    {
      "@type": "BreadcrumbList", "@id": `${u}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Blondz Only", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: s.name, item: u },
      ],
    },
    {
      ...product, url: u, mainEntityOfPage: { "@id": `${u}#webpage` }, // same @id as in the home page: it is the same product
      description: `${plain(p.lede)} With argan oil and biotin.`,
      brand: { "@type": "Brand", "@id": `${SITE}/#brand`, name: "Blondz Only" },
      additionalProperty: [...p.facts, ["Formula", FORMULA], ["Name on the bottle", p.bottle]].map(([name, value]) => ({ "@type": "PropertyValue", name, value })),
      isVariantOf: {
        "@type": "ProductGroup", "@id": `${SITE}/#mask-range`, name: "Blondz Only Hair Masks, 11.8 fl oz (350 ml)", url: `${SITE}/`,
        productGroupID: "blondz-only-hair-mask-350ml", variesBy: ["https://schema.org/color"],
      },
    },
    film,
    {
      "@type": "FAQPage", "@id": `${u}#faq`, url: `${u}#faq`, name: `Questions about ${s.name}`, inLanguage: "en", isPartOf: { "@id": `${u}#webpage` },
      mainEntity: p.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: plain(a) } })),
    },
  ];
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 1).replace(/</g, "\\u003c");
}

/* ---------- Amazon reviews: the ones about this shade first; the card always says which shade it was ----------
   Taken by name from BLONDZ.reviews in index.html. Irish Copper has none of its own yet: only general ones, under another title. */
const REVIEWS = {
  "blonde-pearl": ["Lilly Garcia", "Yaidelys", "Laura vanesa lopez", "Tammi Carol", "Amazon Customer"],
  "icy-cool": ["ingris", "Kirenia Yera Rodriguez", "Tammi Carol", "Dolores Gomez", "Amazon Customer"],
  "silver-ash": ["Amazon Customer", "LINA", "ingris", "Lilly Garcia", "Yaidelys"],
  "irish-copper": ["Lilly Garcia", "Yaidelys"],
};
const reviewsOf = (id) => REVIEWS[id].map((name) => {
  const rv = B.reviews.find((r) => r.name === name);
  if (!rv) throw new Error(`index.html: review by ${name} not found`);
  const at = (f) => (f ? `/${f}` : undefined);
  return { ...rv, shadeName: SHADE[rv.shade]?.name, photo: at(rv.photo), image: at(rv.image) };
});

/* ---------- the page ---------- */
function page(id) {
  const p = PAGES[id], s = SHADE[id], u = url(id);
  const data = { page: "shade", initShade: id, regions: B.regions, shades: [{ ...s, gallery: s.gallery.map((g) => `/${g}`) }], reviews: reviewsOf(id) };
  const sizes = "(max-width: 860px) 88vw, (max-width: 1280px) 50vw, 640px";
  const facts = [
    ...p.facts.map(([k, v]) => [k, esc(v)]),
    ["Formula", esc(FORMULA).replace("pro-vitamin B5", '<span class="nowrap">$&</span>')],
    ["Size", `<span class="js-size">${US.size}</span>`],
    ["Name on the bottle", esc(p.bottle)],
    ["Where to buy", `<a href="${esc(s.amazon.us)}" target="_blank" rel="noopener">Amazon</a> in the United States, <a href="${esc(s.amazon.eu)}" target="_blank" rel="noopener">Amazon UK</a> in the United Kingdom and Europe`],
  ];
  return `<!DOCTYPE html>
<html lang="en" class="no-js">
<head>
<!-- Built by _tools/shade-pages.mjs. Do not edit this file: edit _tools/shade-words.mjs, or window.BLONDZ in index.html, and run it again. -->
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
<meta name="theme-color" content="#FFFFFF">
<link rel="icon" type="image/png" sizes="512x512" href="/images/favicon.png">
<link rel="apple-touch-icon" href="/images/favicon.png">
<link rel="canonical" href="${u}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Blondz Only">
<meta property="og:locale" content="en_US">
<meta property="og:url" content="${u}">
<meta property="og:title" content="${esc(`${s.name}. ${p.h1.join(" ")}`)}">
<meta property="og:description" content="${esc(p.lede)}">
<meta property="og:image" content="${SITE}/assets/img/og-${id}.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(`Illustrative before and after with ${s.name}, with the Blondz Only logo`)}">
<meta name="twitter:card" content="summary_large_image">

<!-- No ratings on purpose: Google forbids marking up ratings collected on other sites (Amazon). -->
<script type="application/ld+json">
${jsonld(id, p, s)}
</script>
<script>window.BLONDZ = ${JSON.stringify(data).replace(/</g, "\\u003c")};</script>
<link rel="preload" as="font" type="font/woff2" href="/assets/fonts/bodoni-moda.woff2" crossorigin>
<link rel="preload" as="font" type="font/woff2" href="/assets/fonts/bodoni-moda-italic.woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/site.css">
<link rel="stylesheet" href="/assets/css/shade.css">
</head>
<body style="--tint:${s.tint};--accent:${s.accent}">
<a class="skip" href="#main">Skip to content</a>

${sprite}

${announce}

${forShade(header, s)}

<main id="main">

  <!-- HERO: what it does, for which hair, and the before/after -->
  <section class="hero hero--shade" id="top" aria-labelledby="hero-title">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Blondz Only</a><span aria-hidden="true">/</span><span aria-current="page">${s.name}</span></nav>
    <div class="hero-title">
      <div class="hero-heading">
        <p class="hero-kicker">${esc(p.kicker)}</p>
        <h1 id="hero-title">${esc(p.h1[0])} <em>${esc(p.h1[1])}</em></h1>
      </div>
    </div>

    <div class="hero-media">
      <div class="ba" style="--pos:50%">
        <img class="ba-img ba-after" src="/assets/img/ba-${id}-after.webp" srcset="${srcset(id, "after")}" sizes="${sizes}" width="1119" height="1600" alt="${esc(s.after)}" fetchpriority="high" draggable="false">
        <img class="ba-img ba-before" src="/assets/img/ba-${id}-before.webp" srcset="${srcset(id, "before")}" sizes="${sizes}" width="1119" height="1600" alt="${esc(s.before)}" draggable="false">
        <span class="ba-tag ba-tag-before" aria-hidden="true">Before</span>
        <span class="ba-tag ba-tag-after" aria-hidden="true">After</span>
        <div class="ba-line">
          <button class="ba-handle" type="button" role="slider" aria-label="Before and after comparison"
                  aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" aria-valuetext="Half before, half after">
            <svg aria-hidden="true"><use href="#i-chev"/></svg>
          </button>
        </div>
      </div>
      <p class="ba-note">Drag the line to compare. Results shown are illustrative.</p>
    </div>

    <nav class="hero-chips" aria-label="The four shades">
      ${B.shades.map((x) => `<a class="chip" href="${x.page}"${x.id === id ? ' aria-current="page"' : ""}><img src="/assets/img/swatch-${x.id}.webp" alt="" width="120" height="120"><span class="chip-long">${x.name.replace(/^(Icy Cool|Silver Ash) Blonde$/, "$1")}</span><span class="chip-short">${x.short}</span></a>`).join("\n      ")}
    </nav>

    <div class="hero-body">
      <p class="lede">${esc(p.lede)}</p>
      <div class="cta-row">
        <a class="btn btn-primary js-buy" href="${esc(s.amazon.us)}" target="_blank" rel="noopener"><span class="js-buy-label">Buy ${s.name} on Amazon</span></a>
        <p class="hero-price"><strong class="js-price">${s.price.us}</strong><span class="js-size">${US.size}</span></p>
      </div>
    </div>
  </section>

  <!-- AT A GLANCE -->
  <section class="sec glance" aria-labelledby="glance-title">
    <div class="wrap glance-grid">
      <div class="glance-photo">
        <button class="shade-figure" type="button" data-photos="${id}" aria-label="See photos of ${s.name}">
          <img class="shade-bottle" src="/assets/img/bottle-${id}-740.webp" srcset="${bottleSet(s)}" sizes="(max-width: 860px) 112px, 180px" alt="${esc(`${s.name} ${s.kicker.toLowerCase()}, ${US.size} bottle`)}" width="${s.bottleWidth}" height="1100" loading="lazy">
        </button>
        <button class="shade-photos" type="button" data-photos="${id}">See all ${s.gallery.length} photos</button>
      </div>
      <div>
        <h2 id="glance-title">${s.name} at a glance</h2>
        <dl class="facts">
          ${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("\n          ")}
        </dl>
      </div>
    </div>
  </section>

  <!-- WHY IT WORKS -->
  <section class="sec why" aria-labelledby="why-title">
    <div class="wrap why-grid">
      <div class="why-copy">
        <h2 id="why-title">${esc(p.whyTitle)}</h2>
        ${p.why.map((t) => `<p>${esc(t)}</p>`).join("\n        ")}
      </div>
      ${p.wheel ? wheel(id, p.wheel) : `<figure class="wheel wheel--texture"><img src="/assets/img/texture-${id}.webp" alt="A swirl of ${s.name}, a deep copper mask" width="1400" height="1400" loading="lazy"></figure>`}
    </div>
  </section>

  <!-- HOW TO USE -->
  <section class="sec how" id="how" aria-labelledby="how-title">
    <div class="wrap">
      <div class="sec-head sec-head--single">
        <h2 id="how-title">How to use it</h2>
      </div>
      <ol class="steps">
        <li class="step">
          <figure><img src="/assets/img/step-${id}-1.webp" alt="${esc(p.steps[0])}" width="720" height="900" loading="lazy"></figure>
          <span class="step-n" aria-hidden="true">1</span>
          <h3>Shampoo, then squeeze</h3>
          <p>Wash your hair as usual and rinse. Put on gloves and squeeze a generous amount of mask into your palm.</p>
        </li>
        <li class="step">
          <figure><img src="/assets/img/step-${id}-2.webp" alt="${esc(p.steps[1])}" width="720" height="900" loading="lazy"></figure>
          <span class="step-n" aria-hidden="true">2</span>
          <h3>Apply and wait</h3>
          <p>Work it through damp hair from roots to ends. Leave it on for 1 to 5 minutes.</p>
        </li>
        <li class="step">
          <figure><img src="/assets/img/step-${id}-3.webp" alt="${esc(p.steps[2])}" width="720" height="900" loading="lazy"></figure>
          <span class="step-n" aria-hidden="true">3</span>
          <h3>Rinse</h3>
          <p>Rinse well, until the water runs clear.</p>
        </li>
      </ol>
      <p class="tip"><strong>First time?</strong> ${esc(p.tip)}</p>
    </div>
  </section>

  <!-- FILM -->
  <section class="sec see" aria-labelledby="film-title">
    <div class="wrap">
      <h2 id="film-title">See it on hair</h2>
      <figure class="player">
        <video class="js-watch" muted playsinline loop preload="none" data-poster="/assets/poster/salon-${id}-169.webp" aria-label="${s.name} before and after film"></video>
        <div class="player-ctl">
          <button class="icon-btn js-sound" type="button" aria-label="Turn sound on" aria-pressed="false"><svg aria-hidden="true"><use href="#i-sound-off"/></svg></button>
          <button class="icon-btn js-pause" type="button" aria-label="Pause video" aria-pressed="false"><svg aria-hidden="true"><use href="#i-pause"/></svg></button>
        </div>
      </figure>
      <p class="fine">Results shown are illustrative. Your result depends on your starting color, how porous your hair is and how long you leave the mask on.</p>
    </div>
  </section>

  <!-- AMAZON REVIEWS: the cards are painted by site.js from window.BLONDZ.reviews -->
  <section class="sec reviews-sec" id="reviews" aria-labelledby="reviews-title">
    <div class="wrap js-review-cards" hidden>
      <div class="rc-head">
        <div>
          <h2 id="reviews-title">${reviewsOf(id).some((r) => r.shade === id) ? 'What shoppers say on <span class="js-rating-source">Amazon</span>' : "What shoppers say about our other shades"}</h2>
          <p class="rc-score"><span class="stars js-stars" aria-hidden="true"></span><span class="js-rating">${US.rating.value} out of 5 from ${US.rating.count} Amazon ratings</span></p>
        </div>
        ${reviewsOf(id).length > 2 ? `<div class="rc-nav">
          <button class="icon-btn icon-btn--ink js-rc-prev" type="button" aria-label="Previous reviews"><svg aria-hidden="true"><use href="#i-arrow"/></svg></button>
          <button class="icon-btn icon-btn--ink js-rc-next rc-next" type="button" aria-label="Next reviews"><svg aria-hidden="true"><use href="#i-arrow"/></svg></button>
        </div>` : ""}
      </div>
      <div class="rc-row js-rc-row${reviewsOf(id).length > 2 ? "" : " rc-row--two"}" role="list" aria-label="Amazon reviews"></div>
      <p class="rc-all"><a class="link js-reviews" href="${esc(US.reviewsUrl)}" target="_blank" rel="noopener">Read the reviews on Amazon</a></p>
    </div>
  </section>

  <!-- THE FOUR SHADES -->
  <section class="sec compare" id="compare" aria-labelledby="compare-title">
    <div class="wrap">
      <h2 id="compare-title">Which shade is yours?</h2>
      <table class="compare-table">
        <thead><tr><th scope="col">Shade</th><th scope="col">Choose it if</th><th scope="col">Pigment</th><th scope="col">Result</th></tr></thead>
        <tbody>
          ${B.shades.map((x) => {
            const [when, pigment, result] = COMPARE[x.id], me = x.id === id;
            return `<tr${me ? ' class="is-me"' : ""}><th scope="row"><img src="/assets/img/swatch-${x.id}.webp" alt="" width="120" height="120" loading="lazy">${me ? `<span>${x.name}</span>` : `<a href="${x.page}">${x.name}</a>`}</th><td data-label="Choose it if">${when}</td><td data-label="Pigment">${pigment}</td><td data-label="Result">${result}</td></tr>`;
          }).join("\n          ")}
        </tbody>
      </table>
    </div>
  </section>

  <!-- QUESTIONS -->
  <section class="sec faq-sec" id="faq" aria-labelledby="faq-title">
    <div class="wrap faq">
      <h2 id="faq-title">Questions about ${s.name}</h2>
      <div class="faq-list">
        ${p.faq.map(([q, a]) => `<details>
          <summary>${esc(q)}</summary>
          <div class="faq-a">
            <p>${linked(a)}</p>
          </div>
        </details>`).join("\n        ")}
      </div>
    </div>
  </section>

  <!-- FINAL CTA -->
  <section class="sec final" aria-labelledby="final-title">
    <div class="wrap">
      <h2 id="final-title">${s.name} is on <span class="js-store">Amazon</span></h2>
      <p class="sec-sub"><span class="js-price">${s.price.us}</span> for <span class="js-size">${US.size}</span>. Any questions? Write to <a href="mailto:info@blondzonly.com">info@blondzonly.com</a>.</p>
      <a class="btn btn-primary js-buy" href="${esc(s.amazon.us)}" target="_blank" rel="noopener"><span class="js-buy-label">Buy ${s.name} on Amazon</span></a>
      <p class="designed-in"><svg class="flag-uk" role="img" aria-label="Designed in the UK"><title>Designed in the UK</title><use href="#flag-uk"/></svg></p>
    </div>
  </section>

</main>

${forShade(footer, s)}

${forShade(buybar, s)}

${dialog}

<script src="/assets/js/site.js" defer></script>
</body>
</html>
`;
}

for (const id of Object.keys(PAGES)) {
  const s = SHADE[id], p = PAGES[id];
  if (!s || !/^\/[a-z-]+\/$/.test(s.page || "")) throw new Error(`window.BLONDZ in index.html: ${id} needs page: "/its-folder/"`);
  // "Reviews" in the menu stays on the page when the shade has reviews of its own
  const own = reviewsOf(id).some((r) => r.shade === id);
  const html = own ? page(id).split('href="/#reviews"').join('href="#reviews"') : page(id), dir = path.join(ROOT, s.page);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html);
  const long = [p.title.length > 65 && `title too long (${p.title.length})`, p.description.length > 158 && `description too long (${p.description.length})`].filter(Boolean);
  console.log(`${s.page}index.html  ${Math.round(html.length / 1024)} KB  title ${p.title.length}  description ${p.description.length}  ${long.join(", ")}`);
}
