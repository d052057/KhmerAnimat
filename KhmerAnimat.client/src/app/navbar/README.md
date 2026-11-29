# Angular Bootstrap Multi-Theme Animated Navbar Demo

## Included Files
- `navbar.component.ts`: Standalone Angular component containing the 19 weather, seasonal, and holiday theme definitions.
- `navbar.component.html`: Bootstrap 5 `<nav>` template with an isolated `.weather-layer` overlay and a live theme switcher dropdown.
- `navbar.component.scss`: Pure CSS animations for Sunny, Cloudy, Windy, Rainy, Stormy, Snowy, Earthquake, Starry, Aurora, Fireflies, Underwater, Matrix, Spring, Summer, Fall, Christmas, Thanksgiving, Water Festival (Cambodia), and Olympic themes.

## Setup Instructions
1. Copy `navbar.component.ts`, `navbar.component.html`, and `navbar.component.scss` into your Angular component folder (e.g., `src/app/navbar/`).
2. Ensure Bootstrap 5 CSS is loaded in your `angular.json` or `styles.scss`.
3. Import `NavbarComponent` into your parent component (such as `AppComponent`) and add `<app-navbar></app-navbar>` to its template.
