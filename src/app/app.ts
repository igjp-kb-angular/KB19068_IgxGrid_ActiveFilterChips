import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ProductResultsGrid } from './products/product-results-grid';
import { ProductService } from './products/product.service';

@Component({
  imports: [ProductResultsGrid],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly products = inject(ProductService).getAll();
}
