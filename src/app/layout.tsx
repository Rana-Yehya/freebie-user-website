import type { Metadata, Viewport } from "next";
import { Marhey } from "next/font/google";
import "./globals.css";
import Header from "@/components/shared/header/header";
import Footer from "@/components/shared/footer/footer";
import ErrorBoundary from "./custom-error-boundary";
import { GoogleTagManager } from "@next/third-parties/google";

const marhey = Marhey({
  subsets: ["arabic", "latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Freebie Gifts",
    default: "Freebie Gifts | Little surprises, lots of joy",
  },
  description:
    "Thoughtful gifts, playful coloring books, and lovely accessories to make every occasion sweeter.",
};

export const viewport: Viewport = {
  themeColor: "#fffaf0",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      suppressHydrationWarning
      data-darkreader-proxy-injected="true"
      className={`${marhey.className} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col mt-[68px]"
      >
        <Header />
        <ErrorBoundary title="Error">{children}</ErrorBoundary>
        <Footer />
        <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM_ID!} />
      </body>
    </html>
  );
}
