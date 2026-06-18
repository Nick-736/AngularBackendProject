import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

interface AdminUser {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  createdAt: string;
}

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent implements OnInit {
  users: AdminUser[] = [];
  loading = true;
  error   = '';

  constructor(
    private http: HttpClient,
    public  auth: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    if (!this.auth.isAdmin) { this.router.navigate(['/']); return; }
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.http.get<AdminUser[]>('http://localhost:3000/api/admin/users').subscribe({
      next:  users => { this.users = users; this.loading = false; },
      error: ()    => { this.error = 'Failed to load users'; this.loading = false; }
    });
  }

  deleteUser(id: string): void {
    if (!confirm('Are you sure you want to delete this user?')) return;
    this.http.delete(`http://localhost:3000/api/admin/users/${id}`).subscribe({
      next:  () => this.users = this.users.filter(u => u._id !== id),
      error: () => alert('Failed to delete user')
    });
  }

  promoteToAdmin(id: string): void {
    this.http.patch(`http://localhost:3000/api/admin/users/${id}/role`, { role: 'admin' })
      .subscribe({
        next: () => {
          const user = this.users.find(u => u._id === id);
          if (user) user.role = 'admin';
        },
        error: () => alert('Failed to update role')
      });
  }
}
