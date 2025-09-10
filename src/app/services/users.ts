import { Injectable } from '@angular/core';

export interface User {
  id: number;
  username: string;
  password: string;
  role: 'admin' | 'colaborador';
}

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  // Array en memoria
  private users: User[] = [
    { id: 1, username: 'admin', password: 'admin123', role: 'admin' },
    { id: 2, username: 'secretaria', password: 'secretaria123', role: 'colaborador' },
    { id: 3, username: 'vendedor', password: 'vendedor123', role: 'colaborador' }
  ];

  constructor() { }

  // Obtener todos los usuarios
  getAllUsers(): User[] {
    return this.users;
  }

  // Obtener usuario por username y password (login)
  getUser(username: string, password: string): User | undefined {
    return this.users.find(u => u.username === username && u.password === password);
  }

  // Agregar un usuario
  addUser(user: User) {
    // Para asignar id automáticamente
    const maxId = this.users.length > 0 ? Math.max(...this.users.map(u => u.id)) : 0;
    user.id = maxId + 1;
    this.users.push(user);
  }

  // Actualizar usuario
  updateUser(id: number, updatedUser: Partial<User>) {
    const index = this.users.findIndex(u => u.id === id);
    if (index !== -1) {
      this.users[index] = { ...this.users[index], ...updatedUser };
    }
  }

  // Eliminar usuario
  deleteUser(id: number) {
    this.users = this.users.filter(u => u.id !== id);
  }
}
