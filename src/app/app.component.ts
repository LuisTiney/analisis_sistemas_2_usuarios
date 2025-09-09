import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon'; // si quieres el icono de usuario

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule, MatIconModule], // aquí importamos RouterModule
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
  
})
export class AppComponent {}
