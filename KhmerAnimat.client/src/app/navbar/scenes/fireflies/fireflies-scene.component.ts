import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

interface Firefly {
  /** cross = flies left<->right across the whole bar, loop = swirls around a spot, rise = floats up from the grass */
  kind: 'cross' | 'loop' | 'rise';
  /** cross only: direction of travel */
  dir?: 'ltr' | 'rtl';
  /** position in % of the layer (25-75 = the visible bar) and px from the top */
  left: number;
  top: number;
  /** size of the glowing core in px (the glow around it is about 3x bigger) */
  size: number;
  color: string;
  /** seconds for one trip / loop */
  dur: number;
  delay: number;
  /** seconds between flashes */
  blink: number;
  blinkDelay: number;
  /** seconds for the gentle up-and-down wave while flying */
  wave: number;
  /** loop only: how far (px) it swirls sideways / up-down */
  lx?: number;
  ly?: number;
  /** rise only: sideways drift (px) */
  rx?: number;
}

/** Animated decorations for the "fireflies" navbar theme. Rendered inside `.weather-layer`. */
@Component({
  selector: 'app-fireflies-scene',
  templateUrl: './fireflies-scene.component.html',
  styleUrl: './fireflies-scene.component.scss',
  // The rules target `.navbar-weather[data-weather="fireflies"]` (an element of the parent
  // template), so they must be global: no style scoping.
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'weather-scene', 'aria-hidden': 'true' },
})
export class FirefliesSceneComponent {
  /** Fireflies in many colours: change size, colour, speed or kind of any of them */
  readonly flies: Firefly[] = [
    { kind: 'cross', dir: 'ltr', left: 25, top: 19, size: 11, color: '#c6ff3d', dur: 32.3, delay: -15.5, blink: 3.2, blinkDelay: -1.6, wave: 3.9 },
    { kind: 'cross', dir: 'rtl', left: 25, top: 37, size: 11, color: '#4dffd2', dur: 39.6, delay: -38.3, blink: 2.6, blinkDelay: -1.3, wave: 4.9 },
    { kind: 'cross', dir: 'ltr', left: 25, top: 24, size: 12, color: '#b388ff', dur: 33.4, delay: -10.3, blink: 2.5, blinkDelay: -0.2, wave: 4.1 },
    { kind: 'cross', dir: 'rtl', left: 25, top: 32, size: 11, color: '#ffd54f', dur: 35.2, delay: -32.7, blink: 2.6, blinkDelay: -2.0, wave: 2.9 },
    { kind: 'cross', dir: 'ltr', left: 25, top: 23, size: 10, color: '#6ec6ff', dur: 23.0, delay: -22.8, blink: 1.7, blinkDelay: -1.1, wave: 4.2 },
    { kind: 'cross', dir: 'rtl', left: 25, top: 37, size: 11, color: '#eaff7a', dur: 35.9, delay: -11.5, blink: 2.2, blinkDelay: -2.0, wave: 3.9 },
    { kind: 'loop', left: 28.6, top: 36, size: 8, color: '#ffd54f', dur: 10.3, delay: -3.8, blink: 2.7, blinkDelay: -2.0, wave: 4.6, lx: 19, ly: 10 },
    { kind: 'loop', left: 37.1, top: 8, size: 8, color: '#6ec6ff', dur: 8.6, delay: -3.5, blink: 2.2, blinkDelay: -2.6, wave: 4.2, lx: 24, ly: 15 },
    { kind: 'loop', left: 45.3, top: 26, size: 12, color: '#eaff7a', dur: 11.6, delay: -5.3, blink: 3.1, blinkDelay: -1.5, wave: 2.6, lx: 24, ly: 14 },
    { kind: 'loop', left: 52.2, top: 29, size: 9, color: '#ff9e40', dur: 12.5, delay: -0.2, blink: 2.6, blinkDelay: -1.3, wave: 3.4, lx: 32, ly: 10 },
    { kind: 'loop', left: 61.5, top: 23, size: 8, color: '#ff7ad9', dur: 13.5, delay: -9.3, blink: 3.2, blinkDelay: -2.8, wave: 3.3, lx: 22, ly: 14 },
    { kind: 'loop', left: 68.7, top: 23, size: 12, color: '#c6ff3d', dur: 13.7, delay: -13.2, blink: 2.5, blinkDelay: -0.1, wave: 3.6, lx: 30, ly: 13 },
    { kind: 'rise', left: 33.8, top: 43, size: 9, color: '#ff7ad9', dur: 5.5, delay: -3.4, blink: 1.7, blinkDelay: -1.9, wave: 3.3, rx: -3 },
    { kind: 'rise', left: 43.7, top: 44, size: 9, color: '#eaff7a', dur: 7.5, delay: -6.9, blink: 2.4, blinkDelay: -2.3, wave: 3.0, rx: 2 },
    { kind: 'rise', left: 57.0, top: 43, size: 7, color: '#ffd54f', dur: 5.1, delay: -1.2, blink: 1.5, blinkDelay: -0.8, wave: 3.0, rx: 4 },
    { kind: 'rise', left: 69.4, top: 39, size: 7, color: '#4dffd2', dur: 5.4, delay: -0.3, blink: 2.2, blinkDelay: -0.0, wave: 2.8, rx: 2 },
  ];
}
