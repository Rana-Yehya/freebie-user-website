import "./crm.css";
import "./products.css";
import { BusinessDataProvider } from "@/components/business/business-data-provider";
import { InventoryProvider } from "@/components/business/inventory-provider";
import "./inventory.css";
export default function BusinessLayout({children}:{children:React.ReactNode}) {
  return <BusinessDataProvider><InventoryProvider>{children}</InventoryProvider></BusinessDataProvider>;
}
