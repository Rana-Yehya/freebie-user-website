import HomeMainImage from "./_components/home-main-image";
import { HomeSections } from "@/components/shared/pages";
export const metadata = { alternates: { canonical: "/" } };
export default function Home() {
  return (
    <>
      <HomeMainImage />
      <HomeSections />
    </>
  );
}
