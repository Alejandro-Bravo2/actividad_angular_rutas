import { Routes } from '@angular/router';
import { Inicio } from './inicio/inicio';
import { Acerca } from './acerca/acerca';
import { Usuario } from './usuario/usuario';
import { UsuarioDetalle } from './usuario-detalle/usuario-detalle';
import { NotFound } from './not-found/not-found';
import { authGuard } from './auth/auth-guard';

export const routes: Routes = [
  { path: 'inicio', component: Inicio },
  { path: 'acerca', component: Acerca },
  {
    path: 'usuarios',
    component: Usuario,
    children: [
      { path: ':id', component: UsuarioDetalle }
    ]
  },
  {
    path: 'admin',
    loadChildren: () => import('./admin/admin-module').then(m => m.AdminModule),
    canActivate: [authGuard]
  },
  { path: '', redirectTo: 'inicio', pathMatch: 'full' },
  { path: '**', component: NotFound }
];
