import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

interface Cloud {
  file: string;
  top: number;
  w: number;
  dur: number;
  delay: number;
  opacity: number;
}

interface Plane {
  /** Boeing-style jets: a 747 (blue tail, with the hump) or a 737 (red tail) */
  model: '747' | '737';
  top: number;
  w: number;
  dur: number;
  delay: number;
  dir: 'ltr' | 'rtl';
  /** true = flies in front of the clouds, false = behind them */
  front: boolean;
}

/** Animated decorations for the "cloudy" navbar theme. Rendered inside `.weather-layer`. */
@Component({
  selector: 'app-cloudy-scene',
  templateUrl: './cloudy-scene.component.html',
  styleUrl: './cloudy-scene.component.scss',
  // The rules target `.navbar-weather[data-weather="cloudy"]` (an element of the parent
  // template), so they must be global: no style scoping.
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'weather-scene', 'aria-hidden': 'true' },
})
export class CloudySceneComponent {
  /** Clouds drifting left to right (sizes and offsets are in px / seconds) */
  readonly clouds: Cloud[] = [
    { file: 'cloud-a', top: -2, w: 110, dur: 64, delay: -12, opacity: 0.95 },
    { file: 'cloud-b', top: 16, w: 80, dur: 48, delay: -30, opacity: 0.85 },
    { file: 'cloud-c', top: 4, w: 60, dur: 38, delay: -5, opacity: 0.75 },
    { file: 'cloud-a', top: 26, w: 130, dur: 80, delay: -50, opacity: 0.9 },
    { file: 'cloud-b', top: -6, w: 70, dur: 56, delay: -40, opacity: 0.7 },
    { file: 'cloud-c', top: 20, w: 90, dur: 70, delay: -20, opacity: 0.8 },
  ];

  /** Airliners with contrails (w = width in px; dur = seconds to cross the screen) */
  readonly planes: Plane[] = [
    { model: '747', top: 3, w: 84, dur: 22, delay: -6, dir: 'ltr', front: false },
    { model: '737', top: 20, w: 58, dur: 17, delay: -12, dir: 'rtl', front: true },
    { model: '747', top: 12, w: 44, dur: 34, delay: -25, dir: 'rtl', front: false },
    { model: '737', top: 27, w: 68, dur: 26, delay: -2, dir: 'ltr', front: true },
  ];
}
