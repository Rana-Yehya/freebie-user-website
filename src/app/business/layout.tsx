import "./crm.css";
import "./products.css";
import { BusinessDataProvider } from "@/components/business/business-data-provider";
import { InventoryProvider } from "@/components/business/inventory-provider";
import "./inventory.css";
import "./mrp.css";
import { MrpProvider } from "@/components/business/mrp-provider";
export default function BusinessLayout({children}:{children:React.ReactNode}) {
  return <BusinessDataProvider><InventoryProvider><MrpProvider>{children}</MrpProvider></InventoryProvider></BusinessDataProvider>;
}
