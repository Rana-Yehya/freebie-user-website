import ProductCard from "../../../../../components/shared/card/product-card";
import { findCatalogProducts } from "../../../../../lib/catalog";
import type { ProductQueryRequest } from "../../../../../types/product-query";

export default function ProductDisplay({ tag, limit = 12 }: ProductQueryRequest) {
  const products = findCatalogProducts({ tag }).slice(0, limit);
  return products.map((product) => (
    <div key={product.id} className="w-72 flex-shrink-0 sm:w-80">
      <ProductCard product={product} />
    </div>
  ));
}
