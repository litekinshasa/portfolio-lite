const fs = require("node:fs");
const path = require("node:path");

const root = process.cwd();
const output = path.join(root, "dist");
const content = JSON.parse(fs.readFileSync(path.join(root, "data/site-content.json"), "utf8"));
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function assertCollection(name) {
  if (!Array.isArray(content[name])) throw new Error(`data/site-content.json: "${name}" must be an array.`);
  const seen = new Set();
  for (const item of content[name]) {
    if (!item || typeof item !== "object" || typeof item.slug !== "string" || !slugPattern.test(item.slug)) {
      throw new Error(`data/site-content.json: every "${name}" item needs a valid kebab-case slug.`);
    }
    if (seen.has(item.slug)) throw new Error(`data/site-content.json: duplicate slug "${item.slug}" in "${name}".`);
    seen.add(item.slug);
  }
}

function assertPlainText(value, location) {
  if (typeof value === "string" && /<\s*\/?\s*[a-z][^>]*>/i.test(value)) {
    throw new Error(`${location} must contain plain text, not HTML.`);
  }
  if (Array.isArray(value)) value.forEach((entry, index) => assertPlainText(entry, `${location}[${index}]`));
  if (value && typeof value === "object") {
    for (const [key, entry] of Object.entries(value)) assertPlainText(entry, `${location}.${key}`);
  }
}

function assertHttpsUrl(value, location) {
  if (!value) return;
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`${location} must be an absolute HTTPS URL.`);
  }
  if (url.protocol !== "https:") throw new Error(`${location} must use HTTPS.`);
}

if (!content.organization || !content.organization.name || !content.organization.location) {
  throw new Error("data/site-content.json: organization name and location are required.");
}
assertPlainText(content, "data/site-content.json");
if (content.organization.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(content.organization.email)) {
  throw new Error("organization.email must be a valid e-mail address.");
}
if (content.organization.phone && !/^\+?[0-9 ()-]{6,}$/.test(content.organization.phone)) {
  throw new Error("organization.phone must contain a valid phone number.");
}
assertHttpsUrl(content.organization.website, "organization.website");
for (const [network, url] of Object.entries(content.organization.social || {})) {
  assertHttpsUrl(url, `organization.social.${network}`);
}
for (const collection of ["expertise", "projects", "formations", "articles", "team", "partners", "events"]) {
  assertCollection(collection);
}
for (const project of content.projects) {
  for (const field of ["title", "summary", "status"]) {
    if (!project[field]) throw new Error(`Project "${project.slug}" is missing "${field}".`);
  }
  if (project.category && !slugPattern.test(project.category)) {
    throw new Error(`Project "${project.slug}" has an invalid category slug.`);
  }
  assertHttpsUrl(project.demoUrl, `project "${project.slug}" demoUrl`);
  for (const screenshot of project.screenshots || []) {
    if (!screenshot.src?.startsWith("/assets/") || screenshot.src.startsWith("//")) {
      throw new Error(`Project "${project.slug}" screenshots must use local /assets/ paths.`);
    }
  }
}
if (!content.projects.some((project) => project.slug === "school-management")) {
  throw new Error('data/site-content.json: the required "school-management" project is missing.');
}
for (const training of content.formations) {
  for (const field of ["title", "summary", "status"]) {
    if (!training[field]) throw new Error(`Training "${training.slug}" is missing "${field}".`);
  }
  if (training.category && !slugPattern.test(training.category)) {
    throw new Error(`Training "${training.slug}" has an invalid category slug.`);
  }
}
for (const article of content.articles) {
  for (const field of ["title", "summary", "date", "author", "category"]) {
    if (!article[field]) throw new Error(`Article "${article.slug}" is missing "${field}".`);
  }
  if (!Array.isArray(article.content) || !article.content.every((paragraph) => typeof paragraph === "string")) {
    throw new Error(`Article "${article.slug}" needs a "content" array of plain-text paragraphs.`);
  }
  if (!Number.isInteger(article.readingTime) || article.readingTime < 1) {
    throw new Error(`Article "${article.slug}" needs a positive integer "readingTime".`);
  }
}
for (const member of content.team) {
  if (member.photo && (!member.photo.startsWith("/assets/") || member.photo.startsWith("//"))) {
    throw new Error(`Team member "${member.slug}" photos must use local /assets/ paths.`);
  }
}

