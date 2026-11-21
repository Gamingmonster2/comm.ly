/**
 * Comly Network — shared dynamic metadata (Open Graph + Twitter + JSON-LD).
 * Pure, dependency-free. Used by both the static builder and Pages Functions
 * so every page — including deep links — gets its own independent metadata.
 */

export function esc(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** A real 1200x630 image used when a page has no image of its own. */
export const DEFAULT_OG_IMAGE =
  'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&h=630&q=80';

export function absoluteUrl(host, value) {
  const raw = String(value || '');
  if (/^https?:\/\//i.test(raw)) return raw;
  return `https://${host}${raw.startsWith('/') ? raw : `/${raw}`}`;
}

/** Pick the page's main image: explicit value → first real <img> in the body → fallback. */
export function extractMainImage(html, fallback = DEFAULT_OG_IMAGE) {
  const source = String(html || '');
  const img = source.match(/<img\b[^>]*\bsrc\s*=\s*["']([^"']+)["']/i);
  let found = img && img[1];
  if (!found || found.startsWith('data:')) {
    const og =
      source.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i) ||
      source.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i);
    found = og && og[1];
  }
  return found && !found.startsWith('data:') ? found : fallback;
}

/** Normalise Unsplash-style URLs to the 1200x630 ratio social crawlers prefer. */
export function ogSized(url) {
  const raw = String(url || '');
  if (!raw.includes('images.unsplash.com')) return raw;
  if (/[?&]h=630/.test(raw)) return raw;
  const withHeight = `${raw}${raw.includes('?') ? '&' : '?'}h=630`;
  return /[?&]fit=/.test(raw) ? withHeight : `${withHeight}&fit=crop`;
}

function imageMime(url) {
  if (/\.svg(?:$|\?)/i.test(url)) return 'image/svg+xml';
  if (/\.png(?:$|\?)/i.test(url)) return 'image/png';
  if (/\.webp(?:$|\?)/i.test(url)) return 'image/webp';
  return 'image/jpeg';
}

export function jsonLdScript(data) {
  if (!data) return '';
  const json = JSON.stringify(data).replace(/</g, '\\u003c').replace(/--/g, '\\u002d\\u002d');
  return `<script type="application/ld+json">${json}</script>`;
}

/**
 * Build the complete <head> metadata block for one page/entity.
 * `alternates` is an optional prebuilt string of <link rel="alternate"> tags.
 */
export function metaTags({
  host,
  title,
  description,
  canonical = '/',
  alternates = '',
  image = DEFAULT_OG_IMAGE,
  imageAlt = '',
  type = 'website',
  lang = 'en_US',
  siteName = 'comm.ly network',
  robots = 'index, follow',
  publishedTime = '',
  modifiedTime = '',
  section = '',
  tags = [],
  jsonLd = null
}) {
  const canonicalUrl = absoluteUrl(host, canonical);
  const imageUrl = image ? absoluteUrl(host, ogSized(image)) : '';
  const ogType = type === 'article' || type === 'profile' || type === 'product' ? type : 'website';
  const safeTitle = esc(title);
  const safeDesc = esc(description);
  const safeAlt = esc(imageAlt || title);

  const lines = [
    `<title>${safeTitle}</title>`,
    `<meta name="description" content="${safeDesc}" />`,
    `<meta name="robots" content="${esc(robots)}" />`,
    `<link rel="canonical" href="${esc(canonicalUrl)}" />`,
    alternates,
    `<meta property="og:type" content="${ogType}" />`,
    `<meta property="og:site_name" content="${esc(siteName)}" />`,
    `<meta property="og:title" content="${safeTitle}" />`,
    `<meta property="og:description" content="${safeDesc}" />`,
    `<meta property="og:url" content="${esc(canonicalUrl)}" />`,
    `<meta property="og:locale" content="${esc(lang)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${safeTitle}" />`,
    `<meta name="twitter:description" content="${safeDesc}" />`,
    `<meta name="twitter:url" content="${esc(canonicalUrl)}" />`
  ];

  if (lang === 'ar_LY') lines.push('<meta property="og:locale:alternate" content="en_US" />');
  else lines.push('<meta property="og:locale:alternate" content="ar_LY" />');

  if (imageUrl) {
    lines.push(
      `<meta property="og:image" content="${esc(imageUrl)}" />`,
      `<meta property="og:image:secure_url" content="${esc(imageUrl)}" />`,
      `<meta property="og:image:type" content="${imageMime(imageUrl)}" />`,
      '<meta property="og:image:width" content="1200" />',
      '<meta property="og:image:height" content="630" />',
      `<meta property="og:image:alt" content="${safeAlt}" />`,
      `<meta name="twitter:image" content="${esc(imageUrl)}" />`,
      `<meta name="twitter:image:alt" content="${safeAlt}" />`
    );
  }

  if (ogType === 'article') {
    if (publishedTime) lines.push(`<meta property="article:published_time" content="${esc(publishedTime)}" />`);
    if (modifiedTime) lines.push(`<meta property="article:modified_time" content="${esc(modifiedTime)}" />`);
    if (section) lines.push(`<meta property="article:section" content="${esc(section)}" />`);
    for (const tag of tags || []) lines.push(`<meta property="article:tag" content="${esc(tag)}" />`);
  }

  lines.push(jsonLdScript(jsonLd));
  return lines.filter(Boolean).join('\n  ');
}

function breadcrumbJsonLd(items) {
  if (!items || !items.length) return undefined;
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url
    }))
  };
}

/** Generic WebPage schema for ordinary static pages. */
export function webPageJsonLd({ host, url, title, description, image, lang = 'en', name, breadcrumbs = [] }) {
  const fullUrl = absoluteUrl(host, url);
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': fullUrl,
        name: title,
        description,
        inLanguage: lang,
        url: fullUrl,
        isPartOf: { '@type': 'WebSite', name: name || host, url: `https://${host}/` },
        ...(image ? { primaryImageOfPage: { '@type': 'ImageObject', url: absoluteUrl(host, ogSized(image)) } } : {}),
        ...(breadcrumbs.length ? { breadcrumb: breadcrumbJsonLd(breadcrumbs) } : {})
      }
    ]
  };
  return data;
}

/** Generic schema for deep-link entities such as events and products. */
export function entityJsonLd({ host, url, title, description, image, lang = 'en', kind = 'Event', startDate, endDate, location, brand }) {
  const fullUrl = absoluteUrl(host, url);
  const node = {
    '@type': kind,
    '@id': fullUrl,
    name: title,
    description,
    url: fullUrl,
    inLanguage: lang,
    ...(image ? { image: absoluteUrl(host, ogSized(image)) } : {})
  };
  if (kind === 'Event') {
    if (startDate) node.startDate = startDate;
    if (endDate) node.endDate = endDate;
    if (location) node.location = { '@type': 'Place', name: location };
    if (brand) node.organizer = { '@type': 'Organization', name: brand };
  }
  if (kind === 'Product' && brand) node.brand = { '@type': 'Brand', name: brand };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      node,
      breadcrumbJsonLd([
        { name: host, url: `https://${host}/` },
        { name: `${kind}s`, url: `https://${host}/${String(kind).toLowerCase()}/` },
        { name: title, url: fullUrl }
      ])
    ].filter(Boolean)
  };
}
