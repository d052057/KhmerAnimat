import { Component } from '@angular/core';

export interface NavbarTheme {
  id: string;
  label: string;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  themes: NavbarTheme[] = [
    // Weather & Nature
    { id: 'sunny', label: 'Sunny' },
    { id: 'cloudy', label: 'Cloudy' },
    { id: 'windy', label: 'Windy' },
    { id: 'rainy', label: 'Rainy' },
    { id: 'stormy', label: 'Stormy' },
    { id: 'snowy', label: 'Snowy' },
    { id: 'earthquake', label: 'Earthquake' },
    { id: 'starry', label: 'Starry' },
    { id: 'aurora', label: 'Aurora' },
    { id: 'fireflies', label: 'Fireflies' },
    { id: 'underwater', label: 'Underwater' },
    { id: 'matrix', label: 'Matrix' },
    // Seasons
    { id: 'spring', label: 'Spring' },
    { id: 'summer', label: 'Summer' },
    { id: 'fall', label: 'Fall' },
    // Holidays & Events
    { id: 'christmas', label: 'Christmas' },
    { id: 'thanksgiving', label: 'Thanksgiving' },
    { id: 'water-festival', label: 'Water Festival (KH)' },
    { id: 'olympic', label: 'Olympic' }
  ];

  currentTheme = 'water-festival';
}
