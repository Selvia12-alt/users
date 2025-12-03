// src/app/home/home.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular'; // ✅ Wajib
import { HomePageRoutingModule } from './home-routing.module';
import { HomePage } from './home.page';

@NgModule({
  imports: [
    CommonModule,
    IonicModule, // ✅ Ini yang menyediakan ion-icon, ion-button, dll.
    HomePageRoutingModule
  ],
  declarations: [HomePage], // ✅ HomePage harus dideklarasikan di sini
  exports: [] // boleh kosong
})
export class HomePageModule {}