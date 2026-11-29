import type { CategoryItem } from "../types/category";
import type { OccasionItem } from "../types/occasion";
import type { ProductItem } from "../types/product";
import type { ProductQueryRequest } from "../types/product-query";

export const catalogCategories: CategoryItem[] = [
  {
    id: "coloring-books",
    name: { defaultName: "Books", arName: "كتب" },
    image: { secureUrl: "/coloring-books.png" },
    subcategories: [
      { id: "coloring-sets", name: { defaultName: "Coloring sets", arName: "مجموعات التلوين" }, image: { secureUrl: "/coloring-books.png" } },
      { id: "stories", name: { defaultName: "Stories", arName: "قصص" }, image: { secureUrl: "/coloring-books.png" } },
    ],
  },
  {
    id: "accessories",
    name: { defaultName: "Accessories", arName: "إكسسوارات" },
    image: { secureUrl: "/girls-accessories.png" },
    subcategories: [
      { id: "necklaces", name: { defaultName: "Necklaces", arName: "قلادات" }, image: { secureUrl: "/girls-accessories.png" } },
      { id: "sets", name: { defaultName: "Sets", arName: "مجموعات" }, image: { secureUrl: "/girls-accessories.png" } },
      { id: "rings", name: { defaultName: "Rings", arName: "خواتم" }, image: { secureUrl: "/girls-accessories.png" } },
      { id: "bracelets", name: { defaultName: "Bracelets", arName: "أساور" }, image: { secureUrl: "/girls-accessories.png" } },
      { id: "earrings", name: { defaultName: "Earrings", arName: "أقراط" }, image: { secureUrl: "/girls-accessories.png" } },
    ],
  },
  {
    id: "photos",
    name: { defaultName: "Photo keepsakes", arName: "ذكريات مصورة" },
    image: { secureUrl: "/about.png" },
    subcategories: [
      { id: "memory-books", name: { defaultName: "Memory books", arName: "كتب الذكريات" }, image: { secureUrl: "/about.png" } },
      { id: "photo-magnets", name: { defaultName: "Photo magnets", arName: "مغناطيس الصور" }, image: { secureUrl: "/about.png" } },
    ],
  },
  {
    id: "gift-cards",
    name: { defaultName: "Gift cards", arName: "بطاقات الهدايا" },
    image: { secureUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-HKo8fLQy9IHPDRlNgJKW97vZxTBbHs.png" },
    subcategories: [],
  },
];

export const catalogOccasions: OccasionItem[] = [
  { id: "birthday", name: { defaultName: "Birthday", arName: "عيد الميلاد" } },
  { id: "everyday", name: { defaultName: "Everyday joy", arName: "فرحة كل يوم" } },
];

export const catalogProducts: ProductItem[] = [
  {
    id: "coloring-garden",
    name: { defaultName: "Little Garden Coloring Book", arName: "كتاب تلوين الحديقة الصغيرة" },
    description: { defaultName: "A cheerful coloring book filled with flowers, friendly bugs, and garden discoveries.", arName: "كتاب تلوين ممتع مليء بالزهور والحشرات اللطيفة واكتشافات الحديقة." },
    detailedDescription: { defaultName: "A lovely screen-free activity for quiet afternoons, creative play, and thoughtful gifting. Includes a variety of playful illustrations ready for little artists to make their own." },
    mainImage: { secureUrl: "/coloring-books.png" },
    images: [{ secureUrl: "/coloring-books.png" }],
    price: 180,
    actualPrice: 220,
    tags: "featured",
    avgRating: 5,
    reviewsCount: 12,
    category: catalogCategories[0],
    subcategory: catalogCategories[0].subcategories?.[0],
    occasions: [catalogOccasions[0], catalogOccasions[1]],
  },
  {
    id: "coloring-friends",
    name: { defaultName: "Colorful Little Friends Book", arName: "كتاب الأصدقاء الملونين" },
    description: { defaultName: "Meet sweet animal friends in a playful coloring book made for imagination.", arName: "تعرّف على أصدقاء الحيوانات اللطيفين في كتاب تلوين يطلق العنان للخيال." },
    detailedDescription: { defaultName: "A fun, easy-to-enjoy activity for at-home creativity or a thoughtful gift. Bring every page to life with your favorite colors." },
    mainImage: { secureUrl: "/coloring-books.png" },
    images: [{ secureUrl: "/coloring-books.png" }],
    price: 160,
    tags: "new",
    avgRating: 5,
    reviewsCount: 8,
    category: catalogCategories[0],
    subcategory: catalogCategories[0].subcategories?.[1],
    occasions: [catalogOccasions[1]],
  },
  {
    id: "pastel-scrunchies",
    name: { defaultName: "Pastel Scrunchie Set", arName: "مجموعة ربطات شعر بألوان باستيل" },
    description: { defaultName: "Soft, colorful scrunchies that add a sweet finishing touch to everyday looks.", arName: "ربطات شعر ناعمة وملونة تضيف لمسة جميلة إلى إطلالات كل يوم." },
    detailedDescription: { defaultName: "A delightful little accessory set in gentle pastel shades. A lovely pick for birthdays, party favors, or a just-because surprise." },
    mainImage: { secureUrl: "/girls-accessories.png" },
    images: [{ secureUrl: "/girls-accessories.png" }],
    price: 140,
    tags: "bestseller",
    avgRating: 4.8,
    reviewsCount: 16,
    category: catalogCategories[1],
    subcategory: catalogCategories[1].subcategories?.[1],
    occasions: [catalogOccasions[0], catalogOccasions[1]],
    productVariant: [{ id: "scrunchie-pink", color: "E9AFC2", additionalInfo: "Pastel mix" }, { id: "scrunchie-sage", color: "A8B99A", additionalInfo: "Pastel mix" }],
  },
  {
    id: "bow-clip-set",
    name: { defaultName: "Little Bow Hair Clips", arName: "مشابك شعر بفيونكات صغيرة" },
    description: { defaultName: "Playful bow clips to brighten up school days, celebrations, and every little adventure.", arName: "مشابك فيونكات مرحة تضفي البهجة على أيام المدرسة والاحتفالات والمغامرات." },
    detailedDescription: { defaultName: "A lovely accessory set with cheerful colors and a comfortable, easy-to-wear style. Makes a sweet gift for a little one." },
    mainImage: { secureUrl: "/girls-accessories.png" },
    images: [{ secureUrl: "/girls-accessories.png" }],
    price: 125,
    tags: "new",
    avgRating: 4.9,
    reviewsCount: 10,
    category: catalogCategories[1],
    subcategory: catalogCategories[1].subcategories?.[1],
    occasions: [catalogOccasions[0]],
    productVariant: [{ id: "bow-clip-colorful", color: "F2C75C", additionalInfo: "Colorful set" }],
  },
  {
    id: "freebie-gift-card",
    name: { defaultName: "Freebie Handwritten Gift Card", arName: "بطاقة هدية مكتوبة بخط اليد من فريبي" },
    description: { defaultName: "A little note from you, tucked inside. A little card. A lot of love. Every Freebie box can hold a special card, ready for your own words. It opens like a little book, with a dainty satin tie to keep it snug and safe. زي قطرات العسل... هديتك هنا عشان نضيف حلاوة ليومك. Your gift card is editable and can include a handwritten message or signature, making it a keepsake of its own. Add a handwritten gift card for 30 EGP." },
    detailedDescription: { defaultName: "Every Freebie box can hold a special card, ready for your own words. It opens like a little book, with a dainty satin tie to keep it snug and safe. زي قطرات العسل... هديتك هنا عشان نضيف حلاوة ليومك. Your gift card is editable and can include a handwritten message or signature, making it a keepsake of its own. Add a handwritten gift card for 30 EGP." },
    mainImage: { secureUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-HKo8fLQy9IHPDRlNgJKW97vZxTBbHs.png" },
    images: [{ secureUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-HKo8fLQy9IHPDRlNgJKW97vZxTBbHs.png" }],
    price: 30,
    tags: "gift",
    category: catalogCategories[3],
    occasions: [catalogOccasions[0], catalogOccasions[1]],
  },
];

export function findCatalogProducts(query: ProductQueryRequest = {}): ProductItem[] {
  const term = query.name?.trim().toLowerCase();
  return catalogProducts.filter((product) => {
    const name = `${product.name?.defaultName ?? ""} ${product.name?.arName ?? ""}`.toLowerCase();
    const description = `${product.description?.defaultName ?? ""} ${product.description?.arName ?? ""}`.toLowerCase();
    const category = product.category?.id;
    const subcategory = product.subcategory?.id ?? "";
    const price = product.price ?? 0;
    return (!term || name.includes(term) || description.includes(term) || category?.includes(term))
      && (!query.tag || product.tags === query.tag)
      && (query.priceSmall == null || price >= query.priceSmall)
      && (query.priceHigh == null || price <= query.priceHigh)
      && (!query.categoryIds?.length || query.categoryIds.includes(category ?? ""))
      && (!query.subcategoryIds?.length || query.subcategoryIds.includes(subcategory))
      && (!query.occasionIds?.length || product.occasions?.some((occasion) => query.occasionIds?.includes(occasion.id ?? "")))
      && (!query.colors?.length || product.productVariant?.some((variant) => query.colors?.includes(variant.color ?? "")));
  });
}

export function getCatalogQuery() {
  const prices = catalogProducts.map((product) => product.price ?? 0);
  return {
    isSuccess: true,
    message: "Products loaded.",
    categories: catalogCategories,
    occasions: catalogOccasions,
    colors: [...new Set(catalogProducts.flatMap((product) => product.productVariant?.map((variant) => variant.color ?? "") ?? []))],
    minPrice: Math.min(...prices),
    maxPrice: Math.max(...prices),
  };
}
