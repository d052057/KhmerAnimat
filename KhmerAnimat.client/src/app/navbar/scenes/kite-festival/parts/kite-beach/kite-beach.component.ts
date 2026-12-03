import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { KiteMoversComponent } from '../kite-movers/kite-movers.component';
import { KitePersonComponent } from '../kite-person/kite-person.component';
import { Mover, Prop } from '../../kite-festival.models';

interface Flyer {
  /** kite artwork: a file in public/svg/kite-festival/ (without .svg) */
  kite: string;
  /** kite width in px */
  w: number;
  /** position in % of the layer (25-75 = the visible bar) */
  left: number;
  /** length of the string in px */
  alt: number;
  /** px above the bottom edge where the person stands */
  pb: number;
  shirt: string;
  pants: string;
  skin: string;
  /** seconds for one sway of the kite on its string */
  dur: number;
  delay: number;
}

@Component({
  selector: 'app-kite-beach',
  imports: [KiteMoversComponent, KitePersonComponent],
  templateUrl: './kite-beach.component.html',
  styleUrl: './kite-beach.component.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'weather-scene' },
})
export class KiteBeachComponent {
  readonly banners: Prop[] = [
    { file: 'banner-orange', left: 44.6, w: 13, bottom: 6 },
    { file: 'banner-purple', left: 49.8, w: 14, bottom: 6 },
    { file: 'banner-green', left: 56.2, w: 13, bottom: 6 },
    { file: 'banner-blue', left: 63.4, w: 14, bottom: 6 },
    { file: 'banner-orange', left: 70.6, w: 12, bottom: 6 },
    { file: 'banner-purple', left: 74, w: 12, bottom: 6 },
  ];

  readonly props: Prop[] = [
    { file: 'inflatable-yellow', left: 46, w: 40, bottom: 3 },
    { file: 'inflatable-pink', left: 51.8, w: 18, bottom: 2 },
    { file: 'ramp-wood', left: 58.4, w: 34, bottom: 3 },
    { file: 'ramp-wood', left: 67.6, w: 30, bottom: 3 },
    { file: 'canopy-blue', left: 61.8, w: 22, bottom: 3 },
    { file: 'canopy-yellow', left: 72.6, w: 22, bottom: 3 },
    { file: 'canopy-red', left: 44.2, w: 22, bottom: 3 },
    { file: 'beach-umbrella', left: 54.4, w: 16, bottom: 3 },
    { file: 'beach-umbrella', left: 66.4, w: 16, bottom: 3 },
    { file: 'board-a', left: 65.6, w: 8, bottom: 2 },
    { file: 'board-b', left: 66, w: 8, bottom: 2 },
    { file: 'board-c', left: 66.4, w: 8, bottom: 2 },
    { file: 'board-a', left: 55.8, w: 8, bottom: 2 },
    { file: 'cone', left: 56.4, w: 8, bottom: 2 },
    { file: 'cone', left: 59.2, w: 8, bottom: 2 },
    { file: 'cone', left: 64.4, w: 8, bottom: 2 },
    { file: 'cone', left: 65, w: 8, bottom: 2 },
  ];

  /** Yellow-and-black caution tape strung between two cones (left and width in % of the layer) */
  readonly tapes = [
    { left: 56.9, w: 2.5 },
    { left: 64.8, w: 0.5 },
  ];

