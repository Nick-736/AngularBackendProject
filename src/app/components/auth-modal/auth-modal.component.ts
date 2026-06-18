import { Component, Input, Output, EventEmitter } from '@angular/core';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-auth-modal',
  templateUrl: './auth-modal.component.html',
  styleUrls: ['./auth-modal.component.css']
})
export class AuthModalComponent {
  @Input()  mode: 'signin' | 'signup' = 'signin';
  @Output() close      = new EventEmitter<void>();
  @Output() switchMode = new EventEmitter<'signin' | 'signup'>();

  // ── Sign In ──────────────────────────────────────────────────────────────
  loginEmail    = '';
  loginPassword = '';
  loginError    = '';
  loginLoading  = false;

  // ── Sign Up ──────────────────────────────────────────────────────────────
  firstName       = '';
  lastName        = '';
  signupEmail     = '';
  signupPassword  = '';
  confirmPassword = '';
  signupError     = '';
  signupLoading   = false;

  constructor(private auth: AuthService) {}

  get passwordMismatch(): boolean {
    return this.confirmPassword.length > 0 && this.signupPassword !== this.confirmPassword;
  }

  onSignIn(): void {
    console.log('AuthModal: onSignIn clicked', { email: this.loginEmail, passwordSet: !!this.loginPassword });
    this.loginError = '';
    if (!this.loginEmail || !this.loginPassword) {
      this.loginError = 'Please fill in all fields';
      return;
    }
    this.loginLoading = true;
    this.auth.login(this.loginEmail, this.loginPassword).subscribe({
      next: () => { this.loginLoading = false; this.close.emit(); },
      error: (err) => {
        console.error('AuthModal: login error', err);
        this.loginLoading = false;
        this.loginError = err.error?.message || 'Email or password is incorrect';
      }
    });
  }

  onSignUp(): void {
    console.log('AuthModal: onSignUp clicked', {
      firstName: this.firstName,
      lastName: this.lastName,
      email: this.signupEmail,
      passwordSet: !!this.signupPassword,
      confirmSet: !!this.confirmPassword
    });
    this.signupError = '';
    if (!this.firstName || !this.lastName || !this.signupEmail || !this.signupPassword || !this.confirmPassword) {
      this.signupError = 'Please fill in all fields';
      return;
    }
    if (this.passwordMismatch) {
      this.signupError = 'Passwords do not match';
      return;
    }
    this.signupLoading = true;
    this.auth.signup({
      firstName: this.firstName,
      lastName:  this.lastName,
      email:     this.signupEmail,
      password:  this.signupPassword
    }).subscribe({
      next: () => { this.signupLoading = false; this.close.emit(); },
      error: (err) => {
        console.error('AuthModal: signup error', err);
        this.signupLoading = false;
        this.signupError = err.error?.message || 'Sign up failed. Please try again.';
      }
    });
  }

  toSignIn(): void { this.switchMode.emit('signin'); }
  toSignUp(): void { this.switchMode.emit('signup'); }
  onClose():  void { this.close.emit(); }
}
