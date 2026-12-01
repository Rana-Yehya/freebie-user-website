interface ProductTagProps {
  isArabic?: boolean;
  isBestSeller?: boolean;
  isNew?: boolean;
  isFeatured?: boolean;
  className?: string;
}

export default function ProductTag({
  isArabic = false,
  isBestSeller,
  isNew,
  isFeatured,
  className,
}: ProductTagProps) {
  return (
    <>
      {isBestSeller && (
        <span
          data-motion="badge"
          className={`px-2.5 py-1.5 bg-honey text-white text-[11px] sm:px-4 sm:py-2 sm:text-sm font-semibold rounded-full shadow-lg ${className}`}
          style={{
            opacity: 1,
            transform: "translateY(0px)",
            filter: "blur(0px)",
          }}
        >
          {isArabic ? "الأكثر مبيعاً" : "Best Seller"}
        </span>
      )}

      {/* New Badge */}
      {isNew && (
        <span
          data-motion="badge"
          className={`rounded-full bg-blue-500 px-2.5 py-1.5 text-[11px] font-semibold text-white shadow-lg sm:px-4 sm:py-2 sm:text-sm ${className}`}
          style={{
            opacity: 1,
            transform: "translateY(0px)",
            filter: "blur(0px)",
          }}
        >
          {isArabic ? "جديد" : "New"}
        </span>
      )}

      {/* Featured Badge */}
      {isFeatured && (
        <span
          data-motion="badge"
          className={`rounded-full bg-purple-500 px-2.5 py-1.5 text-[11px] font-semibold text-white shadow-lg sm:px-4 sm:py-2 sm:text-xs ${className}`}
          style={{
            opacity: 1,
            transform: "translateY(0px)",
            filter: "blur(0px)",
          }}
        >
          {isArabic ? "مميز" : "Featured"}
        </span>
      )}
    </>
  );
}
