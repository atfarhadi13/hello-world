import { Component, inject, signal } from '@angular/core';
import { Store } from '@ngrx/store';
import { NgFor, NgIf, AsyncPipe } from '@angular/common';
import { selectItemsArray, selectTotalCount } from '../../state/cart/cart.selectors';

@Component({
  selector: 'app-cart-dropdown',
  standalone: true,
  imports: [NgIf, NgFor, AsyncPipe],
  templateUrl: './cart.html',
  styleUrls: ['./cart.css']
})
export class CartDropdownComponent {
  private store = inject(Store);
  open = signal(false);

  items$ = this.store.select(selectItemsArray);
  total$ = this.store.select(selectTotalCount);

  toggle() { this.open.update(v => !v); }
  close()  { this.open.set(false); }
}
