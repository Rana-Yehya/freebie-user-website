import "./crm.css";
import "./products.css";
import { BusinessDataProvider } from "@/components/business/business-data-provider";
import { InventoryProvider } from "@/components/business/inventory-provider";
import "./inventory.css";
import "./mrp.css";
import "./production.css";
import { ProductionProvider } from "@/components/business/production-provider";
import { MrpProvider } from "@/components/business/mrp-provider";
import { ShippingProvider } from "@/components/business/shipping-provider";
import "./shipping.css";
import "./finance.css";
import "./support.css";
import { SupportProvider } from "@/components/business/support-provider";
export default function BusinessLayout({children}:{children:React.ReactNode}) {
  return <BusinessDataProvider><InventoryProvider><MrpProvider><ProductionProvider><ShippingProvider><SupportProvider>{children}</SupportProvider></ShippingProvider></ProductionProvider></MrpProvider></InventoryProvider></BusinessDataProvider>;
}
