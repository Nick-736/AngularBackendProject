import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService, User } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  currentUser: User | null = null;
  showModal = false;
  modalMode: 'signin' | 'signup' = 'signin';

  constructor(public auth: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.auth.currentUser$.subscribe(user => (this.currentUser = user));
  }

  openSignIn(): void  { console.log('Navbar: openSignIn'); this.modalMode = 'signin'; setTimeout(() => this.showModal = true); }
  openSignUp(): void  { console.log('Navbar: openSignUp'); this.modalMode = 'signup'; setTimeout(() => this.showModal = true); }
  closeModal(): void  { console.log('Navbar: closeModal'); this.showModal = false; }

  switchMode(mode: 'signin' | 'signup'): void {
    this.modalMode = mode;
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/']);
  }
}
