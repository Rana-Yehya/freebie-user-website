export type Language = 'en' | 'ar';
export type Category = { id: string; name_en: string; name_ar: string; description_en: string; description_ar: string; upcoming: boolean; parent_id: string | null };
export type Occasion = { id: string; name_en: string; name_ar: string };
export type Product = { id: string; name: string; ar: string; category: string; categoryId: string | null; parentId: string | null; occasion: string; price: number | null; regularPrice: number | null; discountRate: number; tags: string[]; interests: Occasion[]; imageCount: number; inquiryOnly: boolean; priceEstimate: boolean; img: string | null; images: { url: string; alt: string }[]; desc: string; arDesc: string; size: string };
export type Catalog = { mode: 'live' | 'unavailable'; categories: Category[]; occasions: Occasion[]; products: Product[] };
export const money = (minor: number, lang: Language = 'en') => new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-EG', { style: 'currency', currency: 'EGP', maximumFractionDigits: 2 }).format(minor / 100);
export const displayName = (p: Product, lang: Language) => lang === 'ar' ? (p.ar || p.name) : p.name;
export const tagNames: Record<string, [string, string]> = { featured: ['Featured', 'مميز'], new: ['New', 'جديد'], bestseller: ['Bestseller', 'الأكثر مبيعاً'], limited_edition: ['Limited edition', 'إصدار محدود'] };
