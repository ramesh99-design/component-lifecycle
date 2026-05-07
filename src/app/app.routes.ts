import { Routes } from '@angular/router';
import { HomeComponent } from './core/home/home';
import { ProductUpsertComponent } from './products/product-upsert/product-upsert';
import { ProductComponent } from './products/product/product';
import { NotFound } from './core/not-found/not-found';
import { UserAuth } from './user/user-auth/user-auth';
import { authGuard } from './_guard/auth.guard';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'product-upsert', component: ProductUpsertComponent, canActivate: [authGuard] },
  { path: 'product-upsert/:id', component: ProductUpsertComponent, canActivate: [authGuard] },
  { path: 'product/:id', component: ProductComponent , canActivate: [authGuard]},
  { path: 'user-auth', component: UserAuth },
  { path: 'not-found', component: NotFound },
  { path: '**', redirectTo: 'not-found' },
];
