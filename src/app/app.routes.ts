import { Routes } from '@angular/router';
import { CatalogoComponent } from './paginas/catalogo/catalogo';
import { ContactoComponent } from './paginas/contacto/contacto';

export const routes: Routes = [
  // Si entrás a la página vacía, te redirige al catálogo automáticamente
  { path: '', redirectTo: 'catalogo', pathMatch: 'full' },
  
  // Rutas de tus páginas
  { path: 'catalogo', component: CatalogoComponent },
  { path: 'contacto', component: ContactoComponent }
];