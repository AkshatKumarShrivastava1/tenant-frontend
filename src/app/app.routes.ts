import { Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login').then(m => m.LoginComponent)
  },

  {
    path: 'dashboard/:tenantId',
    loadComponent: () =>
      import('./pages/dashboard/dashboard').then(m => m.DashboardComponent),
    canActivate: [AuthGuard]
  },

  {
    path: 'ticket/:id',
    loadComponent: () =>
      import('./pages/ticket-details/ticket-details').then(m => m.TicketDetailsComponent)
  },

  // ⬇️ ADD THIS
  { path: '**', redirectTo: 'login',pathMatch:'full' }
];
