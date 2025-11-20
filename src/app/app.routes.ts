import { Routes } from '@angular/router';
import {ToyList} from './components/web/toy-list/toy-list';
import {ToyEdit} from './components/web/toy-edit/toy-edit';

export const routes: Routes = [
  { path: '', redirectTo: 'toy-list', pathMatch: 'full' },
  { path: 'toy-list', component: ToyList },
  { path: 'toy-edit', component: ToyEdit },
  { path: 'toy-edit/:id', component: ToyEdit },
  { path: '**', redirectTo: 'toy-list', pathMatch: 'full' },
];
