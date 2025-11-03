import { createActionGroup, emptyProps, props } from '@ngrx/store';

export const CartActions = createActionGroup({
  source: 'Cart',
  events: {
    Increase: props<{ id: string; title: string }>(),
    Decrease: props<{ id: string; title: string }>(),
    SetQty:   props<{ id: string; title: string; qty: number }>(),
    Clear:    emptyProps(),
  }
});