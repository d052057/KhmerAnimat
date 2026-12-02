import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

interface Gull {
  top: number;
  size: number;
  dur: number;
  delay: number;
}

/** A pack of cyclists in the same colour that rides back and forth along the beach. */
interface BikeGroup {
  /** jersey and bike colour */
  color: string;
  /** one entry per rider */
  riders: number[];
  /** how far the pack rides before turning around, in vw */
  range: number;
  /** seconds for one full trip (there and back) */
  dur: number;
  delay: number;
  /** px above the bottom edge (small differences give some depth) */
  bottom: number;
}

/** Animated decorations for the "summer" navbar theme. Rendered inside `.weather-layer`. */
@Component({
  selector: 'app-summer-scene',
  templateUrl: './summer-scene.component.html',
  styleUrl: './summer-scene.component.scss',
  // The rules target `.navbar-weather[data-weather="summer"]` (an element of the parent
  // template), so they must be global: no style scoping.
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'weather-scene', 'aria-hidden': 'true' },
})
export class SummerSceneComponent {
  readonly gulls: Gull[] = [
    { top: 6, size: 18, dur: 18, delay: -4 },
    { top: 16, size: 13, dur: 25, delay: -14 },
  ];

  /** Groups of cyclists, grouped by colour */
  readonly bikeGroups: BikeGroup[] = [
    { color: '#e53935', riders: [1, 2, 3, 4], range: 64, dur: 24, delay: 0, bottom: -1 },
    { color: '#1e88e5', riders: [1, 2, 3], range: 50, dur: 19, delay: -8, bottom: 2 },
    { color: '#fdd835', riders: [1, 2, 3], range: 72, dur: 28, delay: -14, bottom: 0 },
    { color: '#43a047', riders: [1, 2], range: 40, dur: 16, delay: -5, bottom: 3 },
  ];
}
