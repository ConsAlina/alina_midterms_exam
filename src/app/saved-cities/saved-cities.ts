// ...existing code...
import { Component, OnInit } from '@angular/core';
import { Weather } from '../services/weather'; // ✅ updated import

interface SavedCity {
  name: string;
  // add other fields if needed (e.g., country)
}

@Component({
  selector: 'app-saved-cities',
  templateUrl: './saved-cities.html'
})
export class SavedCitiesComponent implements OnInit {
  savedCities: SavedCity[] = [];
  weatherMap: Record<string, any> = {};
  loadingMap: Record<string, boolean> = {};
  errorMap: Record<string, string> = {};

  constructor(private weatherService: Weather) {} // ✅ now uses Weather

  ngOnInit() {
    this.loadSavedCities();
    this.savedCities.forEach(city => this.fetchWeather(city));
  }

  loadSavedCities() {
    const raw = localStorage.getItem('savedCities'); // expects base64 encoded JSON
    if (!raw) {
      this.savedCities = [];
      return;
    }

    try {
      // decode if encoded with btoa(JSON.stringify(...))
      const decoded = atob(raw);
      this.savedCities = JSON.parse(decoded) as SavedCity[];
    } catch {
      // fallback: try parse without decode
      try {
        this.savedCities = JSON.parse(raw);
      } catch {
        this.savedCities = [];
      }
    }
  }

  fetchWeather(city: SavedCity) {
    this.loadingMap[city.name] = true;
    this.errorMap[city.name] = '';

    this.weatherService.getWeather(city.name).subscribe({
      next: (data: any) => {
        this.weatherMap[city.name] = {
          temperature: data.current?.temperature ?? data.current?.temp,
          description: (data.current?.weather_descriptions || [])[0] ?? '',
          wind_speed: data.current?.wind_speed,
          icon: (data.current?.weather_icons || [])[0] ?? null
        };
        this.loadingMap[city.name] = false;
      },
      error: (err: any) => {
        console.error('Error fetching weather for', city.name, err);
        this.errorMap[city.name] = 'Failed to load weather';
        this.loadingMap[city.name] = false;
      }
    });
  }

  refreshCity(city: SavedCity) {
    this.fetchWeather(city);
  }

  removeCity(index: number) {
    this.savedCities.splice(index, 1);
    const encoded = btoa(JSON.stringify(this.savedCities));
    localStorage.setItem('savedCities', encoded);
  }
}

// export an alias named `SavedCities` so other files importing that name work
export { SavedCitiesComponent as SavedCities };
// ...existing code...