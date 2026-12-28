// Builds the English page and the search-engine files from cn/index.html (Chinese, the source) and en.json.
// English is the page at /, Chinese is at /cn/.
// Run after every change to cn/index.html or en.json:   node build.js
//   - cn/index.html   : only the structured data between <!-- jsonld --> and <!-- /jsonld --> is rewritten
//   - index.html      : the same page with the texts from en.json, its own title, description and links
//   - sitemap.xml     : both pages, dated with the day of the build
//   - robots.txt      : allows every crawler and points at the sitemap
const fs = require("fs"), path = require("path");
const here = __dirname;
const BASE = "https://navoplayer.com/";
const REL = "https://github.com/thundom/navo-player/releases";
const REPO = "https://github.com/thundom/navo-player";
const STORE = "https://apps.microsoft.com/detail/9n5ttc709xvj";
// Donation links ("support the author" under the download buttons and in the footer).
// A page shows the line only when it has a link; with one link filled in, both pages use it.
const DONATE = { zh: "", en: "https://buymeacoffee.com/navoplayer" };
function withDonate(html, lang) {
  const url = lang === "zh" ? DONATE.zh || DONATE.en : DONATE.en || DONATE.zh;
  if (url && !/^https:\/\/[^\s"<>]+$/.test(url)) throw new Error("donation link is not an https address: " + url);
  const blocks = / data-donate-block(?: hidden)?/g, links = /(<a data-donate href=")[^"]*"/g;
  if ((html.match(blocks) || []).length !== 2 || (html.match(links) || []).length !== 2) throw new Error("the page should have two donation places");
  return html.replace(blocks, () => " data-donate-block" + (url ? "" : " hidden")).replace(links, (all, a) => a + (url || "#") + '"');
}
const EN = JSON.parse(fs.readFileSync(path.join(here, "en.json"), "utf8"));
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const attr = s => esc(s).replace(/"/g, "&quot;");
const unesc = s => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
const strip = s => unesc(s.replace(/<[^>]+>/g, ""));

function one(html, re, what) {
  const m = html.match(re);
  if (!m) throw new Error("not found in the page: " + what);
  return m;
}

// Structured data for one language, from the page's own texts.
function jsonLd(html, lang) {
  const url = lang === "zh" ? BASE + "cn/" : BASE;
  const title = unesc(one(html, /<title>([^<]*)<\/title>/, "title")[1]);
  const desc = unesc(one(html, /<meta name="description" content="([^"]*)">/, "description")[1]);
  const version = one(html, /data-i18n="hero\.pill">v(\d+\.\d+\.\d+)/, "version in hero.pill")[1];
  const features = [...html.matchAll(/<h3 data-i18n="hl\.\dt">([^<]*)<\/h3>/g)].map(m => unesc(m[1]));
  const faq = [...html.matchAll(/<summary data-i18n="faq\.\d+q">([\s\S]*?)<\/summary><p data-i18n="faq\.\d+[ad]">([\s\S]*?)<\/p>/g)]
    .map(m => ({ "@type": "Question", name: strip(m[1]), acceptedAnswer: { "@type": "Answer", text: strip(m[2]) } }));
  if (features.length < 6 || faq.length < 9) throw new Error(`structured data: ${features.length} highlights, ${faq.length} questions`);
  const app = {
    "@context": "https://schema.org", "@type": "SoftwareApplication",
    name: lang === "zh" ? "快译全能播放器 Navo Player" : "Navo Player",
    alternateName: lang === "zh" ? ["Navo Player", "NavoPlayer", "快译全能播放器", "边播边译"] : ["NavoPlayer", "快译全能播放器"],
    description: desc, url, inLanguage: lang === "zh" ? "zh-CN" : "en",
    image: BASE + "og.png", screenshot: BASE + "og.png",
    applicationCategory: "MultimediaApplication", applicationSubCategory: "Video player",
    operatingSystem: "Windows 10, Windows 11", softwareVersion: version,
    downloadUrl: STORE, installUrl: STORE, releaseNotes: REL + "/tag/v" + version,
    featureList: features,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    sameAs: [REPO, STORE],
    publisher: { "@id": BASE + "#org" },
  };
  // The brand as its own entity, tied to the pages that are already known for the name (GitHub, Microsoft Store),
  // so that a search for "Navo Player" is read as this product and not as a misspelling of another one.
  const org = {
    "@context": "https://schema.org", "@type": "Organization", "@id": BASE + "#org",
    name: "Navo Player", alternateName: ["NavoPlayer", "快译全能播放器"],
    url: BASE, logo: BASE + "logo.png", sameAs: [REPO, STORE],
  };
  // name + alternateName here are what Google uses for the site name shown above the result
  const site = {
    "@context": "https://schema.org", "@type": "WebSite", name: "Navo Player",
    alternateName: lang === "zh" ? ["快译全能播放器 Navo Player", "NavoPlayer", "navoplayer.com"] : ["NavoPlayer", "navoplayer.com"],
    url, inLanguage: app.inLanguage, publisher: { "@id": BASE + "#org" },
  };
  const faqPage = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq };
  return [app, site, org, faqPage].map(o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`).join("\n");
}
function withJsonLd(html, lang) {
  one(html, /<!-- jsonld -->[\s\S]*?<!-- \/jsonld -->/, "jsonld markers");
  return html.replace(/<!-- jsonld -->[\s\S]*?<!-- \/jsonld -->/, () => `<!-- jsonld -->\n${jsonLd(html, lang)}\n<!-- /jsonld -->`);
}

const zhPath = path.join(here, "cn", "index.html");
const zhRaw = fs.readFileSync(zhPath, "utf8");
const eol = zhRaw.includes("\r\n") ? "\r\n" : "\n";
let zh = zhRaw.replace(/\r\n/g, "\n");

// ---------- English page ----------
let en = zh;
const missing = new Set(), used = new Set();
const t = k => { used.add(k); if (!(k in EN)) { missing.add(k); return null; } return EN[k]; };
en = en.replace(/(<[^>]*\sdata-i18n="([^"]+)"[^>]*>)([^<]*)/g, (all, tag, k) => { const v = t(k); return v == null ? all : tag + esc(v); });
en = en.replace(/(<span data-i18n-html="([^"]+)">)([\s\S]*?)(<\/span>)/g, (all, a, k, _old, z) => { const v = t(k); return v == null ? all : a + v + z; });
en = en.replace(/data-i18n-alt="([^"]+)" alt="[^"]*"/g, (all, k) => { const v = t(k); return v == null ? all : `data-i18n-alt="${k}" alt="${attr(v)}"`; });
en = en.replace(/data-i18n-aria="([^"]+)" aria-label="[^"]*"/g, (all, k) => { const v = t(k); return v == null ? all : `data-i18n-aria="${k}" aria-label="${attr(v)}"`; });
if (missing.size) throw new Error("en.json has no text for: " + [...missing].join(", "));

const swap = (re, to, what) => { one(en, re, what); en = en.replace(re, () => to); };
swap(/<html lang="zh-CN">/, `<html lang="en">`, "html lang");
swap(/<title>[^<]*<\/title>/, `<title>${esc(EN["meta.title"])}</title>`, "title");
swap(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${attr(EN["meta.description"])}">`, "description");
swap(/<meta name="keywords" content="[^"]*">/, `<meta name="keywords" content="${attr(EN["meta.keywords"])}">`, "keywords");
swap(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${BASE}">`, "canonical");
swap(/<meta property="og:site_name" content="[^"]*">/, `<meta property="og:site_name" content="${attr(EN["meta.siteName"])}">`, "og:site_name");
swap(/<meta property="og:locale" content="[^"]*">/, `<meta property="og:locale" content="en_US">`, "og:locale");
swap(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${BASE}">`, "og:url");
swap(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${attr(EN["meta.ogTitle"])}">`, "og:title");
swap(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${attr(EN["meta.ogDescription"])}">`, "og:description");
// each language has its own share image: og-cn.png for the Chinese page, og.png for the English one
swap(/<meta property="og:image" content="[^"]*">/, `<meta property="og:image" content="${BASE}og.png">`, "og:image");
swap(/<meta name="twitter:image" content="[^"]*">/, `<meta name="twitter:image" content="${BASE}og.png">`, "twitter:image");
swap(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${attr(EN["meta.ogTitle"])}">`, "twitter:title");
swap(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${attr(EN["meta.ogDescription"])}">`, "twitter:description");
swap(/<a class="lang-hint"[^>]*>[^<]*<\/a>/, `<a class="lang-hint" id="langHint" href="cn/" hreflang="zh-CN" lang="zh-CN" hidden>${esc(EN["lang.hint"])}</a>`, "language hint");
swap(/<a class="lang" id="langBtn"[^>]*>[^<]*<\/a>/, `<a class="lang" id="langBtn" href="cn/" hreflang="zh-CN" lang="zh-CN">${esc(EN["lang.switch"])}</a>`, "language link");
// the source page sits one folder down (/cn/); the English page is at the top, next to the site's files
en = en.replace(/\b(src|href)="\.\.\/([^"]+)"/g, (all, a, p) => `${a}="${p}"`);
// screenshots of the program exist per language: name-zh.jpg and name-en.jpg
en = en.replace(/(src="img\/[\w-]+)-zh\.jpg"/g, (all, a) => a + '-en.jpg"');
en = en.replace(/url\("\.\.\/logo\.svg"\)/g, `url("logo.svg")`);
if (/"\.\.\//.test(en.replace(/<script[\s\S]*?<\/script>/g, ""))) throw new Error("a ../ path is left in the English page");
// the Chinese page asks the Store for its Chinese listing; the English page leaves the language to the Store
if (!/apps\.microsoft\.com\/detail\/\w+\?hl=zh-CN"/.test(en)) throw new Error("no Store link with ?hl=zh-CN in the Chinese page");
en = en.replace(/(apps\.microsoft\.com\/detail\/\w+)\?hl=zh-CN"/g, (all, a) => a + '"');
en = withDonate(withJsonLd(en, "en"), "en");

const unused = Object.keys(EN).filter(k => !used.has(k) && !/^(meta|lang)\./.test(k));
if (unused.length) console.log("en.json texts with no place in the page:", unused.join(", "));
const left = strip(en.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, "")).match(/[\u4e00-\u9fff][^\n<]{0,30}/g) || [];
// a few Chinese words belong in the English page too (the app's Chinese name, the link to the Chinese page)
const stray = left.filter(s => !/^(中文|本页有中文版|快译全能播放器|边播边译)/.test(s));
if (stray.length) console.log("Chinese text left in the English page:", stray.slice(0, 10));

// ---------- write ----------
zh = withDonate(withJsonLd(zh, "zh"), "zh");
const out = (file, text) => {
  const full = path.join(here, file), data = text.replace(/\n/g, eol);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  if (fs.existsSync(full) && fs.readFileSync(full, "utf8") === data) return console.log("unchanged", file);
  fs.writeFileSync(full, data); console.log("wrote", file, data.length);
};
out("cn/index.html", zh);
out("index.html", en);
const day = new Date().toISOString().slice(0, 10);
const alt = `<xhtml:link rel="alternate" hreflang="zh-CN" href="${BASE}cn/"/><xhtml:link rel="alternate" hreflang="en" href="${BASE}"/><xhtml:link rel="alternate" hreflang="x-default" href="${BASE}"/>`;
out("robots.txt", `User-agent: *
Allow: /

Sitemap: ${BASE}sitemap.xml
`);
out("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url><loc>${BASE}</loc><lastmod>${day}</lastmod>${alt}</url>
  <url><loc>${BASE}cn/</loc><lastmod>${day}</lastmod>${alt}</url>
  <url><loc>${BASE}privacy/</loc><lastmod>${fs.statSync(path.join(here, "privacy/index.html")).mtime.toISOString().slice(0, 10)}</lastmod></url>
</urlset>
`);
