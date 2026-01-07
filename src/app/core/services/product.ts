import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private products: Product[] = [
    {
      id: 1,
      name: 'Business Laptop Pro',
      description: 'High performance laptop for office use.',
      price: 1200.00,
      category: 'Electronics',
      imageUrl: 'https://placehold.co/300x200?text=Laptop'
    },
    {
      id: 2,
      name: 'Wireless Mouse',
      description: 'Ergonomic wireless mouse.',
      price: 25.50,
      category: 'Accessories',
      imageUrl: 'https://placehold.co/300x200?text=Mouse'
    },
    {
      id: 3,
      name: 'Office Chair',
      description: 'Comfortable chair with lumbar support.',
      price: 150.00,
      category: 'Furniture',
      isOffer: true, // Special Offer
      imageUrl: 'https://placehold.co/300x200?text=Chair'
    },
    {
      id: 4,
      name: 'USB-C Docking Station',
      description: 'Universal docking station for all your devices.',
      price: 199.99,
      category: 'Electronics',
      isOffer: true,
      imageUrl: 'https://placehold.co/300x200?text=Dock'
    },
    {
      id: 5,
      name: 'Mechanical Keyboard',
      description: 'Tactile switches for fast typing.',
      price: 89.90,
      category: 'Accessories',
      imageUrl: 'https://placehold.co/300x200?text=Keyboard'
    }
  ];

  constructor() { }

  getProducts(): Observable<Product[]> {
    return of(this.products);
  }

  getOffers(): Observable<Product[]> {
    return of(this.products.filter(p => p.isOffer));
  }

  getProductById(id: number): Observable<Product | undefined> {
    return of(this.products.find(p => p.id === id));
  }
}
