import { createFeature, createReducer, on } from '@ngrx/store';
import { initialCartState } from './cart.models';
import { CartActions } from './cart.actions';

const clamp = (n: number, min = 0, max = 999) => Math.max(min, Math.min(max, n));

const reducer = createReducer(
  initialCartState,

  on(CartActions.increase, (state, { id, title }) => {
    const cur = state.items[id]?.qty ?? 0;
    const nextQty = clamp(cur + 1);
    return {
      ...state,
      items: { ...state.items, [id]: { id, title, qty: nextQty } }
    };
  }),

  on(CartActions.decrease, (state, { id, title }) => {
    const cur = state.items[id]?.qty ?? 0;
    const nextQty = clamp(cur - 1);
    const items = { ...state.items };
    if (nextQty <= 0) delete items[id];
    else items[id] = { id, title, qty: nextQty };
    return { ...state, items };
  }),

  on(CartActions.setQty, (state, { id, title, qty }) => {
    const q = clamp(qty);
    const items = { ...state.items };
    if (q <= 0) delete items[id];
    else items[id] = { id, title, qty: q };
    return { ...state, items };
  }),

  on(CartActions.clear, (state) => ({ ...state, items: {} })),
);

export const cartFeature = createFeature({
  name: 'cart',
  reducer,
});