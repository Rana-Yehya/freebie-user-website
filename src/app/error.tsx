'use client';
import Link from 'next/link';
export default function Error({reset}:{error:Error;reset:()=>void}){return <section className="status-panel" role="alert"><h1>Something went wrong / حدث خطأ</h1><p>Your saved cart has not been cleared. / سلتك المحفوظة لم تُحذف.</p><button className="btn" onClick={reset}>Try again / حاول مجدداً</button><Link href="/">Home / الرئيسية</Link></section>}
