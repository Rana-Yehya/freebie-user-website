"use client";
import Link from "next/link";
import { useState } from "react";
import { useBusinessData } from "./business-data-provider";
import { Bell, Boxes, ChevronDown, ChevronsLeft, CircleHelp, ClipboardList, Factory, Gift, LayoutDashboard, LifeBuoy, Megaphone, Menu, Moon, PanelLeft, Plus, Search, Settings, ShoppingBag, Sun, Truck, Users, Wallet, BarChart3, X, type LucideIcon } from "lucide-react";

type NavGroup = { label: string; icon: LucideIcon; items: string[] };
const groups: NavGroup[] = [
  {label:"Workspace",icon:LayoutDashboard,items:["Dashboard","My Tasks","Calendar","Notifications"]},
  {label:"Commerce",icon:ShoppingBag,items:["Orders","Draft Orders","Abandoned Carts","Quotations","Returns and Exchanges"]},
  {label:"Customers",icon:Users,items:["All Customers","Leads","Customer Segments","Loyalty and Rewards"]},
  {label:"Communication & Support",icon:LifeBuoy,items:["Unified Inbox","Support Tickets","SLA Management","Saved Replies"]},
  {label:"Products",icon:Gift,items:["Product Catalog","Categories","Product Variants","Customization Templates","Product Bundles","Price Lists"]},
  {label:"Inventory",icon:Boxes,items:["Inventory Overview","Stock Items","Finished Products","Raw Materials","Packaging Materials","Components","Consumables","Stock Movements","Stock Reservations","Warehouses","Stock Adjustments","Inventory Counts"]},
  {label:"Procurement",icon:ClipboardList,items:["Suppliers","Purchase Orders","Goods Receipts","Supplier Returns"]},
  {label:"Manufacturing",icon:Factory,items:["Production Dashboard","Production Orders","Work Orders","Design Approvals","Bill of Materials","Material Requirements Planning","Production Schedule","Quality Control","Waste and Rework"]},
  {label:"Shipping",icon:Truck,items:["Shipping Dashboard","Shipments","Shipping Companies","Delivery Zones","Shipping Rates","Manifests and Pickups","Failed Deliveries","Returned Shipments","COD Reconciliation"]},
  {label:"Finance",icon:Wallet,items:["Financial Overview","Payments","Invoices","Expenses","Refunds","Supplier Payments","Courier Settlements","Profitability","Cash Flow"]},
  {label:"Marketing",icon:Megaphone,items:["Campaigns","Marketing Calendar","Coupons","Audience Segments","Referrals","Automations"]},
  {label:"Analytics",icon:BarChart3,items:["Sales Analytics","Customer Analytics","Product Analytics","Inventory Analytics","Manufacturing Analytics","Shipping Analytics","Marketing Analytics","Financial Analytics","Employee Performance"]},
  {label:"Administration",icon:Settings,items:["Users","Roles and Permissions","Departments","Audit Logs","Integrations","System Settings"]},
];
export const slugify = (value: string) => value.toLowerCase().replace(/ & /g,"-").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
export const itemPath = (item: string) => item === "Dashboard" ? "/business" : item === "All Customers" ? "/business/customers" : `/business/${slugify(item)}`;
export function titleForPath(path: string) { return groups.flatMap(g => g.items).find(item => itemPath(item) === `/business/${path}`) || path.split("-").map(w => w.charAt(0).toUpperCase()+w.slice(1)).join(" "); }

