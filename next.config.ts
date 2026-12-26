import type { NextConfig } from "next";
const config: NextConfig = {
  poweredByHeader: false,
  output: "standalone",
  async redirects() {
    return [
      { source: "/products", destination: "/product/search", permanent: true },
      { source: "/products/:productId", destination: "/product/:productId", permanent: true },
      { source: "/categories", destination: "/category", permanent: true },
      { source: "/store", destination: "/", permanent: true },
      { source: "/store/product/:productId", destination: "/product/:productId", permanent: true },
      { source: "/store/products", destination: "/product/search", permanent: true },
      { source: "/store/categories", destination: "/category", permanent: true },
      { source: "/store/cart", destination: "/cart", permanent: true },
      { source: "/store/about", destination: "/about-us", permanent: true },
      { source: "/store/occasion/ramadan", destination: "/occasions/ramadan", permanent: true },
    ];
  },
};
export default config;
