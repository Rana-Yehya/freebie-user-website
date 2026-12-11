"use client";
import {createContext, useContext, useState} from 'react';
import {makeId} from './order-model';

export type Channel = 'Email'|'WhatsApp';
export type Campaign = {id:string; name:string; channel:Channel; audience:string; date:string; status:'Draft'|'Scheduled'|'Simulated'|'Archived'; message:string; utm:string; cost:number; recipients:number};
export type Coupon = {id:string; code:string; discount:number; active:boolean};
export type Segment = {id:string; name:string; rule:string};
export type NodeType = 'Trigger'|'Condition'|'Delay'|'Branch'|'Action';
export type FlowNode = {id:string; type:NodeType; label:string};
export type Workflow = {id:string; name:string; status:'Draft'|'Active'|'Paused'|'Archived'; nodes:FlowNode[]};
export type Run = {id:string; flowId:string; name:string; time:string; status:'Completed'|'Failed'; details:string};
export const seasons = ['Ramadan','Eid al-Fitr','Eid al-Adha',"Mother’s Day",'Valentine’s Day','Graduation','Back to school','Christmas'];
export const workflowTemplates = ['Order confirmation','Abandoned carts','Payment reminders','Design approval reminders','Production deadlines','Failed deliveries','Customer feedback','Customer occasions','Inactive customers','Low stock','SLA escalation'];
const makeNodes=(name:string):FlowNode[]=>[{id:makeId(),type:'Trigger',label:`${name} event`},{id:makeId(),type:'Condition',label:'Check eligibility'},{id:makeId(),type:'Delay',label:'Wait 1 day'},{id:makeId(),type:'Branch',label:'Yes / No'},{id:makeId(),type:'Action',label:'Simulate notification'}];
type Store={campaigns:Campaign[];setCampaigns:React.Dispatch<React.SetStateAction<Campaign[]>>;coupons:Coupon[];setCoupons:React.Dispatch<React.SetStateAction<Coupon[]>>;segments:Segment[];setSegments:React.Dispatch<React.SetStateAction<Segment[]>>;workflows:Workflow[];setWorkflows:React.Dispatch<React.SetStateAction<Workflow[]>>;runs:Run[];setRuns:React.Dispatch<React.SetStateAction<Run[]>>;templates:string[];setTemplates:React.Dispatch<React.SetStateAction<string[]>>;createWorkflow:(name:string)=>string};
const Context=createContext<Store|null>(null);
export function MarketingProvider({children}:{children:React.ReactNode}){const [campaigns,setCampaigns]=useState<Campaign[]>([]);const [coupons,setCoupons]=useState<Coupon[]>([]);const [segments,setSegments]=useState<Segment[]>([]);const [workflows,setWorkflows]=useState<Workflow[]>([]);const [runs,setRuns]=useState<Run[]>([]);const [templates,setTemplates]=useState<string[]>(['Hello {{customer}}, we have something special for you.','Your cart is waiting for you, {{customer}}.']);function createWorkflow(name:string){const id=makeId();setWorkflows(x=>[{id,name,status:'Draft',nodes:makeNodes(name)},...x]);return id}return <Context.Provider value={{campaigns,setCampaigns,coupons,setCoupons,segments,setSegments,workflows,setWorkflows,runs,setRuns,templates,setTemplates,createWorkflow}}>{children}</Context.Provider>}
export function useMarketing(){const value=useContext(Context);if(!value)throw new Error('Marketing provider missing');return value}
