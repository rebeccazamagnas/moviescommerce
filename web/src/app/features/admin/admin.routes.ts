import { Routes } from '@angular/router';
import { ProductFormComponent } from './products/product-form.component';
import { UserListComponent } from './users/user-list.component';

export const ADMIN_ROUTES: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products/new', component: ProductFormComponent },
  { path: 'products/edit/:id', component: ProductFormComponent },
  { path: 'products/delete/:id', component: ProductFormComponent, data: { deleteMode: true } },
  { path: 'users', component: UserListComponent }
];
