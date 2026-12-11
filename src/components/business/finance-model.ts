import { totals, type ManagedOrder } from './order-model';

export type FinanceFilters = { from: string; to: string; status: string };
export type FinanceTransaction = { id: string; orderId: string; customer: string; date: string; method: string; kind: 'Payment' | 'Refund'; amount: number; note: string; status: string };

export function inDateRange(value: string, from: string, to: string) {
  if (!from && !to) return true;
  const time = Date.parse(value);
  if (!Number.isFinite(time)) return false;
  const start = from ? Date.parse(`${from}T00:00:00`) : -Infinity;
  const end = to ? Date.parse(`${to}T23:59:59.999`) : Infinity;
  return time >= start && time <= end;
}
export function financeOrders(orders: ManagedOrder[], filters: FinanceFilters) {
  return orders.filter(order => order.status !== 'Draft' && order.status !== 'Cancelled' && inDateRange(order.date, filters.from, filters.to) && (filters.status === 'All' || order.payment === filters.status));
}
export function financeTransactions(orders: ManagedOrder[], filters: FinanceFilters): FinanceTransaction[] {
  return orders.filter(order => order.status !== 'Draft' && (filters.status === 'All' || order.payment === filters.status)).flatMap(order => order.payments.filter(payment => inDateRange(payment.date, filters.from, filters.to)).map(payment => ({...payment, orderId: order.id, customer: order.customer, status: order.payment})));
}
export function financeSummary(orders: ManagedOrder[], transactions: FinanceTransaction[]) {
  return {
    orderValue: orders.reduce((sum, order) => sum + totals(order).total, 0),
    balance: orders.reduce((sum, order) => sum + totals(order).balance, 0),
    received: transactions.filter(item => item.kind === 'Payment').reduce((sum, item) => sum + item.amount, 0),
    refunded: transactions.filter(item => item.kind === 'Refund').reduce((sum, item) => sum + item.amount, 0),
  };
}
export function downloadFinanceCsv(filename: string, rows: (string | number)[][]) {
  const csv = rows.map(row => row.map(value => {
    let text = String(value);
    if (/^[\s\u0000-\u001f]*[=+@-]/.test(text)) text = `'${text}`;
    return `"${text.replaceAll('"', '""')}"`;
  }).join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob(['\ufeff', csv], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a'); link.href = url; link.download = filename; link.click(); URL.revokeObjectURL(url);
}
