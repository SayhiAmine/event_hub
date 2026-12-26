import { Component } from '@angular/core';
import { Header } from './composants/header/header';
import { Footer } from './composants/footer/footer';
import { ZoneCentrale } from './composants/zone-centrale/zone-centrale';

@Component({
  selector: 'app-root',
  imports: [Header, Footer, ZoneCentrale],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}