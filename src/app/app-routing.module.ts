// src/app/app-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then(m => m.HomePage)
  },
  {
    path: 'user',
    loadComponent: () => import('./pages/user/user.page').then(m => m.UserPage)
  },
  {
    path: 'add-user',
    loadComponent: () => import('./pages/user/add-user.page').then(m => m.AddUserPage)
  },
  {
    path: 'edit-user/:id',
    loadComponent: () => import('./pages/user/edit-user.page').then(m => m.EditUserPage)
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}