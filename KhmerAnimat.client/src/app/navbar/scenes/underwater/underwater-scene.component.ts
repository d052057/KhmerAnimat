import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

/** Animated decorations for the "underwater" navbar theme. Rendered inside `.weather-layer`. */
@Component({
  selector: 'app-underwater-scene',
  templateUrl: './underwater-scene.component.html',
  styleUrl: './underwater-scene.component.scss',
  // The rules target `.navbar-weather[data-weather="underwater"]` (an element of the parent
  // template), so they must be global: no style scoping.
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'weather-scene', 'aria-hidden': 'true' },
})
export class UnderwaterSceneComponent {}
