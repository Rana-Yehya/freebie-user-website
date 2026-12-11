"use client";
import { createContext, useContext, useMemo, useState } from "react";
import type { Customer } from "./data";
import { normalizeOrder, seedCustomers, seedOrders, type ManagedOrder, type OrderView } from "./order-model";
import { emptyDetails, type CustomerDetails, type Lead, type Quote } from "./crm-model";
import { seedProducts, seedCategories, type Product } from "./product-model";

type BusinessData = {
  orders: ManagedOrder[]; customers: Customer[]; views: OrderView[]; details: Record<string, CustomerDetails>; leads: Lead[]; quotes: Quote[];
  products: Product[]; categories: string[]; addProduct: (product: Product) => void; updateProduct: (id: string, product: Product) => void; addCategory: (category: string) => void;
  addOrder: (order: ManagedOrder) => void; updateOrder: (id: string, update: (order: ManagedOrder) => ManagedOrder) => void;
  addCustomer: (customer: Customer) => void; updateCustomer: (id: string, update: (customer: Customer) => Customer) => void;
  updateDetails: (id: string, update: (details: CustomerDetails) => CustomerDetails) => void;
  addLead: (lead: Lead) => void; updateLead: (id: string, update: (lead: Lead) => Lead) => void; addQuote: (quote: Quote) => void; updateQuote: (id: string, update: (quote: Quote) => Quote) => void;
  saveView: (view: OrderView) => void; removeView: (name: string) => void;
};
const Context = createContext<BusinessData | null>(null);
export function BusinessDataProvider({children}:{children:React.ReactNode}) {
  const [orders,setOrders] = useState<ManagedOrder[]>(seedOrders);
  const [products,setProducts] = useState<Product[]>(seedProducts);
  const [categories,setCategories] = useState<string[]>(seedCategories);
  const [customerRecords,setCustomers] = useState<Customer[]>(seedCustomers);
  const [views,setViews] = useState<OrderView[]>([]);
  const [details,setDetails] = useState<Record<string, CustomerDetails>>({});
  const [leads,setLeads] = useState<Lead[]>([]); const [quotes,setQuotes] = useState<Quote[]>([]);
  const customers = useMemo(() => customerRecords.map(customer => {
    const related = orders.filter(order => order.customerId === customer.id && order.status !== "Draft" && order.status !== "Cancelled");
    return { ...customer, orders: related.length, spent: related.reduce((sum, order) => sum + order.total, 0) };
  }), [customerRecords, orders]);
  return <Context.Provider value={{ orders, customers, views, details, leads, quotes, products, categories,
    addProduct: product => setProducts(previous => [product, ...previous]), updateProduct: (id, product) => setProducts(previous => previous.map(item => item.id === id ? product : item)), addCategory: category => setCategories(previous => previous.includes(category) ? previous : [...previous, category]),
    addOrder: order => setOrders(previous => [normalizeOrder(order), ...previous]), updateOrder: (id, update) => setOrders(previous => previous.map(order => order.id === id ? normalizeOrder(update(order)) : order)),
    addCustomer: customer => setCustomers(previous => [...previous, customer]), updateCustomer: (id, update) => setCustomers(previous => previous.map(customer => customer.id === id ? update(customer) : customer)),
    updateDetails: (id, update) => setDetails(previous => ({...previous, [id]: update(previous[id] ?? emptyDetails())})),
    addLead: lead => setLeads(previous => [lead,...previous]), updateLead: (id, update) => setLeads(previous => previous.map(lead => lead.id === id ? update(lead) : lead)),
    addQuote: quote => setQuotes(previous => [quote,...previous]), updateQuote: (id, update) => setQuotes(previous => previous.map(quote => quote.id === id ? update(quote) : quote)),
    saveView: view => setViews(previous => [...previous.filter(item => item.name !== view.name), view]), removeView: name => setViews(previous => previous.filter(item => item.name !== name)) }}>{children}</Context.Provider>;
}
export function useBusinessData() { const data = useContext(Context); if (!data) throw new Error("Business data provider is missing"); return data; }