const configuredOrigin = process.env.SITE_URL
  || process.env.VERCEL_PROJECT_PRODUCTION_URL
  || process.env.VERCEL_URL
  || "http://localhost:3000";
const siteUrl = new URL(configuredOrigin.includes("://") ? configuredOrigin : `https://${configuredOrigin}`);
if (!["http:", "https:"].includes(siteUrl.protocol)) throw new Error("SITE_URL must use HTTP or HTTPS.");
if (siteUrl.pathname !== "/" || siteUrl.search || siteUrl.hash) {
  throw new Error("SITE_URL must be an origin without a path, query, or fragment.");
}
const origin = siteUrl.origin;
const organizationSchema = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: content.organization.name,
  legalName: content.organization.fullName,
  slogan: content.organization.tagline,
  description: content.organization.mission,
  url: origin,
  areaServed: { "@type": "City", name: "Kinshasa" },
  sameAs: Object.values(content.organization.social || {}).filter(Boolean)
}).replaceAll("<", "\\u003c");
const excluded = new Set([".git", ".vercel", "dist", "node_modules", "scripts"]);
fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });
for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
  if (excluded.has(entry.name) || entry.name.startsWith(".env") || entry.name === ".gitignore" || entry.name === ".vercelignore") continue;
  fs.cpSync(path.join(root, entry.name), path.join(output, entry.name), { recursive: true });
}

const htmlFiles = [];
function collectHtml(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) collectHtml(fullPath);
    else if (entry.name.endsWith(".html") && entry.name !== "404.html") htmlFiles.push(fullPath);
  }
}
collectHtml(output);

const pages = htmlFiles.map((filename) => {
  const relative = path.relative(output, filename).split(path.sep).join("/");
  const route = relative === "index.html" ? "/" : relative.endsWith("/index.html")
    ? `/${relative.slice(0, -"index.html".length)}`
    : `/${relative}`;
  const canonical = `${origin}${route}`;
  let html = fs.readFileSync(filename, "utf8");
  html = html.replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/, (_match, before, after) => `${before}${canonical}${after}`);
  if (!/<link\s+rel="canonical"/.test(html)) {
    html = html.replace("</head>", `<link rel="canonical" href="${canonical}"></head>`);
  }
  if (!/<meta\s+property="og:url"/.test(html)) {
    html = html.replace("</head>", `<meta property="og:url" content="${canonical}"></head>`);
  } else {
    html = html.replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/, (_match, before, after) => `${before}${canonical}${after}`);
  }
  const title = html.match(/<title>([^<]*)<\/title>/i)?.[1] || content.organization.name;
  const description = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1] || content.organization.mission;
  if (!/<meta\s+name="twitter:card"/.test(html)) {
    html = html.replace("</head>", `<meta name="twitter:card" content="summary"><meta name="twitter:title" content="${title}"><meta name="twitter:description" content="${description}"></head>`);
  }
  html = html.replace("</head>", `<script type="application/ld+json">${organizationSchema}</script></head>`);
  fs.writeFileSync(filename, html);
  return canonical;
});

const escapeXml = (value) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&apos;");
const dynamicPages = [
  ...content.projects.filter((project) => project.slug !== "school-management").map((project) => `${origin}/projets/detail/?slug=${encodeURIComponent(project.slug)}`),
  ...content.formations.map((training) => `${origin}/formations/detail/?slug=${encodeURIComponent(training.slug)}`),
  ...content.articles.map((article) => `${origin}/actualites/article/?slug=${encodeURIComponent(article.slug)}`)
];
const sitemapPages = [...pages, ...dynamicPages];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapPages.map((url) => `  <url><loc>${escapeXml(url)}</loc></url>`).join("\n")}\n</urlset>\n`;
fs.writeFileSync(path.join(output, "sitemap.xml"), sitemap);
fs.writeFileSync(path.join(output, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
console.log(`Built ${pages.length} static pages and ${dynamicPages.length} content URLs in dist/ using ${origin}`);
