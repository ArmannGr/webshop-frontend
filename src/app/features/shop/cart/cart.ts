import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../../core/services/cart';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.scss'
})
export class CartComponent {
  cartService = inject(CartService);
  private router = inject(Router);

  items$ = this.cartService.cartItems$;

  removeItem(id: number) {
    this.cartService.removeFromCart(id);
  }

  checkout() {
    if (confirm('Proceed to checkout? This will simulate sending the order to the legacy logistics system.')) {
      this.cartService.clearCart();
      alert('Order placed successfully! Integration with File-based WMS pending backend implementation.');
      this.router.navigate(['/']);
    }
  }
}
