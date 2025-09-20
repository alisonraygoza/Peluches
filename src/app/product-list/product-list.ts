import { Component, inject, OnInit } from '@angular/core';
import { CarritoService } from '../services/carrito.service';
import { Product } from '../models/product';
import { ProductoService } from '../services/producto.service';
import { CarritoComponent } from '../carrito/carrito';
import { RouterModule } from '@angular/router'; 
@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './product-list.html',
  styleUrls: ['./product-list.css']
})
export class ProductListComponent implements OnInit {
  private carritoService = inject(CarritoService);

  productos: Product[] = [];

  agregar(product: Product){
    this.carritoService.agregar(product);
  }
  constructor(private productoService: ProductoService) {}

  ngOnInit(): void {
      this.productoService.getProductos().then(productos => {
      this.productos = productos;
    });
  }
}
