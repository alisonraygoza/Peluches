import {Injectable, signal} from '@angular/core';
import {Product} from '../models/product';

@Injectable({providedIn: 'root'})
export class CarritoService {
    //Signal con la lista de productos en el carrito
    private readonly productosSignal = signal<Product[]>([]);

    //Exponer el carrito como readonly
    readonly productos = this.productosSignal.asReadonly();

    agregar(product: Product){
        this.productosSignal.update(productos => [...productos, product]);
    }

    quitar(id: number){
        this.productosSignal.update(lista => 
            lista.filter(p => p.id != id)
        );
    }

    vaciar(){
        this.productosSignal.set([]);
    }

    total(): number{
        return this.productosSignal().reduce((acc, p) => acc + p.precio, 0);
    }
    exportarXML() {
        const productos = this.productosSignal();

        // Generar estructura XML manualmente
        let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<recibo>\n`;

        for (const p of productos) {
        xml += `  <producto>\n`;
        xml += `    <id>${p.id}</id>\n`;
        xml += `    <nombre>${p.nombre}</nombre>\n`;
        xml += `    <precio>${p.precio}</precio>\n`;
        if (p.descripcion) {
            xml += `    <descripcion>${p.descripcion}</descripcion>\n`;
        }
        xml += `  </producto>\n`;
        }

        xml += `  <total>${this.total()}</total>\n`;
        xml += `</recibo>`;

        // Crear un Blob con el contenido XML
        const blob = new Blob([xml], { type: 'application/xml' });
        const url = URL.createObjectURL(blob);

        // Crear un enlace para forzar la descarga
        const a = document.createElement('a');
        a.href = url;
        a.download = 'recibo.xml';
        a.click();

        // Liberar memoria
        URL.revokeObjectURL(url);
  }

}
