'use client';
import {createContext,useContext,useEffect,useState,useRef,type ReactNode} from 'react';
import type {Catalog,Language,Product} from '@/lib/types';
import {displayName,money} from '@/lib/types';
import {whatsapp} from '@/lib/config';
type Line={pid:string;qty:number};
const key='fb21:cart', giftKey='fb21:giftCard';
function parseCart():Line[]{try{const raw=JSON.parse(localStorage.getItem(key)||'[]');if(!Array.isArray(raw))return [];const combined=new Map<string,number>();for(const x of raw){if(typeof x?.pid==='string'&&Number.isInteger(x.qty)&&x.qty>0)combined.set(x.pid,Math.min(20,(combined.get(x.pid)||0)+x.qty))}return [...combined].map(([pid,qty])=>({pid,qty}));}catch{return []}}
type Store={catalog:Catalog;lang:Language;setLang:(l:Language)=>void;dark:boolean;setDark:()=>void;ready:boolean;lines:Line[];count:number;gift:boolean;setGift:(v:boolean)=>void;add:(p:Product,n?:number)=>void;quantity:(id:string,n:number)=>void;total:number;orderUrl:string;notice:string;tr:(en:string,ar:string)=>string;};
const Context=createContext<Store|null>(null);
export function StoreProvider({catalog,children}:{catalog:Catalog;children:ReactNode}){
 const [lang,setLanguage]=useState<Language>('en'),[dark,setTheme]=useState(false),[ready,setReady]=useState(false),[lines,setLines]=useState<Line[]>([]),[gift,setGiftState]=useState(false),[notice,setNotice]=useState('');
 const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
 useEffect(()=>{const sync=()=>{setLines(parseCart());try{setGiftState(localStorage.getItem(giftKey)==='true');setLanguage(localStorage.getItem('freebie-language')==='ar'||document.cookie.includes('freebie_language=ar')?'ar':'en');setTheme(localStorage.getItem('freebie-theme')==='dark');}catch{}setReady(true)};sync();window.addEventListener('storage',sync);return()=>window.removeEventListener('storage',sync)},[]);
 useEffect(()=>{document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';document.body.classList.toggle('dark',dark)},[lang,dark]);
 const tr=(en:string,ar:string)=>lang==='ar'?ar:en;
 function save(next:Line[]){try{localStorage.setItem(key,JSON.stringify(next));setLines(next);if(!next.length){localStorage.setItem(giftKey,'false');setGiftState(false)}}catch{setNotice(tr('Could not save cart. Check browser storage.','تعذر حفظ السلة. تحقق من إعدادات المتصفح.'))}}
 function setLang(l:Language){setLanguage(l);try{localStorage.setItem('freebie-language',l);document.cookie='freebie_language='+l+'; path=/; samesite=lax';window.dispatchEvent(new Event('freebie-cart-change'))}catch{}}
 function setDark(){setTheme(!dark);try{localStorage.setItem('freebie-theme',!dark?'dark':'light')}catch{}}
 function setGift(v:boolean){try{localStorage.setItem(giftKey,String(v));setGiftState(v)}catch{setNotice(tr('Could not save preference.','تعذر حفظ التفضيل.'))}}
 function quantity(id:string,n:number){if(!ready)return;const current=parseCart();save(n<=0?current.filter(x=>x.pid!==id):current.map(x=>x.pid===id?{...x,qty:Math.min(20,n)}:x))}
 function add(p:Product,n=1){if(!ready||catalog.mode!=='live'||p.price===null||p.inquiryOnly)return;const current=parseCart(),existing=current.find(x=>x.pid===p.id);save(existing?current.map(x=>x.pid===p.id?{...x,qty:Math.min(20,x.qty+n)}:x):[...current,{pid:p.id,qty:Math.min(20,n)}]);setNotice(tr('Added to cart','تمت الإضافة للسلة'));if(timer.current)clearTimeout(timer.current);timer.current=setTimeout(()=>setNotice(''),2500)}
 const products=lines.map(l=>({l,p:catalog.products.find(p=>p.id===l.pid)}));
 const purchasable=products.every(({p})=>p&&p.price!==null&&!p.inquiryOnly);
 const total=products.reduce((n,{l,p})=>n+(p?.price||0)*l.qty,0)+(gift&&lines.length?3000:0);
 const message=[tr('Hello Freebie! I would like to place this order:','أهلاً فريبي! حابب أطلب المنتجات دي:'),...products.map(({l,p})=>p?`• ${displayName(p,lang)} × ${l.qty} — ${money((p.price||0)*l.qty,lang)}`:''),...(gift?[tr('Handwritten gift card — ','بطاقة هدية بخط اليد — ')+money(3000,lang)]:[]),tr('Total before delivery: ','الإجمالي قبل التوصيل: ')+money(total,lang),tr('Please confirm final pricing, availability, delivery fee and payment method.','يرجى تأكيد السعر النهائي والتوفر ومصاريف التوصيل وطريقة الدفع.')].join('\n');
 const value={catalog,lang,setLang,dark,setDark,ready,lines,count:lines.reduce((n,l)=>n+l.qty,0),gift,setGift,add,quantity,total,orderUrl:ready&&catalog.mode==='live'&&lines.length&&purchasable?whatsapp(message):'',notice,tr};
 return <Context.Provider value={value}>{children}<div className="toast" role="status" aria-live="polite">{notice}</div></Context.Provider>
}
export function useStore(){const value=useContext(Context);if(!value)throw new Error('StoreProvider missing');return value}
