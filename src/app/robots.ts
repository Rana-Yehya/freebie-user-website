import type {MetadataRoute} from 'next';
import {siteUrl,indexable} from '@/lib/config';
export default function robots():MetadataRoute.Robots{return indexable?{rules:{userAgent:'*',allow:'/',disallow:['/cart','/api/']},sitemap:new URL('/sitemap.xml',siteUrl).href}:{rules:{userAgent:'*',disallow:'/'}}}
