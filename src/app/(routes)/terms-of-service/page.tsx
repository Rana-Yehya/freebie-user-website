import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Read the terms for using the Freebie Gifts website and placing an order.",
};

export default function TermsOfServicePage() {
  return (
    <main className="min-h-[60vh] bg-[#fffaf0] px-5 py-14 sm:px-8 sm:py-20">
      <article className="mx-auto max-w-3xl rounded-3xl border border-amber-100 bg-white p-6 sm:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-800">A few helpful guidelines</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">Terms of service</h1>
        <p className="mt-4 text-sm text-slate-500">Last updated: November 2026</p>
        <p className="mt-7 leading-7 text-slate-600">By browsing or using this website, you agree to use it responsibly and follow these terms. These are general website terms and should be reviewed and tailored to your business, order process, and applicable local law before relying on them.</p>
        <div className="mt-8 flex flex-col gap-7 text-slate-600">
          <section><h2 className="text-xl font-bold text-slate-900">Using this website</h2><p className="mt-2 leading-7">Please use the site lawfully and do not interfere with its security or operation. Product information and availability may change, and we work to keep descriptions and images as accurate as possible.</p></section>
          <section><h2 className="text-xl font-bold text-slate-900">Products and orders</h2><p className="mt-2 leading-7">Product display does not guarantee availability. An order request is subject to our confirmation of item availability, price, delivery details, and any other order arrangements communicated to you before fulfillment.</p></section>
          <section><h2 className="text-xl font-bold text-slate-900">Pricing and delivery</h2><p className="mt-2 leading-7">Applicable prices, delivery options, and any additional charges will be confirmed as part of your order. Please contact us if any order detail is unclear before completing your purchase.</p></section>
          <section><h2 className="text-xl font-bold text-slate-900">Returns and support</h2><p className="mt-2 leading-7">If you have a concern about an order, please contact us promptly so we can understand the issue and discuss the options available under applicable law and our current policies.</p></section>
          <section><h2 className="text-xl font-bold text-slate-900">Updates and contact</h2><p className="mt-2 leading-7">We may update these terms as our site or services change. Continued use after an update means you accept the revised terms. For questions, please use our contact page.</p></section>
        </div>
      </article>
    </main>
  );
}
