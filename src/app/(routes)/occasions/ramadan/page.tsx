import {getCatalog} from '@/lib/catalog';
import {ProductDetails} from '@/components/shared/product';
import {Unavailable} from '@/components/shared/pages';
import {notFound} from 'next/navigation';
export const metadata={title:'Khareetat Ramadan | Ramadan planner',description:'Plan Ramadan with Freebie’s thoughtful companion.',alternates:{canonical:'/occasions/ramadan'}};
export default async function Page(){const c=await getCatalog();if(c.mode!=='live')return <Unavailable/>;const p=c.products.find(p=>p.id==='RAMADAN-PLANNER');if(!p)return notFound();return <ProductDetails product={p} related={[]}/>}
