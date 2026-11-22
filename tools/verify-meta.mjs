#!/usr/bin/env node
/**
 * Verify dynamic meta tags / Open Graph across every built page and deep link.
 * Run: node tools/verify-meta.mjs
 */
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { metaTags, entityJsonLd, DEFAULT_OG_IMAGE } from '../functions/_lib/meta.js';
import { renderBioDocument } from '../functions/_lib/engine.js';
import { articlesFor, ABSTRACT_IMAGE_IDS } from '../content/articles.mjs';
import { sites } from '../sites/registry.mjs';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dist = path.join(root, 'dist');

let failures = 0;
function check(label, ok, detail = '') {
  if (ok) console.log(`✔ ${label}`);
  else {
    failures += 1;
    console.log(`✖ ${label}${detail ? ` — ${detail}` : ''}`);
  }
}

const escRe = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const decode = (s) => String(s || '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

function metaTag(html, attr, value) {
  const re = new RegExp(`<meta\\b[^>]*${attr}=["']${escRe(value)}["'][^>]*>`, 'i');
  return html.match(re)?.[0] || '';
}
function metaContent(html, attr, value) {
  const tag = metaTag(html, attr, value);
  return decode((tag.match(/content=["']([^"']*)["']/i) || [])[1] || '');
}
const titleOf = (html) => decode((html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '');
const canonicalOf = (html) => decode((html.match(/<link rel="canonical" href="([^"]+)"/i) || [])[1] || '');

async function htmlFiles(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...await htmlFiles(full));
    else if (entry.name === 'index.html') out.push(full);
  }
  return out;
}

console.log('=== Built static pages ===');
const siteDirs = (await readdir(dist, { withFileTypes: true })).filter((e) => e.isDirectory());
check('sites built', siteDirs.length >= 7, `found ${siteDirs.length}`);

let pageCount = 0;
for (const siteDir of siteDirs) {
  const files = await htmlFiles(path.join(dist, siteDir.name));
  const titles = new Set();
  const descriptions = new Set();
  const images = new Set();
  let siteErrors = 0;

  for (const file of files) {
    const html = await readFile(file, 'utf8');
    const rel = path.relative(path.join(dist, siteDir.name), file).replace(/\\/g, '/');
    const title = titleOf(html);
    const desc = metaContent(html, 'name', 'description');
    const ogTitle = metaContent(html, 'property', 'og:title');
    const ogDesc = metaContent(html, 'property', 'og:description');
    const ogImage = metaContent(html, 'property', 'og:image');
    const canonical = canonicalOf(html);
    const ld = (html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/i) || [])[1];

    const ok = title && desc && title === ogTitle && desc === ogDesc &&
      /^https:\/\//.test(canonical) && /^https:\/\//.test(ogImage) &&
      metaTag(html, 'property', 'og:type') && metaTag(html, 'name', 'twitter:card') &&
      metaContent(html, 'name', 'twitter:image') === ogImage;
    let ldOk = false;
    try { ldOk = Boolean(ld && JSON.parse(ld)); } catch { ldOk = false; }

    if (!ok || !ldOk) {
      siteErrors += 1;
      check(`${siteDir.name}/${rel} metadata`, false, `title=${Boolean(title)} og=${Boolean(ogImage)} canonical=${canonical} ld=${ldOk}`);
    }
    titles.add(title);
    descriptions.add(desc);
    images.add(ogImage);
    pageCount += 1;
  }

  check(`${siteDir.name}: ${files.length} pages have complete OG meta`, siteErrors === 0);
  check(`${siteDir.name}: every page has a unique title`, titles.size === files.length, `${titles.size}/${files.length}`);
  check(`${siteDir.name}: article og:images are page-specific`, images.size > 1, `${images.size} distinct images`);
}

console.log('\n=== Deep links ===');
/* 1. A server-rendered bio page is the dynamic deep-link equivalent of /event/ID. */
const bioA = renderBioDocument(
  { slug: 'sara', handle: 'sara', title: 'Sara Links', bio: 'All my design links', theme: 'mint', avatar: '', links: [] },
  '9.com.ly'
);
const bioB = renderBioDocument(
  { slug: 'omar', handle: 'omar', title: 'عمر — روابطي', bio: 'كل روابطي في مكان واحد', theme: 'rose', avatar: 'https://example.com/omar.png', links: [] },
  '9.com.ly'
);
const home = await readFile(path.join(dist, 'n9', 'index.html'), 'utf8');

