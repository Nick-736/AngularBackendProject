import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { CatgeroyInterface } from '../interface/catgeroy-interface';
import { ProductInterface } from '../interface/product-interface';
import { RestaurantApiService } from '../service/restaurant-api.service';
import { CartService } from '../service/cart.service';

@Component({
  selector: 'app-restaurant',
  templateUrl: './restaurant.component.html',
  styleUrls: ['./restaurant.component.css']
})
export class RestaurantComponent implements OnInit, OnDestroy {
  categories: CatgeroyInterface[] = [];
  products: ProductInterface[] = [];
  filteredProducts: ProductInterface[] = [];
  
  spiciness: number = 0;
  vegetarian: boolean = false;
  nuts: boolean = false;
  selectedCategoryId: number | null = null;
  
  minPrice: number | null = null;
  maxPrice: number | null = null;
  
  cartCount: number = 0;
  
  private destroy$ = new Subject<void>();

  constructor(
    private restaurantService: RestaurantApiService,
    private cartService: CartService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadCategories();
    this.loadAllProducts();
    this.loadCartCount();
    
    this.cartService.cartLength$.pipe(takeUntil(this.destroy$)).subscribe(
      count => this.cartCount = count);
  }

  loadCategories(): void {
    this.restaurantService.getAllCategories().pipe(takeUntil(this.destroy$)).subscribe({
        next: (categories) => this.categories = categories,
        error: (err) => console.error("Error loading categories:", err)
      });
  }

  loadAllProducts(): void {
    this.restaurantService.getAllProducts().pipe(takeUntil(this.destroy$)).subscribe({
        next: (products) => {
          this.products = products;
          this.applyFilters();
        },
        error: (err) => console.error("Error loading products:", err)
      });
  }

  loadCartCount(): void {
    this.cartService.getCartProds().pipe(takeUntil(this.destroy$)).subscribe({
        next: (response) => this.cartService.getCartCount(response.length),
        error: (err) => console.error("Error loading cart:", err)
      });
  }

  applyDietaryFilters(): void {
    this.restaurantService.getProdsByCategoryId(this.selectedCategoryId,this.vegetarian,this.nuts,this.spiciness)
    .pipe(takeUntil(this.destroy$))
    .subscribe({
      next: (products) => {
        this.products = products;
        this.applyFilters();
      },
      error: (err) => console.error("Error applying filters:", err)
    });
  }

  applyFilters(): void {
    this.filteredProducts = this.products.filter(product => {
      const meetsMinPrice = !this.minPrice || product.price >= this.minPrice;
      const meetsMaxPrice = !this.maxPrice || product.price <= this.maxPrice;
      return meetsMinPrice && meetsMaxPrice;
    });
  }

  selectCategory(id: number): void {
    this.selectedCategoryId = id;
    this.applyDietaryFilters();
  }

  showAllProducts(): void {
    this.selectedCategoryId = null;
    this.vegetarian = false;
    this.nuts = false;
    this.spiciness = 0;
    this.loadAllProducts();
  }

  filterByPrice(): void {
    this.applyFilters();
  }

  clearPriceFilter(): void {
    this.minPrice = null;
    this.maxPrice = null;
    this.applyFilters();
  }

  addToCart(productId: number, price: number): void {
    this.cartService.addToCart({ quantity: 1, price, productid: productId })
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          alert("Product added to cart!");
          this.loadCartCount();
        },
        error: (err) => {
          console.error("Error adding to cart:", err);
          alert("Failed to add product to cart");
        }
      });
  }

  goToCart(): void {
    this.router.navigate(['/cart']);
  }

  get isPriceFilterActive(): boolean {
    return this.minPrice !== null || this.maxPrice !== null;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}