import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonBackButton,
  IonContent,
  IonItem,
  IonLabel,
  IonInput,
  IonText,
  IonCheckbox,
  IonButton
} from '@ionic/angular/standalone';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-user',
  templateUrl: './add-user.page.html',
  styleUrls: ['./add-user.page.scss'],
  standalone: true,
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonBackButton,
    IonContent,
    IonItem,
    IonLabel,
    IonInput,
    IonText,
    IonCheckbox,
    IonButton,
    ReactiveFormsModule
  ]
})
export class AddUserPage {
  userForm: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private userService: UserService,
    private router: Router
  ) {
    this.userForm = this.formBuilder.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      email: ['', [Validators.required, Validators.email]],
      company_id: [null],
      factory_id: [null],
      is_active: [true]
    });
  }

  onSubmit() {
    if (this.userForm.valid) {
      // 💡 Kirim semua field sesuai model User (termasuk yang null)
      const payload = {
        username: this.userForm.value.username,
        password: this.userForm.value.password,
        email: this.userForm.value.email,
        company_id: this.userForm.value.company_id ?? null,
        factory_id: this.userForm.value.factory_id ?? null,
        is_active: this.userForm.value.is_active,
        created_by: 1,      // sesuaikan jika perlu
        updated_by: null    // wajib ada di model User
      };

      this.userService.createUser(payload).subscribe({
        next: (response) => {
          alert('✅ User berhasil ditambahkan!');
          this.router.navigate(['/user']);
        },
        error: (err) => {
          console.error('Error:', err);
          alert('❌ Gagal menambah user: ' + (err.message || 'Cek console'));
        }
      });
    } else {
      alert('⚠️ Form tidak valid. Periksa kembali data yang diisi.');
    }
  }
}