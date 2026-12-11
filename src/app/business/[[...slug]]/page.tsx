import type { Metadata } from "next";
import BusinessApp from "@/components/business/business-app";
import "../business.css";
import "../order.css";

export const metadata: Metadata = { title: "Business OS | Freebie", description: "Freebie's internal business operations workspace." };

export default async function BusinessPage({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await params;
  return <BusinessApp slug={slug} />;
}
