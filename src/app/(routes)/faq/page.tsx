import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers to common questions about shopping and ordering with Freebie Gifts.",
};

const questions = [
  ["What can I find at Freebie?", "Our collection includes playful coloring books, girls’ hair accessories, and thoughtful little gifts. Browse the latest selection in our product catalog."],
  ["How do I place an order?", "Add your favorites to your basket and follow the checkout instructions. We’ll confirm your order details and availability with you directly."],
  ["Do I need to create an account?", "No account is needed to browse and add items to your basket."],
  ["How can I ask about delivery or availability?", "Delivery options and item availability can vary. Please contact us with the items you’re interested in and your location so we can confirm the details."],
  ["Can you help me choose a gift?", "Of course. Tell us a little about the occasion and who you’re shopping for, and we’ll be happy to help you find something thoughtful."],
  ["How can I get in touch?", "Visit our contact page and send us a message. We’ll get back to you as soon as we can."],
];

export default function FAQPage() {
  return (
    <main className="min-h-[60vh] bg-[#fffaf0] px-5 py-14 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-800">Here to help</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">Frequently asked questions</h1>
        <p className="mt-4 max-w-2xl leading-7 text-slate-600">A few helpful details to make finding and sending a little joy easier.</p>
        <div className="mt-10 divide-y divide-amber-200 rounded-3xl border border-amber-100 bg-white px-6 sm:px-8">
          {questions.map(([question, answer]) => (
            <section key={question} className="py-6">
              <h2 className="text-lg font-bold text-slate-900">{question}</h2>
              <p className="mt-2 leading-7 text-slate-600">{answer}</p>
            </section>
          ))}
        </div>
        <p className="mt-8 text-slate-600">Still wondering about something? <Link href="/contact-us" className="font-semibold text-amber-800 underline underline-offset-4">Get in touch</Link>.</p>
      </div>
    </main>
  );
}
