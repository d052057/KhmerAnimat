import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

interface Firefly {
  left: number;
  top: number;
  size: number;
  /** CSS custom properties: the three waypoints of its wander path and its timings */
  style: Record<string, string>;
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
  /** Fireflies that wander around on their own path (positions in % of the layer / px) */
  readonly flies: Firefly[] = [
    {
      left: 26.0,
      top: 28,
      size: 6,
      style: {
        '--x1': '4px', '--y1': '6px',
        '--x2': '-4px', '--y2': '1px',
        '--x3': '-9px', '--y3': '11px',
        '--d': '11.8s', '--b': '2.4s', '--dl': '-4.0s', '--bl': '-0.7s',
      },
    },
    {
      left: 30.1,
      top: 17,
      size: 4,
      style: {
        '--x1': '15px', '--y1': '-1px',
        '--x2': '-18px', '--y2': '-10px',
        '--x3': '-8px', '--y3': '-7px',
        '--d': '9.6s', '--b': '3.2s', '--dl': '-6.2s', '--bl': '-1.2s',
      },
    },
    {
      left: 36.0,
      top: 36,
      size: 5,
      style: {
        '--x1': '-1px', '--y1': '3px',
        '--x2': '9px', '--y2': '8px',
        '--x3': '-15px', '--y3': '6px',
        '--d': '7.1s', '--b': '2.8s', '--dl': '-0.7s', '--bl': '-2.4s',
      },
    },
    {
      left: 39.4,
      top: 11,
      size: 5,
      style: {
        '--x1': '13px', '--y1': '9px',
        '--x2': '-1px', '--y2': '-2px',
        '--x3': '9px', '--y3': '-10px',
        '--d': '11.0s', '--b': '2.4s', '--dl': '-6.6s', '--bl': '-0.2s',
      },
    },
    {
      left: 44.5,
      top: 27,
      size: 6,
      style: {
        '--x1': '20px', '--y1': '10px',
        '--x2': '15px', '--y2': '9px',
        '--x3': '-18px', '--y3': '-11px',
        '--d': '10.4s', '--b': '2.2s', '--dl': '-2.7s', '--bl': '-0.4s',
      },
    },
    {
      left: 50.1,
      top: 15,
      size: 6,
      style: {
        '--x1': '1px', '--y1': '0px',
        '--x2': '10px', '--y2': '-2px',
        '--x3': '-2px', '--y3': '1px',
        '--d': '8.6s', '--b': '2.9s', '--dl': '-1.3s', '--bl': '-2.1s',
      },
    },
    {
      left: 56.0,
      top: 6,
      size: 5,
      style: {
        '--x1': '9px', '--y1': '-12px',
        '--x2': '13px', '--y2': '5px',
        '--x3': '11px', '--y3': '-7px',
        '--d': '10.3s', '--b': '2.6s', '--dl': '-1.4s', '--bl': '-0.5s',
      },
    },
    {
      left: 58.7,
      top: 35,
      size: 5,
      style: {
        '--x1': '-1px', '--y1': '-3px',
        '--x2': '16px', '--y2': '-5px',
        '--x3': '-7px', '--y3': '-11px',
        '--d': '7.4s', '--b': '2.9s', '--dl': '-6.2s', '--bl': '-1.1s',
      },
    },
    {
      left: 64.4,
      top: 27,
      size: 4,
      style: {
        '--x1': '11px', '--y1': '7px',
        '--x2': '-7px', '--y2': '-1px',
        '--x3': '-12px', '--y3': '9px',
        '--d': '12.3s', '--b': '2.4s', '--dl': '-3.0s', '--bl': '-0.7s',
      },
    },
    {
      left: 69.5,
      top: 11,
      size: 6,
      style: {
        '--x1': '13px', '--y1': '-12px',
        '--x2': '6px', '--y2': '11px',
        '--x3': '4px', '--y3': '10px',
        '--d': '7.3s', '--b': '2.1s', '--dl': '-6.8s', '--bl': '-2.0s',
      },
    },
  ];
}
