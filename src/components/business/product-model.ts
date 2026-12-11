import { makeId, stamp } from "./order-model";

export const productTypes = ["Ready-made", "Made-to-order", "Personalized", "Bundled", "Configurable"] as const;
export const productStatuses = ["Draft", "Active", "Inactive", "Archived"] as const;
export const fieldTypes = ["Text", "Image upload", "File upload", "Date", "Number", "Color", "Dropdown", "Checkbox", "Multiple selection"] as const;
export type Variant = { id: string; name: string; sku: string; price: number; stock: number };
export type CustomField = { id: string; label: string; type: typeof fieldTypes[number]; required: boolean; adjustment: number; options: string };
export type Product = {
  id: string; name: string; arabicName: string; description: string; arabicDescription: string; sku: string;
  type: typeof productTypes[number]; status: typeof productStatuses[number]; category: string;
  price: number; cost: number; wholesale: number; stock: number; weight: number; length: number; width: number; height: number;
  leadTime: number; bom: string; quality: string; templateName: string; fields: CustomField[]; variants: Variant[];
  priceLists: { id: string; name: string; price: number }[]; components: { id: string; productId: string; quantity: number }[];
  media: { id: string; name: string; url: string; type: string }[]; visible: boolean; seoTitle: string; seoDescription: string; slug: string;
  activity: { id: string; message: string; date: string }[];
};
export const emptyProduct = (): Product => ({id:makeId(),name:"",arabicName:"",description:"",arabicDescription:"",sku:"",type:"Ready-made",status:"Draft",category:"",price:0,cost:0,wholesale:0,stock:0,weight:0,length:0,width:0,height:0,leadTime:0,bom:"",quality:"",templateName:"",fields:[],variants:[],priceLists:[],components:[],media:[],visible:false,seoTitle:"",seoDescription:"",slug:"",activity:[]});
const sample = (id:string,name:string,sku:string,type:Product['type'],category:string,price:number,stock:number):Product => ({...emptyProduct(),id,name,sku,type,category,price,stock,status:"Active",visible:true,activity:[{id:`${id}-created`,message:"Sample product added",date:"Sample data"}]});
export const seedProducts:Product[] = [sample("p-gift-box","Signature Gift Box","GFT-001","Ready-made","Gifts / Gift boxes",850,24),sample("p-mug","Personalized Ceramic Mug","MUG-001","Personalized","Gifts / Personalized",420,18),sample("p-notebook","Custom Notebook","NTB-001","Made-to-order","Stationery / Notebooks",320,0),sample("p-bundle","Celebration Bundle","BND-001","Bundled","Gifts / Gift boxes",1250,8),sample("p-set","Build Your Gift Set","SET-001","Configurable","Gifts",1100,12)].map(p=>p.id==='p-mug'?{...p,templateName:'Personalized message',fields:[{id:'field-mug',label:'Name on mug',type:'Text',required:true,adjustment:0,options:''}]}:p.id==='p-bundle'?{...p,components:[{id:'component-mug',productId:'p-mug',quantity:1},{id:'component-notebook',productId:'p-notebook',quantity:1}]}:p);
export const seedCategories = ["Gifts", "Gifts / Gift boxes", "Gifts / Personalized", "Stationery", "Stationery / Notebooks"];
export function recordProduct(product:Product, message:string):Product { return {...product,activity:[{id:makeId(),message,date:stamp()},...product.activity]}; }
