import type { Metadata } from 'next';
import {notFound} from 'next/navigation';
import {getCatalog,getProduct} from '@/lib/catalog';
import {ProductDetails} from '@/components/shared/product';
import {Unavailable} from '@/components/shared/pages';
import {siteUrl} from '@/lib/config';
type Props={params:Promise<{productId:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{const {productId}=await params;const p=await getProduct(productId);if(!p)return {title:'Product unavailable',robots:{index:false,follow:false}};return {title:p.name,description:p.desc,alternates:{canonical:'/product/'+p.id},openGraph:{title:p.name,description:p.desc,images:p.img?[p.img]:[]}}}
export default async function Page({params}:Props){const {productId}=await params;const catalog=await getCatalog();if(catalog.mode!=='live')return <Unavailable/>;const p=await getProduct(productId);if(!p)return notFound();const related=catalog.products.filter(x=>x.id!==p.id&&!x.inquiryOnly&&x.parentId===p.parentId).slice(0,4);const schema={"@context":"https://schema.org","@type":"Product",name:p.name,description:p.desc,image:p.images.map(i=>new URL(i.url,siteUrl).href),sku:p.id,brand:{"@type":"Brand",name:"Freebie"},...(p.price!==null&&!p.priceEstimate?{offers:{"@type":"Offer",price:(p.price/100).toFixed(2),priceCurrency:"EGP",url:new URL('/product/'+p.id,siteUrl).href}}:{})};return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/><ProductDetails product={p} related={related}/></>}
