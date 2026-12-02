import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

interface Swirl {
  top: number;
  w: number;
  dur: number;
  delay: number;
}

interface GustLeaf {
  top: number;
  size: number;
  color: string;
  dur: number;
  delay: number;
}

/** Animated decorations for the "windy" navbar theme. Rendered inside `.weather-layer`. */
@Component({
  selector: 'app-windy-scene',
  templateUrl: './windy-scene.component.html',
  styleUrl: './windy-scene.component.scss',
  // The rules target `.navbar-weather[data-weather="windy"]` (an element of the parent
  // template), so they must be global: no style scoping.
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'weather-scene', 'aria-hidden': 'true' },
})
export class WindySceneComponent {
  readonly swirls: Swirl[] = [
    { top: 6, w: 50, dur: 2.6, delay: -0.4 },
    { top: 18, w: 38, dur: 2.1, delay: -1.5 },
    { top: 30, w: 56, dur: 3.1, delay: -2.2 },
    { top: 42, w: 40, dur: 2.4, delay: -0.9 },
    { top: 12, w: 34, dur: 1.9, delay: -1.1 },
  ];

  readonly leaves: GustLeaf[] = [
    { top: 8, size: 14, color: '#fb8c00', dur: 7, delay: -1 },
    { top: 28, size: 12, color: '#8bc34a', dur: 5.5, delay: -3.2 },
    { top: 16, size: 16, color: '#fdd835', dur: 8, delay: -5 },
    { top: 38, size: 11, color: '#e53935', dur: 6.2, delay: -0.3 },
    { top: 4, size: 12, color: '#a1887f', dur: 9, delay: -6.5 },
    { top: 24, size: 15, color: '#ffa726', dur: 7.6, delay: -2.4 },
    { top: 34, size: 13, color: '#9ccc65', dur: 6.8, delay: -4.4 },
  ];
}
