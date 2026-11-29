import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Learn how Freebie Gifts handles information when you browse and shop with us.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-[60vh] bg-[#fffaf0] px-5 py-14 sm:px-8 sm:py-20">
      <article className="mx-auto max-w-3xl rounded-3xl border border-amber-100 bg-white p-6 sm:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-800">Your information matters</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">Privacy policy</h1>
        <p className="mt-4 text-sm text-slate-500">Last updated: November 2026</p>
        <p className="mt-7 leading-7 text-slate-600">This policy explains, in general terms, how Freebie Gifts may handle information when you use this website or contact us. Please review and adapt it to your actual business practices and the laws that apply to your customers.</p>
        <div className="mt-8 flex flex-col gap-7 text-slate-600">
          <section><h2 className="text-xl font-bold text-slate-900">Information you share</h2><p className="mt-2 leading-7">If you contact us or place an order, you may choose to share details such as your name, contact information, delivery details, and order preferences. Please share only what is needed to help us respond or fulfill your request.</p></section>
          <section><h2 className="text-xl font-bold text-slate-900">How information is used</h2><p className="mt-2 leading-7">We use information you provide to respond to enquiries, confirm and manage orders, coordinate delivery, and provide customer support. We do not sell personal information.</p></section>
          <section><h2 className="text-xl font-bold text-slate-900">Cookies and your browser</h2><p className="mt-2 leading-7">This site may use browser storage or cookies to support basic features such as remembering your language preference or shopping basket. You can manage cookies through your browser settings; some site features may not work as expected if they are disabled.</p></section>
          <section><h2 className="text-xl font-bold text-slate-900">Sharing and retention</h2><p className="mt-2 leading-7">We may share relevant information with service providers only where needed to operate the site, communicate with you, or fulfill an order, and retain information only as reasonably needed for those purposes or as required by law.</p></section>
          <section><h2 className="text-xl font-bold text-slate-900">Your choices and questions</h2><p className="mt-2 leading-7">Depending on where you live, you may have rights to access, correct, or request deletion of personal information. Contact us to ask a privacy question or make a request. This page is general information and should be reviewed for compliance with the laws and tools used by your business.</p></section>
        </div>
      </article>
    </main>
  );
}
