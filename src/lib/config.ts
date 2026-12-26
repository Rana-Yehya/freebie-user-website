export const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '').replace(/\D/g, '');
export const whatsapp = (message?: string) => whatsappNumber ? `https://wa.me/${whatsappNumber}${message ? '?text=' + encodeURIComponent(message) : ''}` : '';
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
export const indexable = process.env.SITE_INDEXABLE === 'true';
