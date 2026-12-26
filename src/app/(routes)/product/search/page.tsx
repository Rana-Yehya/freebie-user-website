import {ProductSearch} from '@/components/shared/pages';
export const metadata={title:'Shop gifts',description:'Browse Freebie accessories, coloring books and thoughtful gifts.',alternates:{canonical:'/product/search'}};
export default async function Page({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){const q=await searchParams;return <ProductSearch key={JSON.stringify(q)} initialCategory={typeof q.subcategoryId==='string'?q.subcategoryId:typeof q.categoryId==='string'?q.categoryId:''} initialQuery={typeof q.name==='string'?q.name:''}/>}
