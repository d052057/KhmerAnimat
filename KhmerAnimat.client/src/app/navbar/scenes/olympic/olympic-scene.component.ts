import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

interface Confetti {
  left: number;
  color: string;
  w: number;
  h: number;
  dur: number;
  delay: number;
}

/** Animated decorations for the "olympic" navbar theme. Rendered inside `.weather-layer`. */
@Component({
  selector: 'app-olympic-scene',
  templateUrl: './olympic-scene.component.html',
  styleUrl: './olympic-scene.component.scss',
  // The rules target `.navbar-weather[data-weather="olympic"]` (an element of the parent
  // template), so they must be global: no style scoping.
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'weather-scene', 'aria-hidden': 'true' },
})
export class OlympicSceneComponent {
  readonly confetti: Confetti[] = [
    { left: 26.2, color: '#ffd700', w: 5, h: 10, dur: 4.5, delay: -3.3 },
    { left: 29.1, color: '#0081c8', w: 5, h: 6, dur: 3.9, delay: -4.1 },
    { left: 30.2, color: '#00a651', w: 4, h: 8, dur: 3.7, delay: -2.6 },
    { left: 32.4, color: '#fcb131', w: 5, h: 8, dur: 3.0, delay: -3.9 },
    { left: 35.4, color: '#0081c8', w: 4, h: 10, dur: 3.8, delay: -0.6 },
    { left: 37.2, color: '#0081c8', w: 4, h: 6, dur: 4.5, delay: -0.7 },
    { left: 39.9, color: '#ee334e', w: 4, h: 10, dur: 4.4, delay: -2.8 },
    { left: 42.3, color: '#ffd700', w: 4, h: 8, dur: 3.2, delay: -1.6 },
    { left: 44.7, color: '#fcb131', w: 5, h: 6, dur: 3.3, delay: -3.7 },
    { left: 47.7, color: '#ffffff', w: 6, h: 10, dur: 3.3, delay: -1.4 },
    { left: 50.5, color: '#00a651', w: 6, h: 8, dur: 3.0, delay: -2.1 },
    { left: 51.9, color: '#ee334e', w: 4, h: 10, dur: 3.3, delay: -1.8 },
    { left: 54.9, color: '#00a651', w: 5, h: 8, dur: 3.8, delay: -0.0 },
    { left: 56.5, color: '#fcb131', w: 6, h: 6, dur: 2.8, delay: -1.1 },
    { left: 60.1, color: '#00a651', w: 5, h: 10, dur: 3.3, delay: -2.4 },
    { left: 62.4, color: '#0081c8', w: 6, h: 10, dur: 4.2, delay: -1.7 },
    { left: 64.1, color: '#00a651', w: 4, h: 6, dur: 3.3, delay: -2.7 },
    { left: 67.5, color: '#ee334e', w: 5, h: 10, dur: 3.7, delay: -1.4 },
    { left: 68.9, color: '#fcb131', w: 4, h: 10, dur: 2.9, delay: -3.1 },
    { left: 72.4, color: '#fcb131', w: 6, h: 6, dur: 2.8, delay: -2.7 },
  ];
}
