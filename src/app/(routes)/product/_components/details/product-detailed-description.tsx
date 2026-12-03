"use client";

interface ProductDetailedDescriptionProps {
  title: string;
  className?: string;
}

export default function productDetailedDescription({
  title,
  className = "",
}: ProductDetailedDescriptionProps) {
  // SSR阶段直接返回原始HTML（客户端hydration后会重新清洗）
  let cleanHTML = title;
  if (typeof window !== "undefined") {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const DOMPurify = require("isomorphic-dompurify");
    cleanHTML = DOMPurify.sanitize(title);
  }

  return (
    <div
      data-animate="text"
      className={`text-slate-600 leading-relaxed ${className}`}
      dangerouslySetInnerHTML={{ __html: cleanHTML }}
    />
  );
}
