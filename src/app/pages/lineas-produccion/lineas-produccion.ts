import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card'

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule, 
    MatCardModule],
  templateUrl: './lineas-produccion.html',
  styleUrls: ['./lineas-produccion.scss']
})
export class LineasProduccionComponent {}
