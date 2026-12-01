import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

/** Animated decorations for the "snowy" navbar theme. Rendered inside `.weather-layer`. */
@Component({
  selector: 'app-snowy-scene',
  templateUrl: './snowy-scene.component.html',
  styleUrl: './snowy-scene.component.scss',
  // The rules target `.navbar-weather[data-weather="snowy"]` (an element of the parent
  // template), so they must be global: no style scoping.
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'weather-scene', 'aria-hidden': 'true' },
})
export class SnowySceneComponent {
  readonly flakes = Array.from({ length: 18 }, (_, i) => i + 1);
}
