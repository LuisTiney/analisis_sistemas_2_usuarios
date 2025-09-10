import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UsersService, User } from '../../services/users';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class LoginComponent {
  username: string = '';
  password: string = '';
  error: string = '';

  constructor(private usersService: UsersService, private router: Router) {}

  login() {
    const user: User | undefined = this.usersService.getUser(this.username, this.password);

    if (!user) {
      this.error = 'Usuario o contraseña incorrectos';
      return;
    }

    // Redirige según rol
    if (user.role === 'admin') {
      this.router.navigate(['/admin']);
    } else {
      this.router.navigate(['/colaborador']);
    }
  }
}
