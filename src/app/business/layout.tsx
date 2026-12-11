import "./crm.css";
import "./products.css";
import { BusinessDataProvider } from "@/components/business/business-data-provider";
export default function BusinessLayout({children}:{children:React.ReactNode}) {
  return <BusinessDataProvider>{children}</BusinessDataProvider>;
}
