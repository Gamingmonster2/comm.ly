/**
 * Optional deep-link entities (events, products, offers, ...).
 *
 * Every entry produces its own static page at /<kind>/<id>/ (and /ar/<kind>/<id>/)
 * with independent <title>, description, og:image, canonical URL and JSON-LD.
 * Add entries here and rebuild — no other code changes are needed.
 *
 * Shape:
 * {
 *   kind: 'event',              // URL segment + schema.org type (event/product/...)
 *   id: 'launch-day',           // URL segment, unique inside the kind
 *   image: 'https://...',       // main image → used automatically for og:image
 *   startDate: '2026-12-01T18:00:00Z',
 *   location: 'Online',
 *   ar: { title, description, body: '...' },
 *   en: { title, description, body: '...' }
 * }
 */
export const ENTITIES = [];
