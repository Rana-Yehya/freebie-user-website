import { CategoryItem, SubcategoryItem } from "../../../../../types/category";
import Link from "next/link";
import { catalogCategories } from "@/lib/catalog";

export default function ProductCategoryAndSubcategory({
  category,
  subcategory,
  isArabic = false,
}: {
  category?: CategoryItem;
  subcategory?: SubcategoryItem;
  isArabic?: boolean;
}) {
  const catalogCategory = catalogCategories.find(
    (item) =>
      (category?.id && item.id === category.id) ||
      (category?.name?.defaultName && item.name?.defaultName === category.name.defaultName),
  );
  const catalogSubcategory = catalogCategories
    .flatMap((item) => item.subcategories ?? [])
    .find(
      (item) =>
        (subcategory?.id && item.id === subcategory.id) ||
        (subcategory?.name?.defaultName && item.name?.defaultName === subcategory.name.defaultName),
    );
  const categoryName = isArabic
    ? category?.name?.arName || catalogCategory?.name?.arName || category?.name?.defaultName
    : category?.name?.defaultName;
  const subcategoryName = isArabic
    ? subcategory?.name?.arName || catalogSubcategory?.name?.arName || subcategory?.name?.defaultName
    : subcategory?.name?.defaultName;

  return (
    <div dir={isArabic ? "rtl" : "ltr"} className="flex items-center gap-2 text-xs text-slate-400 mb-3">
      {category && (
        <Link href={`/product/search?categoryId=${category.id}`} className="transition-colors hover:text-slate-600">
          {categoryName}
        </Link>
      )}
      {subcategory && category?.id && (
        <>
          <span className="text-slate-300">/</span>
          <Link href={`/product/search?categoryId=${category.id}&subcategoryId=${subcategory.id}`} className="transition-colors hover:text-slate-600">
            {subcategoryName}
          </Link>
        </>
      )}
    </div>
  );
}
