import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-colaborador',
  standalone: true,
  imports: [CommonModule, MatCardModule],
  template: `
    <mat-card>
      <h2>Bienvenido Colaborador</h2>
      <p>Esta es tu página principal.</p>
    </mat-card>
  `,
  styles: [`
    mat-card {
      max-width: 400px;
      margin: 50px auto;
      text-align: center;
    }
  `]
})
export class ColaboradorComponent {}
