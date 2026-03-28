import { Routes } from '@angular/router';

export default [
    {
        path: '', loadComponent: () => import('./features/main-dashboard/main-dashboard.component')
    }
] as Routes
