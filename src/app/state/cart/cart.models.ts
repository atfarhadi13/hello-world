export interface CartItem {
  id: string;
  title: string;
  qty: number;
}
export interface CartState {
  items: Record<string, CartItem>;
}
export const initialCartState: CartState = { items: {} };