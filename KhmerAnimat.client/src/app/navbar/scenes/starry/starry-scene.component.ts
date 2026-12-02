import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

interface Sparkle {
  left: number;
  top: number;
  size: number;
  dur: number;
  delay: number;
}

interface Shooter {
  top: number;
  dur: number;
  delay: number;
}

type UfoKind = 'cross' | 'zig' | 'hover';

interface Ufo {
  /** cross = flies across the sky, zig = darts around erratically, hover = parks over the camp */
  kind: UfoKind;
  top: number;
  size: number;
  color: string;
  dur: number;
  delay: number;
}

/** Animated decorations for the "starry" navbar theme. Rendered inside `.weather-layer`. */
@Component({
  selector: 'app-starry-scene',
  templateUrl: './starry-scene.component.html',
  styleUrl: './starry-scene.component.scss',
  // The rules target `.navbar-weather[data-weather="starry"]` (an element of the parent
  // template), so they must be global: no style scoping.
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'weather-scene', 'aria-hidden': 'true' },
})
export class StarrySceneComponent {
  readonly sparkles: Sparkle[] = [
    { left: 31, top: 6, size: 9, dur: 2.2, delay: -0.4 },
    { left: 40, top: 30, size: 7, dur: 3.1, delay: -1.6 },
    { left: 49, top: 10, size: 11, dur: 2.7, delay: -0.9 },
    { left: 56, top: 34, size: 8, dur: 3.4, delay: -2.1 },
    { left: 63, top: 14, size: 10, dur: 2.4, delay: -1.2 },
    { left: 71, top: 36, size: 7, dur: 3, delay: -0.2 },
  ];

  readonly shooters: Shooter[] = [
    { top: 2, dur: 6, delay: -1 },
    { top: 10, dur: 9, delay: -5 },
    { top: 4, dur: 13, delay: -9 },
  ];

  readonly ufos: Ufo[] = [
    { kind: 'cross', top: 8, size: 34, color: '#8bc34a', dur: 26, delay: -6 },
    { kind: 'cross', top: 20, size: 26, color: '#b0bec5', dur: 34, delay: -22 },
    { kind: 'zig', top: 4, size: 28, color: '#ab47bc', dur: 16, delay: -3 },
    { kind: 'zig', top: 18, size: 20, color: '#ff7043', dur: 21, delay: -11 },
    { kind: 'zig', top: 12, size: 14, color: '#cfd8dc', dur: 28, delay: -17 },
    { kind: 'hover', top: 3, size: 30, color: '#26c6da', dur: 5, delay: 0 },
  ];
}
