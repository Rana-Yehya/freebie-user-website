import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { catalogProducts } from "@/lib/catalog";
import ProductDetails from "../_components/details/product-details";

export const metadata: Metadata = {
  title: "Product Details",
};

export function generateStaticParams() {
  return catalogProducts.map((product) => ({ productId: product.id ?? "" }));
}

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ productId: string }>;
}) {
  const { productId } = await params;
  const product = catalogProducts.find((item) => item.id === productId);
  if (!product) return notFound();

  return (
    <section className="page-enter bg-white py-12 sm:py-24">
      <ProductDetails product={product} />
    </section>
  );
}
