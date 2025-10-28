// ...existing code...
import { Routes } from '@angular/router';
import { Home } from './home/home';
import { SavedCities } from './saved-cities/saved-cities'; // alias exported in saved-cities.ts

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'saved', component: SavedCities }
];
// ...existing code...