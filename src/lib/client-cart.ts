export type ClientCartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl?: string;
  giftMessage?: string;
};

const COOKIE_NAME = "freebie_order";

export function readClientCart(): ClientCartItem[] {
  if (typeof document === "undefined") return [];
  const value = document.cookie
    .split("; ")
    .find((entry) => entry.startsWith(`${COOKIE_NAME}=`))
    ?.split("=")
    .slice(1)
    .join("=");
  if (!value) return [];
  try {
    const items: unknown = JSON.parse(decodeURIComponent(value));
    return Array.isArray(items) ? items as ClientCartItem[] : [];
  } catch {
    return [];
  }
}

export function saveClientCart(items: ClientCartItem[]) {
  if (typeof document === "undefined") return;
  document.cookie = `${COOKIE_NAME}=${encodeURIComponent(JSON.stringify(items))}; path=/; max-age=2592000; samesite=lax`;
  window.dispatchEvent(new Event("freebie-cart-change"));
}

export function addClientCartItem(item: ClientCartItem) {
  const items = readClientCart();
  const current = items.find((entry) => entry.id === item.id);
  saveClientCart(current
    ? items.map((entry) => entry.id === item.id ? { ...entry, quantity: entry.quantity + item.quantity } : entry)
    : [...items, item]);
}
