import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/native-federation';

export const routes: Routes = [
  {
    path: 'stats',
    loadComponent: () =>
      loadRemoteModule('task-stats', './Component')
        .then(m => m.App)
  }
];