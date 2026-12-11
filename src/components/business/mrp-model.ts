import { balance, type InventoryState } from './inventory-model';
import type { ManagedOrder } from './order-model';

export type Component = { id:string; itemId:string; quantity:number; unit:'base'|'alternate'; waste:number; alternativeId:string; useAlternative:boolean; subassembly:boolean; leadDays:number };
export type Bom = { id:string; productId:string; variantId:string; version:string; status:'Draft'|'Approved'|'Active'; components:Component[] };
export type ProductionPlan = { id:string; productId:string; variantId:string; quantity:number };
export type PurchaseRequest = { id:string; date:string; lines:{itemId:string; name:string; unit:string; quantity:number; supplier:string; cost:number}[] };
export type PlanningRow = { itemId:string; required:number; available:number; reserved:number; incoming:number; shortage:number; production:number; leadDays:number; cost:number; subassembly:boolean };

export function activeBom(boms:Bom[], productId:string, variantId='') { return boms.find(b=>b.status==='Active'&&b.productId===productId&&b.variantId===variantId) ?? (variantId ? boms.find(b=>b.status==='Active'&&b.productId===productId&&!b.variantId) : undefined); }
export function componentItem(component:Component, inventory:InventoryState) { return inventory.items.find(i=>i.id===(component.useAlternative && component.alternativeId ? component.alternativeId : component.itemId)); }
export function componentAmount(component:Component, inventory:InventoryState) { const item=componentItem(component,inventory); return component.quantity*(component.unit==='alternate' ? item?.conversionFactor ?? 1 : 1)*(1+component.waste/100); }
export function bomCost(bom:Bom, boms:Bom[], inventory:InventoryState, seen:string[]=[]):number { if(seen.includes(bom.id)) return 0; return bom.components.reduce((sum,c)=>{const item=componentItem(c,inventory); if(!item)return sum;const nested=c.subassembly&&item.productId?activeBom(boms,item.productId):undefined;return sum+componentAmount(c,inventory)*(nested?bomCost(nested,boms,inventory,[...seen,bom.id]):item.cost);},0); }

export function calculatePlan(boms:Bom[], plans:ProductionPlan[], orders:ManagedOrder[], inventory:InventoryState) {
 const rows=new Map<string,PlanningRow>(); const warnings:string[]=[]; let orderDemand=0, plannedDemand=0, production=0;
 const expand=(productId:string,variantId:string,quantity:number,chain:string[])=>{if(quantity<=0)return;const bom=activeBom(boms,productId,variantId);if(!bom){warnings.push(`No active BOM for product ${productId}${variantId?` / variant ${variantId}`:''}.`);return;}if(chain.includes(bom.id)){warnings.push(`Circular BOM detected in version ${bom.version}; planning stopped for that branch.`);return;}
  for(const c of bom.components){const item=componentItem(c,inventory);if(!item){warnings.push('A BOM component refers to a missing stock item.');continue;}const qty=quantity*componentAmount(c,inventory);if(!Number.isFinite(qty)||qty<=0)continue;let row=rows.get(item.id);if(!row){const b=balance(inventory,item.id);row={itemId:item.id,required:0,available:Math.max(0,b.available),reserved:b.reserved,incoming:Math.max(0,b.incoming),shortage:0,production:0,leadDays:0,cost:item.cost,subassembly:c.subassembly};rows.set(item.id,row);}const priorShortage=Math.max(0,row.required-row.available-row.incoming);row.required+=qty;row.leadDays=Math.max(row.leadDays,c.leadDays);row.subassembly ||= c.subassembly;row.shortage=Math.max(0,row.required-row.available-row.incoming);const newShortage=row.shortage-priorShortage;
   if(c.subassembly){if(!item.productId){warnings.push(`${item.name} needs a linked product to plan it as a subassembly.`);continue;}row.production+=newShortage;expand(item.productId,'',newShortage,[...chain,bom.id]);}
  }
 };
 for(const order of orders){if(['Draft','Awaiting approval','Cancelled','Delivered','Ready to ship'].includes(order.status)||order.statuses.production==='Completed')continue;for(const line of order.lines){if(!line.productId){warnings.push(`Order ${order.id} contains an item without a product link.`);continue;}const shipped=order.shipments.filter(s=>s.itemId===line.id).reduce((n,s)=>n+s.quantity,0);const reserved=inventory.reservations.filter(r=>r.reference===order.id&&r.lineId===line.id&&inventory.items.find(i=>i.id===r.itemId)?.productId===line.productId).reduce((n,r)=>n+r.quantity,0);const qty=Math.max(0,line.quantity-line.cancelled-shipped-reserved);orderDemand+=qty;expand(line.productId,line.variantId??'',qty,[]);}}
 for(const plan of plans){plannedDemand+=plan.quantity;production+=plan.quantity;expand(plan.productId,plan.variantId,plan.quantity,[]);}
 return {rows:[...rows.values()],warnings:[...new Set(warnings)],orderDemand,plannedDemand,production};
}
