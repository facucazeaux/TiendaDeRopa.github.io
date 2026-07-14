import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { Prenda } from '../../prenda';
// 1. Aseguramos que la ruta apunte al archivo .component correspondiente si fuera necesario
import { PrendaCardComponent } from '../../componentes/prenda-card/prenda-card'; 
// 2. Importamos tu servicio de datos
import { PrendaDataService } from '../../servicios/prenda-data'; 
import { Router } from '@angular/router';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [CommonModule, PrendaCardComponent], 
  templateUrl: './catalogo.html', 
  styleUrl: './catalogo.scss' 
})
export class CatalogoComponent implements OnInit {

  // Definimos la lista inicialmente vacía; se llenará con lo que devuelva la API
  listaPrendas: Prenda[] = [];

  // 3. Inyectamos tu servicio a través del constructor
  constructor(private prendaService: PrendaDataService,private router:Router) { }

ngOnInit(): void {
    this.prendaService.getAll().subscribe({
      // CORREGIDO: Agregamos tipados estrictos :Prenda[] y :any para matar el error en consola
      next: (data: Prenda[]) => {
        this.listaPrendas = data; 
      },
      error: (err: any) => {
        console.error('Error al cargar los productos del catálogo:', err);
      }
    });
  }

prepararEdicion(prenda: Prenda): void {
// Guardamos la prenda que queremos editar en el servicio compartido
this.prendaService.prendaAEditar = prenda;
// Redirigimos al usuario a la página de contacto/formulario
this.router.navigate(['/contacto']);
}

eliminarPrenda(id: string | number | undefined): void {
  if (!id) return;

  const confirmar = confirm('¿Estás seguro de que querés eliminar esta prenda?');
  if (confirmar) {
    this.prendaService.delete(id).subscribe({
      next: () => {
        alert('Prenda eliminada con éxito.');
        // Filtramos la lista para quitar la prenda borrada de la pantalla
        this.listaPrendas = this.listaPrendas.filter(prenda => prenda.id !== id);
      },
      error: (err: any) => {
        console.error('Error al eliminar la prenda:', err);
        alert('No se pudo eliminar la prenda.');
      }
    });
  }
}


}