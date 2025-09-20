import { Component, computed, inject } from '@angular/core';
import { CarritoService } from '../services/carrito.service';
import { CurrencyPipe} from '@angular/common';
import { RouterModule } from '@angular/router'; 

@Component({
  selector: 'app-carrito',
  standalone: true, 
  imports: [CurrencyPipe, RouterModule],
  templateUrl: './carrito.html',
  styleUrl: './carrito.css'
})
export class CarritoComponent {
  private carritoService = inject(CarritoService);

  carrito = this.carritoService.productos;
  total = computed(() => this.carritoService.total());

  quitar(id: number){
    this.carritoService.quitar(id);
  }

  vaciar(){
    this.carritoService.vaciar();
  }

  exportarXML(){
    this.carritoService.exportarXML();
  }
}
