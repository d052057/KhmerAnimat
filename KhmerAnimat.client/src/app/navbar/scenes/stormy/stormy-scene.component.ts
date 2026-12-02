import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

interface StormCloud {
  file: string;
  top: number;
  w: number;
  dur: number;
  delay: number;
}

interface Bolt {
  left: number;
  h: number;
  dur: number;
  delay: number;
}

/** Animated decorations for the "stormy" navbar theme. Rendered inside `.weather-layer`. */
@Component({
  selector: 'app-stormy-scene',
  templateUrl: './stormy-scene.component.html',
  styleUrl: './stormy-scene.component.scss',
  // The rules target `.navbar-weather[data-weather="stormy"]` (an element of the parent
  // template), so they must be global: no style scoping.
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'weather-scene', 'aria-hidden': 'true' },
})
export class StormySceneComponent {
  readonly clouds: StormCloud[] = [
    { file: 'cloud-storm-a', top: -18, w: 150, dur: 70, delay: -10 },
    { file: 'cloud-storm-b', top: -14, w: 120, dur: 55, delay: -34 },
    { file: 'cloud-storm-c', top: -20, w: 140, dur: 85, delay: -60 },
    { file: 'cloud-storm-a', top: -12, w: 110, dur: 62, delay: -48 },
  ];

  /** The first bolt is in sync with the screen flash (5s); the second is a distant one. */
  readonly bolts: Bolt[] = [
    { left: 45, h: 46, dur: 5, delay: 0 },
    { left: 64, h: 34, dur: 7, delay: -3 },
  ];
}
