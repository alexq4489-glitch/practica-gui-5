import { Routes } from '@angular/router';
import { TareasComponent } from './tareas/tareas';
import { AcercaComponent } from './acerca/acerca';

export const routes: Routes = [
  { path: '', redirectTo: 'tareas', pathMatch: 'full' },
  { path: 'tareas', component: TareasComponent },
  { path: 'acerca', component: AcercaComponent },
];
