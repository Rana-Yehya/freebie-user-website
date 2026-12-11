"use client";
import { createContext, useContext, useMemo, useState } from "react";
import type { Customer } from "./data";
import { normalizeOrder, seedCustomers, seedOrders, type ManagedOrder, type OrderView } from "./order-model";

type BusinessData = {
  orders: ManagedOrder[]; customers: Customer[]; views: OrderView[];
  addOrder: (order: ManagedOrder) => void;
  updateOrder: (id: string, update: (order: ManagedOrder) => ManagedOrder) => void;
  addCustomer: (customer: Customer) => void;
  saveView: (view: OrderView) => void;
  removeView: (name: string) => void;
};
const Context = createContext<BusinessData | null>(null);
export function BusinessDataProvider({children}:{children:React.ReactNode}) {
  const [orders,setOrders] = useState<ManagedOrder[]>(seedOrders);
  const [customerRecords,setCustomers] = useState<Customer[]>(seedCustomers);
  const [views,setViews] = useState<OrderView[]>([]);
  const customers = useMemo(() => customerRecords.map(customer => {
    const related = orders.filter(order => order.customerId === customer.id && order.status !== "Draft");
    return { ...customer, orders: related.length, spent: related.reduce((sum, order) => sum + order.total, 0) };
  }), [customerRecords, orders]);
  return <Context.Provider value={{ orders, customers, views, addOrder: order => setOrders(previous => [normalizeOrder(order), ...previous]), updateOrder: (id, update) => setOrders(previous => previous.map(order => order.id === id ? normalizeOrder(update(order)) : order)), addCustomer: customer => setCustomers(previous => [...previous, customer]), saveView: view => setViews(previous => [...previous.filter(item => item.name !== view.name), view]), removeView: name => setViews(previous => previous.filter(item => item.name !== name)) }}>{children}</Context.Provider>;
}
export function useBusinessData() {
  const data = useContext(Context);
  if (!data) throw new Error("Business data provider is missing");
  return data;
}
