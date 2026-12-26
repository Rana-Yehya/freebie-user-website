import { neon } from '@neondatabase/serverless';

const json = (value: unknown, status = 200) => Response.json(value, {
  status, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }
});
const safeId = (id: unknown) => typeof id === 'string' && /^[a-zA-Z0-9_-]{1,80}$/.test(id);
function safeImage(value: unknown): string | null {
  if (typeof value !== 'string' || /[<>"'\s]/.test(value)) return null;
  if (/^\/assets\/[a-zA-Z0-9_.-]+$/.test(value)) return value;
  try { const url = new URL(value); return url.protocol === 'https:' && !url.username && !url.password ? url.href : null; } catch { return null; }
}

export async function catalog(request: Request, databaseUrl?: string, allowDemo = false) {
  if (request.method !== 'GET') return json({ error: 'Method not allowed' }, 405);
  if (!databaseUrl) return allowDemo ? json({ mode: 'demo' }) : json({ mode: 'unavailable', error: 'Catalog temporarily unavailable.' }, 503);
  try {
    const sql = neon(databaseUrl);
    const [categories, occasions, rows] = await sql.transaction([
      sql`SELECT id, name_en, name_ar, description_en, description_ar, upcoming, parent_id FROM freebie_site.categories WHERE published ORDER BY sort_order, id`,
      sql`SELECT id, name_en, name_ar FROM freebie_site.occasions WHERE published ORDER BY sort_order, id`,
      sql`SELECT id, name_en, name_ar, category_en, occasion_en, price_minor, image_url, description_en, description_ar, size_label, category_id, parent_id, inquiry_only, images, price_is_estimate, to_jsonb(v)->'tags' AS tags, to_jsonb(v)->>'discount_rate' AS discount_rate, to_jsonb(v)->>'sale_price_minor' AS sale_price_minor, to_jsonb(v)->'interests' AS interests FROM freebie_site.public_products v ORDER BY id`
    ]);
    const products = rows.filter(r => safeId(r.id) && (r.price_minor === null ? r.inquiry_only === true : Number.isSafeInteger(Number(r.price_minor)) && Number(r.price_minor) >= 0)).map(r => {
      const images = (Array.isArray(r.images) ? r.images : []).flatMap((i: { url: unknown; alt: unknown }) => {
        const url = safeImage(i?.url); return url ? [{ url, alt: typeof i?.alt === 'string' ? i.alt : r.name_en }] : [];
      });
      const primary = images[0]?.url || safeImage(r.image_url) || null;
      const regularPrice = r.price_minor === null ? null : Number(r.price_minor);
      const rate = Number(r.discount_rate || 0);
      const sale = r.sale_price_minor == null ? regularPrice : Number(r.sale_price_minor);
      const validDiscount = regularPrice !== null && regularPrice > 0 && rate > 0 && rate <= 100 && sale !== null && Number.isSafeInteger(sale) && sale >= 0 && sale < regularPrice;
      const tags = Array.isArray(r.tags) ? [...new Set(r.tags.filter((tag: unknown) => typeof tag === 'string' && ['featured', 'new', 'bestseller', 'limited_edition'].includes(tag)))] : [];
      const interests = Array.isArray(r.interests) ? r.interests.filter((i: any) => i && safeId(i.id) && typeof i.name_en === 'string' && typeof i.name_ar === 'string').map((i: any) => ({ id: i.id, name_en: i.name_en, name_ar: i.name_ar })) : [];
      return { id: r.id, name: r.name_en, ar: r.name_ar, category: r.category_en ?? '', categoryId: r.category_id, parentId: r.parent_id, occasion: r.occasion_en ?? '', price: validDiscount ? sale : regularPrice, regularPrice, discountRate: validDiscount ? rate : 0, tags, interests, imageCount: images.length || (safeImage(r.image_url) ? 1 : 0), inquiryOnly: r.price_minor === null, priceEstimate: r.price_is_estimate === true, img: primary, images: images.length ? images : primary ? [{ url: primary, alt: r.name_en }] : [], desc: r.description_en ?? '', arDesc: r.description_ar ?? '', size: r.size_label ?? '' };
    });
    return json({ mode: 'live', categories: categories.filter(r => safeId(r.id)), occasions: occasions.filter(r => safeId(r.id)), products });
  } catch {
    return json({ mode: 'unavailable', error: 'Catalog temporarily unavailable. Contact Freebie to confirm availability.' }, 503);
  }
}