export default function Shell({ children, current, onCreate }: {children: React.ReactNode; current: string; onCreate: () => void}) {
  const { orders } = useBusinessData();
  const [expanded,setExpanded] = useState<string[]>(["Workspace","Commerce","Customers","Communication & Support","Products"]);
  const [collapsed,setCollapsed] = useState(false);
  const [mobile,setMobile] = useState(false);
  const [dark,setDark] = useState(false);
  const [arabic,setArabic] = useState(false);
  const [notice,setNotice] = useState(false);
  const [search,setSearch] = useState("");
  const matching = search.trim() ? groups.flatMap(g => g.items).filter(i => i.toLowerCase().includes(search.toLowerCase())).slice(0,6) : [];
  return <div className={`business-os ${dark ? "os-dark" : ""} ${collapsed ? "is-collapsed" : ""}`} dir={arabic ? "rtl" : "ltr"} lang={arabic ? "ar" : "en"}>
    {mobile && <button className="mobile-backdrop" aria-label="Close navigation" onClick={() => setMobile(false)} />}
    <aside className={`os-sidebar ${mobile ? "mobile-open" : ""}`}>
      <div className="brand"><div className="brand-mark"><Gift size={20}/></div><div className="brand-copy"><strong>freebie<span>.</span></strong><small>BUSINESS OS</small></div><button className="icon-button collapse-btn" aria-label="Collapse navigation" onClick={() => setCollapsed(!collapsed)}><ChevronsLeft size={17}/></button><button className="icon-button mobile-close" aria-label="Close navigation" onClick={() => setMobile(false)}><X size={18}/></button></div>
      <div className="workspace-select"><div className="workspace-icon">F</div><div className="workspace-copy"><strong>Freebie workspace</strong><small>Business account</small></div><ChevronDown size={15}/></div>
      <div className="nav-scroll"><div className="nav-caption">MAIN MENU</div>{groups.map(group => { const Icon=group.icon; const open=expanded.includes(group.label); return <div className="nav-group" key={group.label}><button className="nav-group-button" title={group.label} onClick={() => { if(collapsed) setCollapsed(false); setExpanded(open ? expanded.filter(x=>x!==group.label) : [...expanded,group.label]); }}><Icon size={17}/><span>{group.label}</span><ChevronDown size={14} className={open ? "chevron open" : "chevron"}/></button>{open && !collapsed && <div className="nav-children">{group.items.map(item=><Link onClick={()=>setMobile(false)} className={`nav-link ${current === itemPath(item) ? "active" : ""}`} key={item} href={itemPath(item)}><span>{item}</span>{item === "Orders" && <em>{orders.filter(order => order.status === "New").length}</em>}</Link>)}</div>}</div>; })}</div>
      <div className="sidebar-bottom"><button onClick={()=>setNotice(true)}><CircleHelp size={17}/><span>Help & support</span></button><div className="profile"><div className="avatar profile-avatar">RA</div><div className="profile-text"><strong>Rana Ahmed</strong><small>Business owner</small></div><ChevronDown size={15}/></div></div>
    </aside>
    <div className="os-main"><header className="os-topbar"><div className="top-left"><button className="icon-button mobile-menu" aria-label="Open navigation" onClick={()=>setMobile(true)}><Menu size={19}/></button><button className="icon-button desktop-panel" aria-label="Toggle sidebar" onClick={()=>setCollapsed(!collapsed)}><PanelLeft size={18}/></button><div className="breadcrumb"><span>Workspace</span><span>/</span><strong>{current === "/business" ? "Dashboard" : titleForPath(current.split("/")[2] || "")}</strong></div></div><div className="top-actions"><div className="global-search"><Search size={16}/><input aria-label="Search navigation" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search anything..."/><kbd>⌘ K</kbd>{search && <div className="search-results">{matching.length ? matching.map(item=><Link href={itemPath(item)} key={item} onClick={()=>setSearch("")}>{item}</Link>) : <span>No matching pages</span>}</div>}</div><button className="icon-button language-button" onClick={()=>setArabic(!arabic)} aria-label={arabic ? "Return to left-to-right layout" : "Preview right-to-left layout; Arabic translation is not yet available"} title="RTL layout preview; Arabic translation is not yet available">{arabic ? "EN" : "ع"}</button><button className="icon-button" aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} onClick={()=>setDark(!dark)}>{dark ? <Sun size={18}/> : <Moon size={18}/>}</button><button className="icon-button notification-button" aria-label="Notifications" onClick={()=>setNotice(!notice)}><Bell size={18}/><i/></button><button className="quick-create" onClick={onCreate}><Plus size={16}/><span>Quick create</span></button></div></header>
      {notice && <div className="notice-popover"><div><strong>Notifications</strong><button onClick={()=>setNotice(false)} aria-label="Close notifications"><X size={16}/></button></div><p><b>{orders.filter(order => order.status === "New").length} orders</b> are waiting for confirmation.</p><p><b>2 materials</b> are running low in stock.</p><Link href="/business/notifications" onClick={()=>setNotice(false)}>View all notifications →</Link></div>}
      {children}
    </div>
  </div>;
}
