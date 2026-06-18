import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CatgeroyInterface } from '../interface/catgeroy-interface';
import { ProductInterface } from '../interface/product-interface';

@Injectable({
  providedIn: 'root'
})
export class RestaurantApiService {
  private getFilteredProductsApiUrl = 'https://restaurant.stepprojects.ge/api/Products/GetFiltered';
  private getAllCategoriesApiUrl = 'https://restaurant.stepprojects.ge/api/Categories/GetAll';
  private getAllProductsApiUrl = 'https://restaurant.stepprojects.ge/api/Products/GetAll';

  constructor(private http: HttpClient) { }

  getProdsByCategoryId(
    categoryId: number | null,
    vegetarian: boolean,
    nuts: boolean,
    spiciness: number
  ): Observable<ProductInterface[]> {
    let params = new HttpParams();
    
    if (vegetarian) params = params.set('vegeterian', 'true');
    if (nuts) params = params.set('nuts', 'true');
    if (spiciness > 0) params = params.set('spiciness', spiciness.toString());
    if (categoryId !== null) params = params.set('categoryId', categoryId.toString());
    
    return this.http.get<ProductInterface[]>(this.getFilteredProductsApiUrl, { params });
  }

  getAllCategories(): Observable<CatgeroyInterface[]> {
    return this.http.get<CatgeroyInterface[]>(this.getAllCategoriesApiUrl);
  }
  
  getAllProducts(): Observable<ProductInterface[]> {
    return this.http.get<ProductInterface[]>(this.getAllProductsApiUrl);
  }
}