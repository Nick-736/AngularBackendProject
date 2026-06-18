import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  addToCartAPI = "https://restaurant.stepprojects.ge/api/Baskets/AddToBasket";
  getCartProducts = "https://restaurant.stepprojects.ge/api/Baskets/GetAll";
  deleteFromCartAPI = "https://restaurant.stepprojects.ge/api/Baskets/DeleteProduct"; 

  cartItems: any[] = [];

  private cartLengthSubject = new BehaviorSubject<number>(0);
  cartLength$ = this.cartLengthSubject.asObservable();

  constructor(private http: HttpClient) { }

  getCartProds() {
    return this.http.get<any[]>(this.getCartProducts);
  }
  
  addToCart(item: any) {
    return this.http.post<any[]>(this.addToCartAPI, item);
  }

  deleteFromCart(id: number): Observable<any> {
    return this.http.delete(`${this.deleteFromCartAPI}/${id}`);
  }

  getCartCount(cartCount: number) {
    this.cartLengthSubject.next(cartCount);
  }
}