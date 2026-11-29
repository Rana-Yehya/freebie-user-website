import { CategoryItem, SubcategoryItem } from "../../../../../types/category";
import Link from "next/link";

export default function ProductCategoryAndSubcategory({
  category,
  subcategory,
}: {
  category?: CategoryItem;
  subcategory?: SubcategoryItem;
}) {
  return (
    <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
      {category && (
        <Link href={`/product/search?categoryId=${category.id}`} className="transition-colors hover:text-slate-600">
          {category.name?.defaultName}
        </Link>
      )}
      {subcategory && category?.id && (
        <>
          <span className="text-slate-300">/</span>
          <Link href={`/product/search?categoryId=${category.id}&subcategoryId=${subcategory.id}`} className="transition-colors hover:text-slate-600">
            {subcategory.name?.defaultName}
          </Link>
        </>
      )}
    </div>
  );
}