  /** Kite flyers: a person on the sand holding a string to a kite */
  readonly flyers: Flyer[] = [
    { kite: 'diamond-red', w: 20, left: 44.2, alt: 10, pb: 4, shirt: '#1e88e5', pants: '#455a64', skin: '#8d5524', dur: 2.2, delay: -1.8 },
    { kite: 'delta-rainbow', w: 26, left: 46.6, alt: 9, pb: 5, shirt: '#8e24aa', pants: '#455a64', skin: '#8d5524', dur: 2.9, delay: -3.6 },
    { kite: 'box-yellow', w: 18, left: 49.1, alt: 8, pb: 2, shirt: '#1e88e5', pants: '#263238', skin: '#8d5524', dur: 3.0, delay: -0.5 },
    { kite: 'parafoil-blue', w: 30, left: 51.1, alt: 12, pb: 2, shirt: '#8e24aa', pants: '#1a237e', skin: '#8d5524', dur: 3.0, delay: -2.9 },
    { kite: 'octopus-teal', w: 16, left: 52.9, alt: 12, pb: 3, shirt: '#00e676', pants: '#263238', skin: '#ffcc80', dur: 2.6, delay: -2.7 },
    { kite: 'delta-teal', w: 22, left: 55.4, alt: 9, pb: 4, shirt: '#1e88e5', pants: '#4e342e', skin: '#f1c27d', dur: 3.1, delay: -3.8 },
    { kite: 'fish-orange', w: 34, left: 56.9, alt: 18, pb: 3, shirt: '#1e88e5', pants: '#263238', skin: '#e0ac69', dur: 2.5, delay: -1.1 },
    { kite: 'diamond-green', w: 20, left: 59.3, alt: 9, pb: 2, shirt: '#ff7043', pants: '#4e342e', skin: '#ffcc80', dur: 3.1, delay: -3.8 },
    { kite: 'ribbon-delta-purple', w: 22, left: 61.1, alt: 14, pb: 5, shirt: '#00e676', pants: '#1a237e', skin: '#ffcc80', dur: 3.3, delay: -2.4 },
    { kite: 'sled-green', w: 14, left: 64.0, alt: 11, pb: 3, shirt: '#ffffff', pants: '#1a237e', skin: '#ffcc80', dur: 2.2, delay: -1.1 },
    { kite: 'butterfly-pink', w: 26, left: 66.1, alt: 9, pb: 2, shirt: '#fb8c00', pants: '#455a64', skin: '#8d5524', dur: 3.7, delay: -0.5 },
    { kite: 'delta-sunset', w: 24, left: 67.6, alt: 16, pb: 3, shirt: '#ffffff', pants: '#5d4037', skin: '#c68642', dur: 3.5, delay: -2.7 },
    { kite: 'diamond-orange', w: 20, left: 69.7, alt: 16, pb: 5, shirt: '#26c6da', pants: '#4e342e', skin: '#ffcc80', dur: 3.9, delay: -0.9 },
    { kite: 'rokkaku-red', w: 20, left: 71.6, alt: 9, pb: 5, shirt: '#ff7043', pants: '#263238', skin: '#c68642', dur: 3.6, delay: -2.8 },
  ];

  /** Runners with kites in tow, and surfers (black wetsuits) carrying boards under the arm */
  readonly movers: Mover[] = [
    { move: 'ltr', pace: 'run', dur: 14, delay: -3, bottom: 3, kite: 'delta-teal', kiteW: 16, size: 12, shirt: '#ec407a', pants: '#1a237e', skin: '#e0ac69' },
    { move: 'rtl', pace: 'run', dur: 12, delay: -8, bottom: 4, kite: 'delta-magenta', kiteW: 18, size: 15, shirt: '#ec407a', pants: '#5d4037', skin: '#ffcc80' },
    { move: 'bounce', pace: 'run', dur: 16, delay: -5, bottom: 4, range: 30, left: 45, kite: 'diamond-orange', kiteW: 16, size: 12, shirt: '#26c6da', pants: '#455a64', skin: '#ffcc80' },
    { move: 'ltr', pace: 'walk', dur: 34, delay: -10, bottom: 3, size: 15, shirt: '#263238', pants: '#263238', skin: '#ffcc80', board: '#ff5252' },
    { move: 'rtl', pace: 'walk', dur: 30, delay: -18, bottom: 3, size: 15, shirt: '#263238', pants: '#263238', skin: '#8d5524', board: '#29b6f6' },
    { move: 'ltr', pace: 'walk', dur: 38, delay: -26, bottom: 3, size: 15, shirt: '#263238', pants: '#263238', skin: '#8d5524', board: '#76ff03' },
    { move: 'rtl', pace: 'walk', dur: 32, delay: -4, bottom: 3, kite: 'fish-orange', kiteW: 24, size: 12, shirt: '#e53935', pants: '#1a237e', skin: '#c68642' },
    { move: 'ltr', pace: 'run', dur: 13, delay: -11, bottom: 3, kite: 'octopus-pink', kiteW: 14, size: 12, shirt: '#1e88e5', pants: '#37474f', skin: '#8d5524' },
  ];
}
