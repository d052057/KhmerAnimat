import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

interface Butterfly {
  top: number;
  size: number;
  color: string;
  dur: number;
  delay: number;
}

/** Animated decorations for the "spring" navbar theme. Rendered inside `.weather-layer`. */
@Component({
  selector: 'app-spring-scene',
  templateUrl: './spring-scene.component.html',
  styleUrl: './spring-scene.component.scss',
  // The rules target `.navbar-weather[data-weather="spring"]` (an element of the parent
  // template), so they must be global: no style scoping.
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'weather-scene', 'aria-hidden': 'true' },
})
export class SpringSceneComponent {
  /** Order of the flowers in the meadow (each is public/svg/spring/<name>.svg) */
  readonly flowers = [
    'tulip-red', 'daisy', 'tulip-yellow', 'tulip-pink', 'daisy', 'tulip-red', 'tulip-yellow', 'daisy', 'tulip-pink',
  ];

  readonly butterflies: Butterfly[] = [
    { top: 8, size: 16, color: '#ff9800', dur: 17, delay: -3 },
    { top: 18, size: 13, color: '#e040fb', dur: 22, delay: -11 },
    { top: 4, size: 15, color: '#29b6f6', dur: 19, delay: -16 },
  ];
}
