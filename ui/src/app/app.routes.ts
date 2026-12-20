import { Routes } from '@angular/router';
import { ApiCheck } from './pages/api-check/api-check';
import { AndrewPage } from './pages/andrew-page/andrew-page';


export const routes: Routes = [
  { path: 'api-check', component: ApiCheck },
  { path: 'andrew', component: AndrewPage },
];