for (const [label, html, expectedTitle] of [
  ['bio A', bioA, 'Sara Links — 9.com.ly'],
  ['bio B', bioB, 'عمر — روابطي — 9.com.ly']
]) {
  check(`${label}: independent title`, titleOf(html) === expectedTitle, titleOf(html));
  check(`${label}: independent description`, !metaContent(html, 'name', 'description').includes('Link page'), metaContent(html, 'name', 'description'));
  check(`${label}: own canonical`, /^https:\/\/9\.com\.ly\/b\//.test(canonicalOf(html)), canonicalOf(html));
  check(`${label}: og:image present`, /^https:\/\//.test(metaContent(html, 'property', 'og:image')));
  check(`${label}: twitter card present`, metaTag(html, 'name', 'twitter:card').includes('summary_large_image'));
  check(`${label}: ProfilePage JSON-LD`, html.includes('"@type":"ProfilePage"'));
  check(`${label}: not a copy of the homepage`, titleOf(html) !== titleOf(home) && canonicalOf(html) !== canonicalOf(home));
}
check('two deep links are different from each other', titleOf(bioA) !== titleOf(bioB) && canonicalOf(bioA) !== canonicalOf(bioB));
check('avatar image becomes og:image when provided', metaContent(bioB, 'property', 'og:image') === 'https://example.com/omar.png', metaContent(bioB, 'property', 'og:image'));
check('fallback image used when no avatar', metaContent(bioA, 'property', 'og:image') === DEFAULT_OG_IMAGE);

/* 2. Generic /event/ID-style entities each get their own metadata + schema. */
const event = (title, description, image, url) => metaTags({
  host: 'comm.ly', title, description, canonical: url, image, type: 'website', lang: 'en_US',
  jsonLd: entityJsonLd({ host: 'comm.ly', url, title, description, image, kind: 'Event', startDate: '2026-12-01T18:00:00Z', location: 'Online' })
});
const eventA = event('Launch Day', 'Join the comm.ly launch.', 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200', '/event/launch-day/');
const eventB = event('QR Workshop', 'Learn QR links in 20 minutes.', 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200', '/event/qr-workshop/');
check('/event/launch-day: own title', titleOf(eventA) === 'Launch Day');
check('/event/qr-workshop: own title', titleOf(eventB) === 'QR Workshop');
check('/event routes: distinct descriptions', metaContent(eventA, 'name', 'description') !== metaContent(eventB, 'name', 'description'));
check('/event routes: distinct images', metaContent(eventA, 'property', 'og:image') !== metaContent(eventB, 'property', 'og:image'));
check('/event routes: distinct canonicals', canonicalOf(eventA) !== canonicalOf(eventB));
check('/event routes: Event JSON-LD', eventA.includes('"@type":"Event"') && eventB.includes('"@type":"Event"'));

/* 3. Article program: 6/site, 3 AR + 3 EN with different topics. */
for (const site of sites) {
  const list = articlesFor(site);
  const ar = list.filter((a) => a.lang === 'ar');
  const en = list.filter((a) => a.lang === 'en');
  const slugs = new Set(list.map((a) => a.slug));
  const dates = new Set(list.map((a) => a.date));
  const arKeywords = new Set(ar.map((a) => a.keyword));
  const sitemap = await readFile(path.join(dist, site.id, 'sitemap.xml'), 'utf8');

  check(`${site.id}: 6 articles (3 AR + 3 EN)`, list.length === 6 && ar.length === 3 && en.length === 3,
    `${list.length}/${ar.length}/${en.length}`);
  check(`${site.id}: unique slugs and publication dates`, slugs.size === 6 && dates.size === 6);
  check(`${site.id}: AR and EN cover different topics`, [...arKeywords].every((k) => !en.some((a) => a.keyword === k)));
  check(`${site.id}: every keyword has 4+ words`, list.every((a) => a.keyword.trim().split(/\s+/).length >= 4));
  check(`${site.id}: medium-length articles`, list.every((a) => {
    const words = [a.intro, ...a.sections.flatMap((s) => [s.h, ...s.p])].join(' ').trim().split(/\s+/).length;
    return words >= 100 && words <= 320;
  }));
  check(`${site.id}: free abstract images only`, list.every((a) =>
    ABSTRACT_IMAGE_IDS.includes(new URL(a.image).pathname)));

  let htmlOk = true;
  for (const article of list) {
    const file = path.join(dist, site.id, ...(article.lang === 'ar' ? ['ar'] : []), 'blog', article.slug, 'index.html');
    const html = await readFile(file, 'utf8');
    const ld = JSON.parse((html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/i) || [])[1]);
    const articleNode = ld['@graph'].find((n) => n['@type'] === 'Article');
    const imageId = new URL(article.image).pathname;
    const ok = titleOf(html) === article.title &&
      metaContent(html, 'property', 'og:image').includes(imageId) &&
      html.includes(`<time datetime="${article.date}"`) &&
      articleNode?.datePublished === `${article.date}T00:00:00Z` &&
      html.includes('article-figure magic-glass glass-card') &&
      html.includes('magic-spotlight') && html.includes('glass-frame') &&
      html.includes(article.lang === 'ar' ? 'href="/ar/#tool"' : 'href="/#tool"') &&
      (html.match(/class="network-link glass-card"/g) || []).length >= 2 &&
      sitemap.includes(`<lastmod>${article.date}</lastmod>`);
    if (!ok) {
      htmlOk = false;
      check(`${site.id}/${article.slug} article page`, false, `title=${titleOf(html)} date=${article.date}`);
    }
  }
  check(`${site.id}: every article page has glass frame, dates, internal links and sitemap lastmod`, htmlOk);
}

console.log(`\nPages checked: ${pageCount}`);
console.log(failures === 0 ? '\nALL META / OG CHECKS PASSED' : `\n${failures} CHECK(S) FAILED`);
process.exitCode = failures ? 1 : 0;
