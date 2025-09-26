import { Component, OnInit, inject } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { IfRoleDirective } from '../../core/directives/if-role.directive';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  standalone: true,
  selector: 'app-catalog',
  imports: [NgFor, NgIf, IfRoleDirective, RouterLink, TranslateModule],
  templateUrl: './catalog.component.html'
})
export class CatalogComponent implements OnInit {
  private ps = inject(ProductService);
  private cart = inject(CartService);

  items: any[] = [];
  loading = false;

  ngOnInit() {
    this.loading = true;
    this.ps.list().subscribe({
      next: (res) => { this.items = res; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  addToCart(p: any) { this.cart.add(p); }
}
