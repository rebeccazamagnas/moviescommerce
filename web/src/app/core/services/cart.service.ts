import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from '../../shared/models';

export interface CartItem { product: Product; qty: number }

@Injectable({ providedIn: 'root' })
export class CartService {
  private state = new BehaviorSubject<CartItem[]>([]);
  items$ = this.state.asObservable();

  add(product: Product) {
    const items = [...this.state.value];
    const i = items.findIndex(x => x.product.id === product.id);
    if (i >= 0) items[i] = { ...items[i], qty: items[i].qty + 1 };
    else items.push({ product, qty: 1 });
    this.state.next(items);
  }
}
