import { catalog } from '@/lib/neon-query';
export const dynamic='force-dynamic';
export async function GET(request:Request){return catalog(request,process.env.DATABASE_URL)}
