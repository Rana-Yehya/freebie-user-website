import type {MetadataRoute} from 'next';
import {getCatalog} from '@/lib/catalog';
import {siteUrl,indexable} from '@/lib/config';
export const dynamic='force-dynamic';
export default async function sitemap():Promise<MetadataRoute.Sitemap>{if(!indexable)return [];const catalog=await getCatalog();return ['/','/product/search','/category','/about-us','/occasions/ramadan','/faq','/privacy-policy','/terms-of-service',...catalog.products.filter(p=>p.id!=='RAMADAN-PLANNER').map(p=>'/product/'+p.id)].map(path=>({url:new URL(path,siteUrl).href}))}
