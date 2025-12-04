import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule
  ],
  templateUrl: './login.html'
})
export class LoginComponent {
  form = { username: '', password: '' };
  error = '';

  constructor(private router: Router, private api: ApiService) {}

  login() {
    this.api.tenantLogin(this.form.username, this.form.password).subscribe({
      next: (res: any) => {
        localStorage.setItem('tenantId', res.id);
        localStorage.setItem('tenantName', res.name);
        localStorage.setItem('loggedIn', 'true');
        this.router.navigate(['/dashboard', res.id]);
      },
      error: () => {
        this.error = 'Invalid credentials';
      }
    });
  }
}
