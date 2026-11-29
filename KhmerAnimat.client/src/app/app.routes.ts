import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'khmerlogo', loadComponent: () => import('./khmer-logo/khmer-logo')
      .then(mod => mod.KhmerLogo)
  },
  {
    path: 'navdemo', loadComponent: () => import('./navbar/navbar.component')
      .then(mod => mod.NavbarComponent)
  }
];
