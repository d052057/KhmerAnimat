export interface NavbarTheme {
  id: string;
  label: string;
}

export const NAVBAR_THEMES: readonly NavbarTheme[] = [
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
  { id: 'kite-festival', label: 'Kite Festival (Long Beach, WA)' },
  { id: 'olympic', label: 'Olympic' },
];
