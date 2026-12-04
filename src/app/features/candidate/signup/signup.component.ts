import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { ApiService } from '../../../core/services/api.service';
import { GoogleAuthService } from '../../../core/services/google-auth.service';

@Component({
  selector: 'app-candidate-signup',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent {
  private authService = inject(AuthService);
  private apiService = inject(ApiService);
  private googleAuthService = inject(GoogleAuthService);
  private router = inject(Router);

  fullName = '';
  email = '';
  password = '';
  errorMessage = '';
  isLoading = false;

  onGoogleSignUp() {
    this.isLoading = true;
    this.errorMessage = '';
    this.googleAuthService.signInWithPopup('candidate')
      .then(authRes => {
        const obs = authRes.credential
          ? this.apiService.loginWithGoogle(authRes.credential, 'candidate')
          : this.apiService.loginWithGoogle('', 'candidate', authRes.accessToken);

        obs.subscribe({
          next: (res) => {
            this.isLoading = false;
            const u = res?.user || {};
            const fullName = u.full_name || u.fullName || 'Candidate';
            this.authService.loginCandidate({
              ...u,
              email: u.email,
              firstName: u.first_name || (fullName.split(' ')[0]),
              lastName: u.last_name || (fullName.split(' ').slice(1).join(' ')),
              fullName: fullName,
              token: res?.access_token
            });
            this.router.navigate(['/candidate/onboarding']);
          },
          error: (err) => {
            this.isLoading = false;
            this.errorMessage = err?.error?.detail || err?.message || 'Google registration failed. Please try again.';
          }
        });
      })
      .catch(err => {
        this.isLoading = false;
        this.errorMessage = err?.message || 'Google sign-up was cancelled or encountered an error.';
      });
  }

  onSubmit() {
    if (!this.email || !this.password || !this.fullName) {
      this.errorMessage = 'Please fill in all fields (Full Name, Email, and Password).';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.apiService.signup(this.email, this.password, this.fullName, { account_type: 'candidate' }).subscribe({
      next: (res) => {
        this.isLoading = false;
        this.authService.loginCandidate({
          email: this.email,
          fullName: this.fullName,
          token: res?.access_token
        });
        this.router.navigate(['/candidate/onboarding']);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err?.error?.detail || err?.message || 'Registration failed. Please check your information.';
      }
    });
  }
}
