import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

/** Animated decorations for the "sunny" navbar theme. Rendered inside `.weather-layer`. */
@Component({
  selector: 'app-sunny-scene',
  templateUrl: './sunny-scene.component.html',
  styleUrl: './sunny-scene.component.scss',
  // The rules target `.navbar-weather[data-weather="sunny"]` (an element of the parent
  // template), so they must be global: no style scoping.
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'weather-scene', 'aria-hidden': 'true' },
})
export class SunnySceneComponent {
  readonly birds = [1, 2, 3, 4, 5];
}
