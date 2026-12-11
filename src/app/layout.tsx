import type { Metadata } from "next";
import { Marhey } from "next/font/google";
import "./globals.css";

const marhey = Marhey({
  subsets: ["arabic", "latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Freebie Gifts",
    default: "Home | Freebie Gifts",
  },
  description: "Freebie Gifts",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${marhey.className} bg-background h-full antialiased`}>
      <body suppressHydrationWarning className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
