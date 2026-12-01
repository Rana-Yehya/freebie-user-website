import Link from "next/link";
import { ReactNode } from "react";
import FacebookIcon from "@/public/facebook.svg";
import LinkedInIcon from "@/public/linkedin.svg";
import InstagramIcon from "@/public/instagram.svg";
import YoutubeIcon from "@/public/youtube.svg";
import TiktokIcon from "@/public/tiktok.svg";
import SnapchatIcon from "@/public/snapchat.svg";
import TwitterIcon from "@/public/twitter.svg";

interface SocialMediaIconProps {
  label: string;
  href: string;
  className?: string;
  children: ReactNode;
}
function SocialMediaIcon({
  label,
  href,
  className,
  children,
}: SocialMediaIconProps) {
  return (
    <Link
      href={href}
      className={`text-slate-400 hover:text-indigo-500 transition-colors ${className}`}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      {/* <SnapchatIcon className="w-6 h-6 primary" /> */}
    </Link>
  );
}

export function FooterSocialMediaIcon({ isArabic = false }: { isArabic?: boolean }) {
  const socialLinks = [
    { label: "X", href: "https://x.com", Icon: TwitterIcon },
    { label: "Facebook", href: "https://facebook.com", Icon: FacebookIcon },
    { label: "LinkedIn", href: "https://linkedin.com", Icon: LinkedInIcon },
    { label: "Instagram", href: "https://instagram.com", Icon: InstagramIcon },
    { label: "TikTok", href: "https://tiktok.com", Icon: TiktokIcon },
    { label: "YouTube", href: "https://youtube.com", Icon: YoutubeIcon },
    { label: "Snapchat", href: "https://snapchat.com", Icon: SnapchatIcon },
  ];
  return (
    <div
      data-motion="social"
      className="flex flex-wrap items-center gap-x-4 gap-y-3"
      style={{
        opacity: 1,
        transform: "translateY(0px)",
        filter: "blur(0px)",
      }}
    >
      <span className="w-full text-sm text-slate-400 sm:w-auto">{isArabic ? "تابعونا:" : "Follow us:"}</span>
      {socialLinks.map(({ label, href, Icon }) => (
        <SocialMediaIcon key={label} href={href} label={isArabic ? `تابعنا على ${label}` : label} className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400">
          <Icon className="size-6 footer-icon" />
        </SocialMediaIcon>
      ))}
    </div>
  );
}

export function ContactUsSocialMediaIcon() {
  return (
    <div
      data-motion="social"
      className="flex flex-wrap items-center gap-3"
      style={{
        opacity: 1,
        transform: "translateY(0px)",
        filter: "blur(0px)",
      }}
    >
      <SocialMediaIcon
        href="#"
        label="X"
        className="flex items-center bg-slate-200 w-8 h-8 p-2 rounded-full focus:outline-none focus-visible:ring-2"
      >
        <TwitterIcon className="w-6 h-6 contact-icon" />
      </SocialMediaIcon>
      <SocialMediaIcon
        href="#"
        label="Facebook"
        className="flex items-center bg-slate-200 w-8 h-8 p-2 rounded-full focus:outline-none focus-visible:ring-2"
      >
        <FacebookIcon className="w-6 h-6 contact-icon" />
      </SocialMediaIcon>

      <SocialMediaIcon
        href="#"
        label="LinkedIn"
        className="flex items-center bg-slate-200 w-8 h-8 p-2 rounded-full focus:outline-none focus-visible:ring-2"
      >
        <LinkedInIcon className="w-6 h-6 contact-icon" />
      </SocialMediaIcon>
      <SocialMediaIcon
        href="#"
        label="Instagram"
        className="flex items-center bg-slate-200 w-8 h-8 p-2 rounded-full focus:outline-none focus-visible:ring-2"
      >
        <InstagramIcon className="w-6 h-6 contact-icon" />
      </SocialMediaIcon>

      <SocialMediaIcon
        href="#"
        label="Tiktok"
        className="flex items-center bg-slate-200 w-8 h-8 p-2 rounded-full focus:outline-none focus-visible:ring-2"
      >
        <TiktokIcon className="w-6 h-6 contact-icon" />
      </SocialMediaIcon>
      <SocialMediaIcon
        href="#"
        label="Youtube"
        className="flex items-center bg-slate-200 w-8 h-8 p-2 rounded-full focus:outline-none focus-visible:ring-2"
      >
        <YoutubeIcon className="w-6 h-6 contact-icon" />
      </SocialMediaIcon>
      <SocialMediaIcon
        href="#"
        label="Snapchat"
        className="flex items-center bg-slate-200 w-8 h-8 p-2 rounded-full focus:outline-none focus-visible:ring-2"
      >
        <SnapchatIcon className="w-6 h-6 contact-icon" />
      </SocialMediaIcon>
    </div>
  );
}
