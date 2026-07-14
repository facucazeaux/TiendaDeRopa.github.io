import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { PrendaDataService } from '../../servicios/prenda-data';
import { Prenda } from '../../prenda';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contacto.html',
  styleUrl: './contacto.scss'
})
export class ContactoComponent implements OnInit {
  private fb = inject(FormBuilder);
  private prendaService = inject(PrendaDataService);

  prendaForm!: FormGroup;
  esEdicion = false;
  private idAEditar: number | null = null;

  ngOnInit(): void {
    this.prendaForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(4)]],
      categoria: ['', Validators.required],
      precio: ['', [Validators.required, Validators.min(1)]],
      imagen: ['', Validators.required],
      stock: ['', [Validators.required, Validators.min(0)]],
      oferta: [false]
    });

    const prenda = this.prendaService.prendaAEditar;
    if (prenda) {
      this.esEdicion = true;
      this.idAEditar = prenda.id;
      this.prendaForm.patchValue(prenda);
      this.prendaService.prendaAEditar = null; // limpiamos el estado compartido
    }
  }

  guardarPrenda(): void {
    if (this.prendaForm.invalid) return;

    const datosPrenda: Prenda = {
      ...this.prendaForm.value,
      precio: Number(this.prendaForm.value.precio),
      stock: Number(this.prendaForm.value.stock)
    };

    if (this.esEdicion && this.idAEditar !== null) {
      this.prendaService.update(this.idAEditar, datosPrenda).subscribe({
        next: () => {
          alert(`¡${datosPrenda.nombre} actualizada con éxito!`);
          this.resetFormulario();
        },
        error: (err) => {
          console.error('Error al actualizar la prenda:', err);
          alert('Hubo un error al actualizar la prenda.');
        }
      });
    } else {
      this.prendaService.save(datosPrenda).subscribe({
        next: (prendaGuardada) => {
          alert(`¡${prendaGuardada.nombre} agregada con éxito al catálogo!`);
          this.resetFormulario();
        },
        error: (err) => {
          console.error('Error al enviar el POST:', err);
          alert('Hubo un error al guardar la prenda.');
        }
      });
    }
  }

  private resetFormulario(): void {
    this.prendaForm.reset({ oferta: false });
    this.esEdicion = false;
    this.idAEditar = null;
  }
}