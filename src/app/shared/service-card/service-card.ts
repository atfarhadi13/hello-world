import { Component, Input, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { CartActions } from '../../state/cart/cart.actions';
import { selectQtyById } from '../../state/cart/cart.selectors';
import { AsyncPipe, NgIf } from '@angular/common';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-service-card',
  standalone: true,
  imports: [AsyncPipe, NgIf],
  templateUrl: './service-card.html',
  styleUrls: ['./service-card.css']
})
export class ServiceCardComponent {
  private store = inject(Store);

  @Input({ required: true }) id!: string;
  @Input() title = '';
  @Input() description = '';
  @Input() imageSrc = '';
  @Input() min = 0;
  @Input() max = 99;

  qty$!: Observable<number>;

  ngOnInit() {
    this.qty$ = this.store.select(selectQtyById(this.id));
  }

  increase() { this.store.dispatch(CartActions.increase({ id: this.id, title: this.title })); }
  decrease() { this.store.dispatch(CartActions.decrease({ id: this.id, title: this.title })); }
}
