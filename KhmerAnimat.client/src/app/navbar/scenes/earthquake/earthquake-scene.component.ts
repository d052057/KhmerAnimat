import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

interface Building {
  file: string;
  w: number;
  h: number;
  /** small offset so the buildings do not all move in lockstep */
  delay: number;
}

interface Rock {
  file: string;
  left: number;
  size: number;
  dur: number;
  delay: number;
}

/** Animated decorations for the "earthquake" navbar theme. Rendered inside `.weather-layer`. */
@Component({
  selector: 'app-earthquake-scene',
  templateUrl: './earthquake-scene.component.html',
  styleUrl: './earthquake-scene.component.scss',
  // The rules target `.navbar-weather[data-weather="earthquake"]` (an element of the parent
  // template), so they must be global: no style scoping.
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'weather-scene', 'aria-hidden': 'true' },
})
export class EarthquakeSceneComponent {
  readonly buildings: Building[] = [
    { file: 'building-house', w: 24, h: 32, delay: 0 },
    { file: 'building-office', w: 26, h: 34, delay: 0.06 },
    { file: 'building-tower', w: 22, h: 36, delay: 0.1 },
    { file: 'building-house', w: 22, h: 29, delay: 0.03 },
    { file: 'building-office', w: 24, h: 31, delay: 0.12 },
    { file: 'building-tower', w: 20, h: 33, delay: 0.08 },
  ];

  readonly rocks: Rock[] = [
    { file: 'rock-1', left: 29, size: 12, dur: 2.4, delay: -0.3 },
    { file: 'rock-2', left: 37, size: 9, dur: 1.9, delay: -1.1 },
    { file: 'rock-3', left: 46, size: 13, dur: 2.7, delay: -1.8 },
    { file: 'rock-1', left: 54, size: 8, dur: 2.1, delay: -0.6 },
    { file: 'rock-2', left: 62, size: 11, dur: 2.5, delay: -2.0 },
    { file: 'rock-3', left: 70, size: 9, dur: 2.0, delay: -1.4 },
  ];

  /** Dust clouds that burst up when the buildings collapse (% of the layer) */
  readonly dust = [30, 40, 50, 60, 70];
}
