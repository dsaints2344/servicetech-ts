import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { Layout } from './layout/layout';
import { Login } from './features/auth/login';

export const routes: Routes = [
  { path: 'login', component: Login },
  {
    path: '',
    component: Layout,
    canActivate: [authGuard],
    children: [
      {
        path: '',
        loadComponent: () => import('./features/dashboard/dashboard').then((m) => m.Dashboard),
      },
      {
        path: 'teams/index',
        loadComponent: () => import('./features/teams/teams-index').then((m) => m.TeamsIndex),
      },
      {
        path: 'teams/new',
        loadComponent: () => import('./features/teams/teams-form').then((m) => m.TeamsForm),
      },
      {
        path: 'teams/:id',
        loadComponent: () => import('./features/teams/teams-form').then((m) => m.TeamsForm),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
