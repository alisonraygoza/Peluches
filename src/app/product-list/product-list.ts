import { Component, OnInit } from '@angular/core';
import { Product } from '../models/product';
import { ProductoService } from '../services/producto.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.html',
  styleUrls: ['./product-list.css']
})
export class ProductListComponent implements OnInit {

  productos: Product[] = [];

  constructor(private productoService: ProductoService) {}

  ngOnInit(): void {
      this.productoService.getProductos().then(productos => {
      this.productos = productos;
      console.log('Productos cargados:', this.productos);
    });
  }
}
