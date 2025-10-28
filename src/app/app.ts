import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('alina_midterms_exam');
  goToHome() {
    window.location.href = '/home';
  }
  goToSavedCities() {
    window.location.href = '/saved-cities';
  }
}
