import { createSelector } from '@ngrx/store';
import { cartFeature } from './cart.reducer';

export const selectItemsMap = cartFeature.selectItems;

export const selectItemsArray = createSelector(
  selectItemsMap,
  (map) => Object.values(map).filter(i => i.qty > 0)
);

export const selectTotalCount = createSelector(
  selectItemsArray,
  (items) => items.reduce((s, it) => s + it.qty, 0)
);

export const selectQtyById = (id: string) => createSelector(
  selectItemsMap,
  (map) => map[id]?.qty ?? 0
);
