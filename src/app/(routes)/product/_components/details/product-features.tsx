import ProductTag from "./product-tag";

interface ProductFeaturesProps {
  isArabic?: boolean;
  isBestSeller?: boolean;
  discountPercentage?: number;
  hasDiscount?: boolean;
  isNew?: boolean;
  isFeatured?: boolean;
}

export default function ProductFeatures({
  isArabic = false,
  isBestSeller = false,
  discountPercentage = 0,
  hasDiscount = false,
  isNew = false,
  isFeatured = false,
}: ProductFeaturesProps) {
  return (
    <div className="absolute left-2 top-2 flex max-w-[calc(100%-1rem)] flex-wrap items-start gap-1.5 sm:left-4 sm:top-4 sm:gap-2">
      {/* Best Seller Badge */}
      <ProductTag
        isArabic={isArabic}
        isBestSeller={isBestSeller}
        isNew={isNew}
        isFeatured={isFeatured}
      />
      {/* Discount Badge */}
      {hasDiscount && discountPercentage > 0 && (
        <span
          data-motion="badge"
          className="rounded-full bg-red-500 px-2.5 py-1.5 text-[11px] font-semibold text-white shadow-lg sm:px-4 sm:py-2 sm:text-sm"
          style={{
            opacity: 1,
            transform: "translateY(0px)",
            filter: "blur(0px)",
          }}
        >
          {isArabic ? `خصم ${discountPercentage}%` : `-${discountPercentage}%`}
        </span>
      )}
    </div>
  );
}
