import HomeMainImage from "./_components/home-main-image";
import HomeReasonsToBuy from "./_components/home-reasons-to-buy";

import HomeGiftPlans from "./_components/home-gift-plans";
import HomeProducts from "./_components/products/home-products";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <HomeMainImage />

      {/* Reasons to Buy */}
      <HomeReasonsToBuy />

      {/* Products Carousel Section */}
      <HomeProducts />

      <HomeGiftPlans />
    </>
  );
}
