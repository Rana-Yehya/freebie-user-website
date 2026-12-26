import type { Metadata } from "next";
import "./globals.css";
import { siteUrl, indexable } from "@/lib/config";
import { getCatalog } from "@/lib/catalog";
import { StoreProvider } from "@/components/shared/store-provider";
import { Header, Footer } from "@/components/shared/header";
export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Freebie Gifts | Little gifts, lasting joy",
    template: "%s | Freebie Gifts",
  },
  description:
    "Thoughtful gifts, playful coloring books and lovely accessories for every occasion.",
  robots: { index: indexable, follow: indexable },
  icons: { icon: "/assets/logo.png" },
  openGraph: {
    siteName: "Freebie Gifts",
    type: "website",
    images: ["/assets/freebie-gifting-hero.webp"],
  },
};
export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const catalog = await getCatalog();
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <StoreProvider catalog={catalog}>
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
