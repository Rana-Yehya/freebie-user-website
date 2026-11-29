import { findCatalogProducts } from "@/lib/catalog";
import type { ProductQueryRequest } from "../../../../../types/product-query";

export default function searchProducts(query: ProductQueryRequest = {}) {
  const products = findCatalogProducts(query);
  const page = Math.max(1, query.page ?? 1);
  const limit = Math.max(1, query.limit ?? 12);
  const start = (page - 1) * limit;
  return {
    isSuccess: true,
    message: "Products loaded.",
    count: products.length,
    data: products.slice(start, start + limit),
  };
}
