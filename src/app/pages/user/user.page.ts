import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.models';

@Component({
  selector: 'app-user',
  templateUrl: './user.page.html',
  styleUrls: ['./user.page.scss'],
})
export class UserPage implements OnInit {
  users: User[] = [];
  loading = false;

  constructor(
    private userService: UserService,
    private router: Router
  ) { }

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.loading = true;
    this.userService.getAllUsers().subscribe({
      next: (data) => {
        this.users = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Gagal mengambil data user:', err);
        this.loading = false;
      }
    });
  }

  navigateToAddUser() {
    this.router.navigate(['/add-user']);
  }

  navigateToEditUser(id: number) {
    this.router.navigate(['/edit-user', id]);
  }

  softDeleteUser(userId: number, deletedBy: number = 1) {
    if (confirm('Apakah Anda yakin ingin menghapus user ini?')) {
      this.userService.softDeleteUser(userId, deletedBy).subscribe({
        next: () => {
          this.loadUsers();
        },
        error: (err) => {
          console.error('Gagal menghapus user:', err);
        }
      });
    }
  }
}