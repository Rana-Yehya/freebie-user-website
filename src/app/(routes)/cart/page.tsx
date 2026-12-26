import {CartPanel} from '@/components/shared/cart';
export const metadata={title:'Shopping cart',robots:{index:false,follow:false}};
export default function Page(){return <div className="page-shell"><CartPanel/></div>}
