"use client";
import { ContactUsSocialMediaIcon } from "@/components/shared/footer/social-media-icon";
import Image from "next/image";
import Link from "next/link";

export default function ContactUsDetails() {
  return (
    <div className="px-4 md:px-8 mt-6 max-w-5xl mx-auto">
      {/* Header - Centered */}

      {/* Two Column Layout - Centered */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Left Column - Contact Info */}

        <div>
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-6 md:text-4xl">
              Let&apos;s Talk
            </h2>
            <p className="text-base leading-relaxed text-slate-600 max-w-2xl mx-auto">
              Have some big idea or brand to develop and need help? Then reach
              out we&apos;d love to hear about your project and provide help.
            </p>
          </div>
          <div className="space-y-8">
            <div>
              <h3 className="text-slate-900 text-base font-semibold">Email</h3>
              <ul className="mt-4">
                <li className="flex items-center">
                  <div className="flex items-center justify-center bg-slate-200 w-10 h-10 p-2 rounded-full shrink-0">
                    <img
                      src="/envelope.svg"
                      alt=""
                      width={24}
                      height={24}
                      style={{
                        filter:
                          "invert(49%) sepia(2%) saturate(4517%) hue-rotate(177deg) brightness(91%) contrast(98%)",
                      }}
                    />
                  </div>
                  <div className="ml-4">
                    <small className="block text-xs text-slate-500">Mail</small>
                    <Link
                      href="mailto:info@example.com"
                      className="text-sm font-semibold text-honey hover:text-honey-500 transition-colors"
                    >
                      info@example.com
                    </Link>
                  </div>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-slate-900 text-base font-semibold">
                Socials
              </h3>
              <ul className="flex flex-wrap mt-4 gap-2">
                <ContactUsSocialMediaIcon />
              </ul>
            </div>
          </div>
        </div>
        {/* Right Column - Direct contact */}
        <aside className="rounded-3xl border border-amber-100 bg-white p-7 shadow-sm sm:p-9">
          <h3 className="text-xl font-bold text-slate-900">
            Reach us directly
          </h3>
          <p className="mt-2 leading-7 text-slate-600">
            This storefront is a frontend-only preview, so messages are sent
            through your own email or WhatsApp app rather than stored on a
            server.
          </p>
          <a
            href="mailto:info@example.com"
            className="mt-5 inline-flex rounded-full border border-amber-300 px-5 py-3 font-semibold text-slate-900 hover:bg-amber-50"
          >
            Email Freebie
          </a>
          <a
            href="https://wa.me/?text=Hello%20Freebie"
            target="_blank"
            rel="noreferrer"
            className="ml-3 mt-5 inline-flex rounded-full bg-amber-300 px-5 py-3 font-semibold text-slate-900 hover:bg-amber-400"
          >
            WhatsApp
          </a>
        </aside>
      </div>
    </div>
  );
}
