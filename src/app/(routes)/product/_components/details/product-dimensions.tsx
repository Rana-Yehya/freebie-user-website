import { ProductItem } from "../../../../../types/product";

export default function ProductDimensions({
  product,
  isArabic = false,
}: {
  product: ProductItem;
  isArabic?: boolean;
}) {
  return (
    <div className="grid grid-cols-2 gap-2 text-sm">
      {product.dimensionsWCm && (
        <div className="flex items-center gap-1">
          <span className="text-slate-400">{isArabic ? "العرض:" : "W:"}</span>
          <span className="font-medium text-slate-700">
            {product.dimensionsWCm}{isArabic ? " سم" : "cm"}
          </span>
        </div>
      )}
      {product.dimensionsHCm && (
        <div className="flex items-center gap-1">
          <span className="text-slate-400">{isArabic ? "الارتفاع:" : "H:"}</span>
          <span className="font-medium text-slate-700">
            {product.dimensionsHCm}{isArabic ? " سم" : "cm"}
          </span>
        </div>
      )}
      {product.dimensionsLCm && (
        <div className="flex items-center gap-1">
          <span className="text-slate-400">{isArabic ? "الطول:" : "L:"}</span>
          <span className="font-medium text-slate-700">
            {product.dimensionsLCm}{isArabic ? " سم" : "cm"}
          </span>
        </div>
      )}
      {product.weightInKg && (
        <div className="flex items-center gap-1">
          <span className="text-slate-400">{isArabic ? "الوزن:" : "Weight:"}</span>
          <span className="font-medium text-slate-700">
            {product.weightInKg}{isArabic ? " كجم" : "kg"}
          </span>
        </div>
      )}
      {/* {product.canBeDeliveredOutsideState !== undefined && (
                      <div className="col-span-2 flex items-center gap-1">
                        <span className="text-slate-400">Delivery:</span>
                        <span
                          className={`font-medium ${product.canBeDeliveredOutsideState ? "text-green-600" : "text-amber-600"}`}
                        >
                          {product.canBeDeliveredOutsideState
                            ? "Nationwide"
                            : "Local Only"}
                        </span>
                      </div>
                    )} */}
      {product.doesNeedPreparation && product.preparationTimeInMinutes && (
        <div className="col-span-2 flex items-center gap-1">
          <span className="text-slate-400">{isArabic ? "وقت التحضير:" : "Prep Time:"}</span>
          <span className="font-medium text-slate-700">
            {product.preparationTimeInMinutes} {isArabic ? "دقيقة" : "mins"}
          </span>
        </div>
      )}
    </div>
  );
}
