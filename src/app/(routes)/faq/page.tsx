import { Policy } from "@/components/shared/pages";
export const metadata = {
  title: "Frequently asked questions",
  alternates: { canonical: "/faq" },
};
export default function Page() {
  return (
    <Policy
      title={["Frequently asked questions", "الأسئلة الشائعة"]}
      sections={[
        [
          "How do I order?",
          "كيف أطلب؟",
          "Add products to your cart and continue to WhatsApp. We will confirm the order and payment details.",
          "أضف المنتجات إلى السلة وتابع إلى واتساب. سنؤكد الطلب وتفاصيل الدفع.",
        ],
        [
          "Can I add a gift card?",
          "هل يمكنني إضافة بطاقة هدية؟",
          "Yes, add a handwritten gift card for 30 EGP in your cart.",
          "نعم، أضف بطاقة هدية بخط اليد مقابل ٣٠ جنيه في السلة.",
        ],
        [
          "How much is delivery?",
          "كم تكلفة التوصيل؟",
          "Delivery fees are confirmed on WhatsApp.",
          "يتم تأكيد مصاريف التوصيل عبر واتساب.",
        ],
      ]}
    />
  );
}
