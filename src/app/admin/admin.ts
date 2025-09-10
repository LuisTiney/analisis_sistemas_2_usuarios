import { Component } from '@angular/core';
import { UsersService, User } from '../services/users';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';


@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatTableModule,
    MatIconModule
  ],
  templateUrl: './admin.html',
  styleUrls: ['./admin.scss']
})
export class AdminComponent {
  users: User[] = [];
  userForm: Partial<User> = {};
  editing: boolean = false;
  editingId: number | null = null;
  displayedColumns: string[] = ['username', 'password', 'role', 'actions'];


  constructor(private usersService: UsersService) {
    this.loadUsers();
  }

  loadUsers() {
    this.users = this.usersService.getAllUsers();
  }

  saveUser() {
    if (this.editing && this.editingId !== null) {
      this.usersService.updateUser(this.editingId, this.userForm);
      this.editing = false;
      this.editingId = null;
    } else {
      this.usersService.addUser(this.userForm as User);
    }
    this.userForm = {};
    this.loadUsers();
    this.users = [...this.usersService.getAllUsers()];
  }

  editUser(user: User) {
    this.userForm = { ...user };
    this.editing = true;
    this.editingId = user.id;
  }

  cancelEdit() {
    this.editing = false;
    this.userForm = {};
    this.editingId = null;
  }

  deleteUser(id: number) {
    this.usersService.deleteUser(id);
    this.loadUsers();

  
  }
  togglePassword(user: User & { showPassword?: boolean }) {
  user.showPassword = !user.showPassword;
}

}

