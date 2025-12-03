import { Component } from '@angular/core';
import { Router } from '@angular/router';

// ✅ Impor SEMUA komponen Ionic yang dipakai di template
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonIcon,
  IonList,
  IonItem,
  IonAvatar,
  IonLabel,
  IonLoading
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true, // ✅ WAJIB
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonIcon,        // ✅ Ini yang membuat <ion-icon> dikenali
    IonList,
    IonItem,
    IonAvatar,
    IonLabel,
    IonLoading
  ]
})
export class HomePage {
  users = [
    { id: 1, username: 'John', email: 'john@example.com', is_active: true, company_id: 1 }
  ];
  loading = false;

  constructor(private router: Router) {}

  navigateToAddUser() {
    this.router.navigate(['/add-user']);
  }

  navigateToEditUser(id: number) {
    this.router.navigate(['/edit-user', id]);
  }

  softDeleteUser(id: number) {
    console.log('Hapus user:', id);
  }
}