import { Metadata } from "next";
import CookieCartPage from "./_components/cookie-cart-page";
export const metadata: Metadata = {
  title: "Cart",
};

export default function Cart() {
  return <CookieCartPage />;
}
