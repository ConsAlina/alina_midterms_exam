import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Weather } from '../services/weather';
import { FormsModule } from '@angular/forms'; // ✅ Add this

@Component({
  selector: 'app-home',
  standalone: true, // ✅ Make sure it's standalone if you’re not using AppModule
  imports: [FormsModule], // ✅ Add FormsModule here
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home {
  city: string = '';
  weatherData: any = null;
  errorMessage: string = '';

  constructor(private weatherService: Weather, private router: Router) {}

  getWeather() {
    this.weatherData = null;
    this.errorMessage = '';

    this.weatherService.getWeather(this.city).subscribe({
      next: (data) => {
        this.weatherData = data;
      },
      error: () => {
        this.errorMessage = 'City Not found or API Error';
      }
    });
  }

  saveCity() {
    if (!this.city) { return; }
    const key = 'savedCities';
    let list: { name: string }[] = [];

    const raw = localStorage.getItem(key);
    if (raw) {
      try {
        list = JSON.parse(atob(raw));
      } catch {
        try { list = JSON.parse(raw); } catch { list = []; }
      }
    }

    if (!list.find(c => c.name.toLowerCase() === this.city.toLowerCase())) {
      list.push({ name: this.city });
      localStorage.setItem(key, btoa(JSON.stringify(list)));
    }

    this.router.navigate(['/saved']);
  }
}
