import Link from "next/link";

interface HeaderNavItemProps {
  title: string;
  href: string;
  scrolled: boolean;
}
export default function HeaderNavItem({
  title,
  href,
  scrolled,
}: HeaderNavItemProps) {
  // ({children }: {

  //   children:  Promise<{
  //       title: string,
  //     href: string,
  //     scrolled: boolean
  //  }>
  // })

  return (
    <Link
      className={`relative hidden items-center justify-center whitespace-nowrap px-3 py-2 text-sm font-medium transition-all after:absolute after:bottom-0 after:left-1/2 after:h-0.5 after:w-0 after:-translate-x-1/2 after:bg-[#fbb72c] after:transition-all hover:text-[#fbb72c] hover:after:w-full lg:flex ${
        scrolled ? "text-[#fbb72c]" : "text-black dark:text-white"
      }`}
      href={href}
    >
      {title}
    </Link>
  );
}
