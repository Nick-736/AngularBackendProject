import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RestaurantComponent } from './restaurant/restaurant.component';
import { CartComponent }       from './components/cart/cart.component';
import { AdminComponent }      from './components/admin/admin.component';
import { AdminGuard }          from './guards/admin.guard';

const routes: Routes = [
  { path: '',      component: RestaurantComponent },
  { path: 'cart',  component: CartComponent },
  { path: 'admin', component: AdminComponent, canActivate: [AdminGuard] },
  { path: '**',    redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
