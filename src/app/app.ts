import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { Footer } from './core/layout/footer/footer';
import { HeaderComponent } from './core/layout/header/header';

@Component({
  selector: 'app-root',
  standalone : true,
  imports: [
    HeaderComponent,
    Footer,
    RouterOutlet,
    RouterLink
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
}
