import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

/** Animated decorations for the "thanksgiving" navbar theme. Rendered inside `.weather-layer`. */
@Component({
  selector: 'app-thanksgiving-scene',
  templateUrl: './thanksgiving-scene.component.html',
  styleUrl: './thanksgiving-scene.component.scss',
  // The rules target `.navbar-weather[data-weather="thanksgiving"]` (an element of the parent
  // template), so they must be global: no style scoping.
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'weather-scene', 'aria-hidden': 'true' },
})
export class ThanksgivingSceneComponent {
  /** Order of the items in the harvest row (each is public/svg/thanksgiving/<name>.svg) */
  readonly harvestItems = ['pumpkin', 'corn', 'pilgrim-hat', 'cornucopia', 'pie', 'apple', 'acorn', 'wheat', 'pumpkin'];
  readonly leaves = Array.from({ length: 8 }, (_, i) => i + 1);
}
