"use client";
import Link from "next/link";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import OrderCreate from "./order-create";
import OrderList from "./order-list";
import OrderDetail from "./order-detail";
import { CustomerDirectory, CustomerProfile } from "./crm-customers";
import { LeadsPage, QuotationsPage } from "./crm-leads";
import Shell, { titleForPath } from "./shell";
import Dashboard from "./dashboard";
import { useBusinessData } from "./business-data-provider";
import { ProductCatalog, ProductCategories } from "./product-catalog";
import ProductDetail from "./product-detail";
import { InventoryDetail, InventoryPage } from "./inventory-pages";

export default function BusinessApp({slug}:{slug:string[]}) {
  const {orders}=useBusinessData(); const [creating,setCreating]=useState(false);
  const current=slug.length?`/business/${slug[0]}`:"/business";
  let content:React.ReactNode;
  if(!slug.length) content=<Dashboard orders={orders} onCreate={()=>setCreating(true)}/>;
  else if(slug[0]==="orders" && slug[1]) content=<OrderDetail id={slug[1]}/>;
  else if(slug[0]==="orders" || slug[0]==="draft-orders") content=<OrderList key={slug[0]} drafts={slug[0]==="draft-orders"} onCreate={()=>setCreating(true)}/>;
  else if(slug[0]==="customers" && slug[1]) content=<CustomerProfile id={slug[1]}/>;
  else if(slug[0]==="customers") content=<CustomerDirectory/>;
  else if(slug[0]==="customer-segments") content=<CustomerDirectory mode="segments"/>;
  else if(slug[0]==="loyalty-and-rewards") content=<CustomerDirectory mode="loyalty"/>;
  else if(slug[0]==="leads") content=<LeadsPage/>;
  else if(slug[0]==="quotations") content=<QuotationsPage/>;
  else if(slug[0]==="product-catalog" && slug[1]) content=<ProductDetail id={slug[1]}/>;
  else if(slug[0]==="categories") content=<ProductCategories/>;
  else if(slug[0]==="stock-items" && slug[1]) content=<InventoryDetail id={slug[1]}/>;
  else if(["inventory-overview","stock-items","finished-products","raw-materials","packaging-materials","components","consumables","stock-movements","stock-reservations","warehouses","stock-adjustments","inventory-counts"].includes(slug[0])) content=<InventoryPage key={slug[0]} mode={slug[0]}/>;
  else if(["product-catalog","product-variants","customization-templates","product-bundles","price-lists"].includes(slug[0])) content=<ProductCatalog mode={slug[0]}/>;
  else content=<main className="inner-page"><div className="eyebrow">FREEBIE BUSINESS OS</div><h1>{titleForPath(slug[0])}</h1><p>Manage this part of your business from one place.</p><section className="panel placeholder-panel"><div className="placeholder-icon"><ChevronDown size={22}/></div><h2>{titleForPath(slug[0])} is coming soon</h2><p>This module is not available in the prototype yet. Your workspace is ready to grow with your business.</p><Link className="outline-button" href="/business">Back to dashboard</Link></section></main>;
  return <Shell current={current} onCreate={()=>setCreating(true)}>{content}{creating&&<OrderCreate onClose={()=>setCreating(false)}/>}</Shell>;
}
