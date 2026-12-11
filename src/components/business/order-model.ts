import { initialCustomers, initialOrders, type Customer, type Order } from "./data";

export const ORDER_STATUSES = ["Draft", "New", "Awaiting approval", "In production", "Ready to ship", "Delivered", "Partially cancelled", "Cancelled"] as const;
export const PAYMENT_METHODS = ["Cash", "Card", "Bank transfer", "COD"] as const;
export const CHANNELS = ["Direct", "Website", "Instagram", "WhatsApp"] as const;
export const CANCELLATION_REASONS = ["Customer request", "Out of stock", "Duplicate order", "Other"] as const;
export const STATUS_OPTIONS = {
  design: ["Not required", "Pending", "Approved", "Changes requested"],
  production: ["Not started", "In progress", "Completed", "On hold"],
  quality: ["Not checked", "Passed", "Failed"],
  fulfilment: ["Unfulfilled", "Partially fulfilled", "Fulfilled"],
  shipping: ["Not shipped", "Partially shipped", "Shipped", "Delivered"],
  returns: ["None", "Requested", "Partially returned", "Returned", "Exchanged"],
} as const;
export type StatusKey = keyof typeof STATUS_OPTIONS;
export type OrderItem = { id: string; productId?: string; variantId?: string; name: string; variant: string; customization: string; quantity: number; unitPrice: number; cancelled: number };
export type Payment = { id: string; amount: number; method: string; date: string; kind: "Payment" | "Refund"; note: string };
export type Shipment = { id: string; carrier: string; tracking: string; itemId: string; quantity: number; date: string };
export type ReturnRecord = { id: string; kind: "Return" | "Exchange"; itemId: string; quantity: number; reason: string; date: string };
export type Cancellation = { id: string; itemId: string; quantity: number; reason: string; approval: "Pending" | "Approved" | "Rejected"; date: string };
export type Activity = { id: string; message: string; date: string };
export type DocumentRecord = { id: string; name: string; date: string; file?: File };
export type ManagedOrder = Order & {
  customerId: string; lines: OrderItem[]; payments: Payment[]; shipments: Shipment[]; returns: ReturnRecord[]; cancellations: Cancellation[]; documents: DocumentRecord[]; activity: Activity[];
  statuses: { design: string; production: string; quality: string; fulfilment: string; shipping: string; returns: string };
  recipient: string; address: string; recipientPhone: string; occasion: string; giftMessage: string; notes: string; internalNotes: string; discount: number; coupon: string; shippingFee: number;
};
export type OrderView = { name: string; query: string; status: string; payment: string; channel: string; sort: string };
export const makeId = () => globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
export const today = () => new Intl.DateTimeFormat("en-US", { timeZone: "Africa/Cairo", month: "short", day: "numeric", year: "numeric" }).format(new Date());
export const stamp = () => new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Cairo", dateStyle: "medium", timeStyle: "short" }).format(new Date());
export const initialsFor = (name: string) => name.trim().split(/\s+/).slice(0, 2).map(part => part[0]?.toUpperCase() ?? "").join("");
export const totals = (order: ManagedOrder) => {
  const subtotal = order.lines.reduce((sum, item) => sum + (item.quantity - item.cancelled) * item.unitPrice, 0);
  const total = Math.max(0, subtotal - Math.min(order.discount, subtotal) + (subtotal > 0 ? order.shippingFee : 0));
  const paid = order.payments.reduce((sum, p) => sum + (p.kind === "Payment" ? p.amount : -p.amount), 0);
  return { subtotal, total, paid, balance: Math.max(0, total - paid), refundable: Math.max(0, paid) };
};
export function normalizeOrder(order: ManagedOrder): ManagedOrder {
  const financials = totals(order);
  const payment: Order["payment"] = financials.paid >= financials.total && financials.total > 0 ? "Paid" : financials.paid > 0 ? "Partial" : order.payments.some(p => p.method === "COD") || order.payment === "COD" ? "COD" : "Pending";
  const cancelled = order.lines.reduce((n, item) => n + item.cancelled, 0);
  const count = order.lines.reduce((n, item) => n + item.quantity, 0);
  const status = cancelled === count && count > 0 ? "Cancelled" : cancelled > 0 ? "Partially cancelled" : order.status;
  return { ...order, status, payment, total: financials.total, items: order.lines.map(item => item.name).join(", ") };
}
export function addActivity(order: ManagedOrder, message: string): ManagedOrder {
  return normalizeOrder({ ...order, activity: [{ id: makeId(), message, date: stamp() }, ...order.activity] });
}
export const seedCustomers: Customer[] = [...initialCustomers, { id: "C-007", name: "Hana Mahmoud", initials: "HM", email: "hana.mahmoud@example.com", phone: "+20 100 000 0000", city: "Mansoura", orders: 0, spent: 0, segment: "New customer" }];
export const seedOrders: ManagedOrder[] = initialOrders.map(order => {
  const customer = seedCustomers.find(c => c.name === order.customer);
  const line: OrderItem = { id: `line-${order.id}`, name: order.items, variant: "Standard", customization: "", quantity: 1, unitPrice: order.total, cancelled: 0 };
  const paid = order.payment === "Paid" ? [{ id: `payment-${order.id}`, amount: order.total, method: "Card", date: order.date, kind: "Payment" as const, note: "Sample payment" }] : [];
  return { ...order, customerId: customer?.id ?? "", lines: [line], payments: paid, shipments: [], returns: [], cancellations: [], documents: [], activity: [{ id: `activity-${order.id}`, message: "Order created", date: order.date }], statuses: { design: "Not required", production: order.status === "In production" ? "In progress" : "Not started", quality: "Not checked", fulfilment: "Unfulfilled", shipping: "Not shipped", returns: "None" }, recipient: order.customer, recipientPhone: customer?.phone ?? "", address: "", occasion: "", giftMessage: "", notes: "", internalNotes: "", discount: 0, coupon: "", shippingFee: 0 };
});
export function duplicateOrder(order: ManagedOrder, id: string): ManagedOrder {
  return normalizeOrder({ ...order, id, date: today(), status: "Draft", lines: order.lines.map(line => ({ ...line, id: makeId(), cancelled: 0 })), payments: [], shipments: [], returns: [], cancellations: [], documents: [], activity: [{ id: makeId(), message: `Duplicated from ${order.id}`, date: stamp() }], statuses: { design: "Not required", production: "Not started", quality: "Not checked", fulfilment: "Unfulfilled", shipping: "Not shipped", returns: "None" } });
}
