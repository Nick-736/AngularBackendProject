import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../service/cart.service'; 

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['../../restaurant/restaurant.component.css']
})
export class CartComponent implements OnInit {
  cartItems: any[] = [];

  constructor(
    private cartService: CartService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart() {
    this.cartService.getCartProds().subscribe({
      next: (response) => {
        this.cartItems = response;
        this.cartService.getCartCount(response.length);
        console.log('Cart items loaded:', this.cartItems);
      },
      error: (err) => {
        console.error("Error loading cart:", err);
      }
    });
  }

  increaseQuantity(item: any) {
    item.quantity++;
  }

  decreaseQuantity(item: any) {
    if (item.quantity > 1) {
      item.quantity--;
    }
  }

  removeItem(productId: number) {
    if (confirm('Are you sure you want to remove this item?')) {
      this.cartService.deleteFromCart(productId).subscribe({
        next: (response) => {
          console.log('Item removed successfully:', response);
          this.cartItems = this.cartItems.filter(item => item.product.id!==productId);
          this.cartService.getCartCount(this.cartItems.length);
          alert('Item removed from cart!');
        },
        error: (err) => {
          console.error('Error removing item:', err);
          alert('Failed to remove item. Please try again.');
        }
      });
    }
  }

  getTotalPrice(): number {
    return this.cartItems.reduce((total, item) => {
      return total + (item.price * item.quantity);
    }, 0);
  }

  checkout() {
    if (this.cartItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    alert('Proceeding to checkout!');
  }

  goBack() {
    this.router.navigate(['/']);
  }
}