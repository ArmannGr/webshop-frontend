import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../../core/services/product';
import { Product } from '../../../core/models/product.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class DashboardComponent implements OnInit {
  private productService = inject(ProductService);
  
  products$!: Observable<Product[]>;
  
  // Simulated System Status for the Legacy Integration
  systemStatus = [
    { name: 'Webshop Backend', status: 'Online', color: 'success' },
    { name: 'Legacy WMS (File Share)', status: 'Syncing', color: 'warning' },
    { name: 'Shipping Partner API', status: 'Online', color: 'success' }
  ];

  ngOnInit() {
    this.products$ = this.productService.getProducts();
  }
}
