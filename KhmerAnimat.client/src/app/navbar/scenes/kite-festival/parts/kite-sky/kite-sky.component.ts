import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

interface SkyKite {
  /** file in public/svg/kite-festival/ without .svg */
  file: string;
  /** width in px */
  w: number;
  /** px from the top (negative = the top part is out of sight, only the tail hangs into view) */
  top: number;
  dir: 'ltr' | 'rtl';
  /** seconds to cross the whole sky */
  dur: number;
  delay: number;
}

@Component({
  selector: 'app-kite-sky',

  templateUrl: './kite-sky.component.html',
  styleUrl: './kite-sky.component.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'weather-scene' },
})
export class KiteSkyComponent {
  /** Big kites high in the sky: ribbon deltas, sleeves, octopuses, power kites... */
  readonly skyKites: SkyKite[] = [
    { file: 'ribbon-delta-purple', w: 34, top: -22, dir: 'ltr', dur: 75, delay: -10 },
    { file: 'sleeve-rainbow', w: 76, top: 6, dir: 'rtl', dur: 95, delay: -30 },
    { file: 'octopus-teal', w: 24, top: -30, dir: 'ltr', dur: 85, delay: -50 },
    { file: 'ribbon-delta-green', w: 30, top: -18, dir: 'rtl', dur: 70, delay: -8 },
    { file: 'sleeve-teal', w: 64, top: 14, dir: 'ltr', dur: 100, delay: -70 },
    { file: 'octopus-blue', w: 22, top: -26, dir: 'rtl', dur: 90, delay: -40 },
    { file: 'delta-teal', w: 24, top: -2, dir: 'ltr', dur: 60, delay: -20 },
    { file: 'diamond-orange', w: 18, top: 2, dir: 'rtl', dur: 65, delay: -5 },
    { file: 'ribbon-delta-blue', w: 28, top: -16, dir: 'ltr', dur: 80, delay: -60 },
    { file: 'sleeve-pink', w: 60, top: 3, dir: 'rtl', dur: 110, delay: -85 },
    { file: 'octopus-pink', w: 22, top: -24, dir: 'ltr', dur: 95, delay: -15 },
    { file: 'delta-magenta', w: 22, top: 6, dir: 'rtl', dur: 58, delay: -45 },
    { file: 'delta-orange', w: 22, top: 0, dir: 'ltr', dur: 66, delay: -33 },
    { file: 'diamond-teal', w: 17, top: 8, dir: 'rtl', dur: 72, delay: -12 },
    { file: 'fish-orange', w: 38, top: 12, dir: 'ltr', dur: 88, delay: -55 },
    { file: 'parafoil-blue', w: 34, top: 0, dir: 'rtl', dur: 78, delay: -25 },
  ];

  readonly clouds = [
    { top: 2, w: 70, dur: 110, delay: -30 },
    { top: 10, w: 50, dur: 130, delay: -80 },
  ];

  readonly gulls = [
    { top: 8, size: 14, dur: 22, delay: -4 },
    { top: 16, size: 11, dur: 29, delay: -17 },
  ];
}
