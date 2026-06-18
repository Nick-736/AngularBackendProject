import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { RestaurantComponent } from './restaurant/restaurant.component';
import { CartComponent } from './components/cart/cart.component';

// ── New additions ──────────────────────────────────────────────────────────
import { NavbarComponent }    from './components/navbar/navbar.component';
import { AuthModalComponent } from './components/auth-modal/auth-modal.component';
import { AdminComponent }     from './components/admin/admin.component';
import { AuthInterceptor }    from './interceptors/auth.interceptor';
import { AdminCountPipe }     from './pipes/admin-count.pipe';

@NgModule({
  declarations: [
    AppComponent,
    RestaurantComponent,
    CartComponent,
    NavbarComponent,
    AuthModalComponent,
    AdminComponent,
    AdminCountPipe
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
