import { Component, Input } from '@angular/core';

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
  /** Global size multiplier for all navbar animations (0.4 = small, 1.0 = default, 1.6 = large) */
  @Input() effectScale = 1;

  /** Controls horizontal swipe direction for the Fall/Summer transition ('ltr' | 'rtl') */
  @Input() swipeDirection: 'ltr' | 'rtl' = 'ltr';
  leaves = [1, 2, 3, 4, 5, 6];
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
    { id: 'fall-summer-swipe', label: 'Fall & Sun Swipe' },
    // Holidays & Events
    { id: 'christmas', label: 'Christmas' },
    { id: 'thanksgiving', label: 'Thanksgiving' },
    { id: 'water-festival', label: 'Water Festival (KH)' },
    { id: 'olympic', label: 'Olympic' }
  ];

  currentTheme = 'fall-summer-swipe';
}
