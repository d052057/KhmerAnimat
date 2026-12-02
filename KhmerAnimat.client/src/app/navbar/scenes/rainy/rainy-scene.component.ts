import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

interface RainCloud {
  file: string;
  top: number;
  w: number;
  dur: number;
  delay: number;
}

/** Animated decorations for the "rainy" navbar theme. Rendered inside `.weather-layer`. */
@Component({
  selector: 'app-rainy-scene',
  templateUrl: './rainy-scene.component.html',
  styleUrl: './rainy-scene.component.scss',
  // The rules target `.navbar-weather[data-weather="rainy"]` (an element of the parent
  // template), so they must be global: no style scoping.
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'weather-scene', 'aria-hidden': 'true' },
})
export class RainySceneComponent {
  readonly clouds: RainCloud[] = [
    { file: 'cloud-dark-a', top: -14, w: 130, dur: 90, delay: -20 },
    { file: 'cloud-dark-b', top: -10, w: 100, dur: 70, delay: -45 },
    { file: 'cloud-dark-c', top: -16, w: 120, dur: 110, delay: -70 },
  ];

  /** Puddle ripples: `left` is a % of the layer (25-75 = visible bar) */
  readonly ripples = [
    { left: 30, delay: 0 },
    { left: 38, delay: -0.9 },
    { left: 47, delay: -0.4 },
    { left: 55, delay: -1.3 },
    { left: 63, delay: -0.7 },
    { left: 70, delay: -1.6 },
  ];
}
