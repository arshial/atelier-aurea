import { Routes } from '@angular/router';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { PublicSiteComponent } from './public-site/public-site.component';

export const routes: Routes = [
  { path: '', component: PublicSiteComponent },
  { path: 'admin', component: AdminDashboardComponent },
  { path: '**', redirectTo: '' }
];
