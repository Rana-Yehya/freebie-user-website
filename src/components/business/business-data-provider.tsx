"use client";
import { createContext, useContext, useState } from "react";
import { initialCustomers, initialOrders, type Customer, type Order } from "./data";

type BusinessData = { orders: Order[]; customers: Customer[]; addOrder: (order: Order) => void };
const Context = createContext<BusinessData | null>(null);
export function BusinessDataProvider({children}:{children:React.ReactNode}) {
  const [orders,setOrders]=useState<Order[]>(initialOrders);
  const [customers]=useState<Customer[]>(initialCustomers);
  return <Context.Provider value={{orders,customers,addOrder: order => setOrders(previous => [order,...previous])}}>{children}</Context.Provider>;
}
export function useBusinessData() {
  const data=useContext(Context);
  if(!data) throw new Error("Business data provider is missing");
  return data;
}
