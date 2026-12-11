import { makeId, stamp } from './order-model';

export type ShipmentStatus = 'Created' | 'Picked up' | 'In transit' | 'Out for delivery' | 'Delivery failed' | 'Rescheduled' | 'Delivered' | 'Return to origin' | 'Returned';
export type ShipmentKind = 'Outbound' | 'Return to origin' | 'Exchange';
export type TrackingEvent = { id:string; date:string; status:ShipmentStatus; note:string };
export type LogisticsShipment = { id:string; orderId:string; itemId:string; quantity:number; customer:string; courierId:string; service:string; governorate:string; city:string; area:string; address:string; weight:number; length:number; width:number; height:number; cod:number; shippingFee:number; additionalCharges:number; tracking:string; kind:ShipmentKind; parentId:string; status:ShipmentStatus; codStatus:'Not applicable'|'Awaiting collection'|'Collected'|'Settled'; events:TrackingEvent[]; date:string };
export type Courier = { id:string; name:string; services:string[] };
export type Rate = { id:string; courierId:string; governorate:string; service:string; amount:number };
export type Zone = { id:string; governorate:string; city:string; area:string };
export type Manifest = { id:string; courierId:string; shipmentIds:string[]; date:string };
export type Pickup = { id:string; courierId:string; date:string; notes:string; status:'Requested'|'Completed' };
export type Settlement = { id:string; courierId:string; shipmentIds:string[]; expected:number; received:number; discrepancy:number; note:string; status:'Matched'|'Discrepancy'|'Resolved'; date:string };
export type ShippingState = { shipments:LogisticsShipment[]; couriers:Courier[]; rates:Rate[]; zones:Zone[]; manifests:Manifest[]; pickups:Pickup[]; settlements:Settlement[] };
export const governorates = ['Cairo','Giza','Alexandria','Dakahlia','Red Sea','Beheira','Faiyum','Gharbia','Ismailia','Menofia','Minya','Qalyubia','New Valley','Suez','Aswan','Assiut','Beni Suef','Port Said','Damietta','Sharkia','South Sinai','Kafr El Sheikh','Matrouh','Luxor','Qena','North Sinai','Sohag'];
export const initialShipping:ShippingState = { shipments:[], couriers:[{id:'mock-bosta',name:'Bosta (mock)',services:['Standard','Express']},{id:'mock-aramex',name:'Aramex (mock)',services:['Standard','Express']},{id:'mock-local',name:'Local courier (mock)',services:['Standard','Same day']}], rates:[{id:'rate-1',courierId:'mock-bosta',governorate:'Cairo',service:'Standard',amount:65},{id:'rate-2',courierId:'mock-bosta',governorate:'Giza',service:'Standard',amount:75},{id:'rate-3',courierId:'mock-aramex',governorate:'Alexandria',service:'Standard',amount:95}], zones:[{id:'zone-1',governorate:'Cairo',city:'Cairo',area:'Nasr City'},{id:'zone-2',governorate:'Giza',city:'Giza',area:'Dokki'},{id:'zone-3',governorate:'Alexandria',city:'Alexandria',area:'Smouha'},{id:'zone-4',governorate:'Dakahlia',city:'Mansoura',area:'Mansoura'}], manifests:[], pickups:[], settlements:[] };

export interface CourierAdapter { createTrackingNumber():string; createLabel(shipment:LogisticsShipment):string }
export const mockCourierAdapter:CourierAdapter = { createTrackingNumber:()=>`MOCK-${makeId().replace(/-/g,'').slice(0,10).toUpperCase()}`, createLabel:s=>['MOCK SHIPPING LABEL — NOT VALID FOR CARRIAGE',`Tracking: ${s.tracking}`,`Order: ${s.orderId}`,`Recipient: ${s.customer}`,`Destination: ${s.address}, ${s.area}, ${s.city}, ${s.governorate}`,`Package: ${s.weight} kg / ${s.length} × ${s.width} × ${s.height} cm`,`COD: EGP ${s.cod}`].join('\n') };
export const event = (status:ShipmentStatus,note:string):TrackingEvent => ({id:makeId(),date:stamp(),status,note});
export function downloadText(name:string,content:string){const blob=new Blob([content],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
