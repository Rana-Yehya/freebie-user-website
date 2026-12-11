import Header from "@/components/shared/header/header";
import Footer from "@/components/shared/footer/footer";
import ErrorBoundary from "../custom-error-boundary";
import checkAuth from "../check-auth";

export default async function StorefrontLayout({ children }: { children: React.ReactNode }) {
  const isAuthenticated = await checkAuth();
  return <><Header isAuthenticated={isAuthenticated} /><ErrorBoundary title="Error">{children}</ErrorBoundary><Footer /></>;
}
