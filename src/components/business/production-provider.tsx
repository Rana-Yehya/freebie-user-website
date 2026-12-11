"use client";
import { createContext, useContext, useState } from 'react';
import { event, sampleProduction, type ProductionOrder } from './production-model';
export type InspectionTemplate={id:string;productId:string;parameter:string;min:string;max:string};
type Value={production:ProductionOrder[];templates:InspectionTemplate[];addTemplate:(template:InspectionTemplate)=>void;add:(o:ProductionOrder)=>void;update:(id:string,fn:(o:ProductionOrder)=>ProductionOrder,message:string)=>void};
const Context=createContext<Value|null>(null);
export function ProductionProvider({children}:{children:React.ReactNode}){const [production,setProduction]=useState<ProductionOrder[]>(()=>[sampleProduction()]);const [templates,setTemplates]=useState<InspectionTemplate[]>([]);return <Context.Provider value={{production,templates,addTemplate:template=>setTemplates(current=>[...current,template]),add:o=>setProduction(p=>[o,...p]),update:(id,fn,message)=>setProduction(p=>p.map(o=>o.id===id?{...fn(o),activity:[event(message),...o.activity]}:o))}}>{children}</Context.Provider>}
export function useProduction(){const value=useContext(Context);if(!value)throw new Error('Production provider is missing');return value;}
