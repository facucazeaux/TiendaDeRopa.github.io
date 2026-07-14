// Cambiá la línea 1 para que quede exactamente así:
import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common'; // 1. Agregá este import
import { Prenda } from '../../prenda';
import { PrendaDataService } from '../../servicios/prenda-data'; 

@Component({
  selector: 'app-prenda-card',
  standalone: true, // 2. Cambialo a TRUE
  imports: [CommonModule], // 3. Agregá este array con CommonModule
  templateUrl: './prenda-card.html',
  styleUrl: './prenda-card.scss'
})
export class PrendaCardComponent implements OnInit {
  @Input() prenda!: Prenda;


  @Output() onEliminar = new EventEmitter<string | number>();

  eliminar(): void {
    if (this.prenda.id) {
      this.onEliminar.emit(this.prenda.id);
    }
  }


  //output que usamos para editar las cards de la ropa
@Output() onEditar = new EventEmitter<Prenda>();
editar(): void {
this.onEditar.emit(this.prenda);
}



  constructor(private prendaService: PrendaDataService) { }
  ngOnInit(): void {}

  agregarAlCarrito() {
  if (this.prenda.stock > 0) {
    // 1. Restamos una unidad del stock localmente
    this.prenda.stock--;

    // 2. Creamos un objeto con los datos actualizados
    const prendaActualizada = { ...this.prenda };

    // 3. Guardamos el cambio en MockAPI usando el método PUT (update) que creamos hace un ratito
    this.prendaService.update(this.prenda.id!, prendaActualizada).subscribe({
      next: () => {
        alert(`¡Gracias por tu compra! Te aseguraste: ${this.prenda.nombre}.`);
      },
      error: (err) => {
        console.error('Error al procesar la compra en el servidor:', err);
        // Si falla el servidor, le devolvemos el stock para que no quede inconsistente
        this.prenda.stock++;
        alert('Hubo un problema al procesar tu compra. Intentá de nuevo.');
      }
    });
  }
}
}