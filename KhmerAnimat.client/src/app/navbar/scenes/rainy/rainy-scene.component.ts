import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

interface RainCloud {
  file: string;
  top: number;
  w: number;
  dur: number;
  delay: number;
}

interface Person {
  /** umbrella colour */
  u: string;
  /** coat colour */
  c: string;
  /** width in px (about 18 = adult, 13 = child) */
  size: number;
}

/** A small group of people sharing the same direction and pace. */
interface Crowd {
  /** ltr / rtl = crosses the whole bar in that direction and starts over; bounce = runs out and back */
  move: 'ltr' | 'rtl' | 'bounce';
  pace: 'walk' | 'run';
  /** seconds for one crossing (or one trip there and back) */
  dur: number;
  delay: number;
  /** px above the bottom edge (small differences give some depth) */
  bottom: number;
  /** only for bounce: how far they run before turning around, in vw */
  range?: number;
  people: Person[];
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

  /** People with umbrellas: change the colours, pace or direction of any group */
  readonly crowds: Crowd[] = [
    {
      move: 'ltr', pace: 'walk', dur: 34, delay: -4, bottom: 3,
      people: [
        { u: '#e53935', c: '#37474f', size: 18 },
        { u: '#fdd835', c: '#1565c0', size: 13 },
        { u: '#1e88e5', c: '#4e342e', size: 18 },
      ],
    },
    {
      move: 'rtl', pace: 'run', dur: 11, delay: -2, bottom: 2,
      people: [
        { u: '#8e24aa', c: '#263238', size: 18 },
        { u: '#43a047', c: '#c62828', size: 18 },
      ],
    },
    {
      move: 'ltr', pace: 'run', dur: 13, delay: -9, bottom: 4,
      people: [
        { u: '#fb8c00', c: '#1b5e20', size: 18 },
        { u: '#ec407a', c: '#37474f', size: 13 },
        { u: '#26c6da', c: '#6d4c41', size: 18 },
      ],
    },
    {
      move: 'rtl', pace: 'walk', dur: 38, delay: -22, bottom: 3,
      people: [
        { u: '#ffee58', c: '#6a1b9a', size: 18 },
        { u: '#ef5350', c: '#37474f', size: 18 },
        { u: '#42a5f5', c: '#ef6c00', size: 13 },
      ],
    },
    {
      move: 'bounce', pace: 'run', dur: 16, delay: -6, bottom: 1, range: 40,
      people: [
        { u: '#66bb6a', c: '#263238', size: 18 },
        { u: '#ab47bc', c: '#f9a825', size: 13 },
      ],
    },
  ];
}
