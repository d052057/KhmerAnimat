import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

/** Animated decorations for the "aurora" navbar theme. Rendered inside `.weather-layer`. */
@Component({
  selector: 'app-aurora-scene',
  templateUrl: './aurora-scene.component.html',
  styleUrl: './aurora-scene.component.scss',
  // The rules target `.navbar-weather[data-weather="aurora"]` (an element of the parent
  // template), so they must be global: no style scoping.
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'weather-scene', 'aria-hidden': 'true' },
})
export class AuroraSceneComponent {}
