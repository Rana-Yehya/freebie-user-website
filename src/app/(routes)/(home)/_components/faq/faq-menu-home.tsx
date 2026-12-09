import FaqItem from "./faq-item";
import FaqTitleDescription from "./faq-title-description";

const questions = [
  {
    id: "coloring",
    question: { defaultName: "What can I find in the collection?" },
    answer: {
      defaultName:
        "Browse playful coloring books, girls’ hair accessories, and thoughtful little gifts.",
    },
  },
  {
    id: "order",
    question: { defaultName: "How do I place an order?" },
    answer: {
      defaultName:
        "Add your favorites to the basket, then send your order details to us through WhatsApp. We’ll confirm availability and delivery with you directly.",
    },
  },
  {
    id: "backend",
    question: { defaultName: "Do I need an account?" },
    answer: {
      defaultName:
        "No account is needed. Your basket stays in this browser while you shop.",
    },
  },
];

export default function FAQMenuHome() {
  return (
    <section className="border-t border-amber-100 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FaqTitleDescription />
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            {questions.map((item) => (
              <FaqItem key={item.id} item={item} />
            ))}
          </div>
          <aside className="rounded-3xl bg-[#fffaf0] p-7 sm:p-9">
            <p className="text-sm font-bold uppercase tracking-[.16em] text-amber-800">
              Need a hand?
            </p>
            <h3 className="mt-3 text-2xl font-bold text-slate-900">
              We’re happy to help.
            </h3>
            <p className="mt-2 leading-7 text-slate-600">
              Get in touch directly and we’ll help you choose something lovely.
            </p>
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_PHONE_NUMBER}?text=Hello%20Freebie`}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex rounded-full bg-amber-300 px-6 py-3 font-bold text-slate-900 hover:bg-amber-400"
            >
              Chat on WhatsApp
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
