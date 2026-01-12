import { Routes } from '@angular/router';

import { AssignmentPage } from './example/pages/assignment/assignment';

export const routes: Routes = [
  { path: 'assignment', component: AssignmentPage },
  { path: '', redirectTo: 'assignment', pathMatch: 'full' },
];
