import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

/** Animated decorations for the "christmas" navbar theme. Rendered inside `.weather-layer`. */
@Component({
  selector: 'app-christmas-scene',
  templateUrl: './christmas-scene.component.html',
  styleUrl: './christmas-scene.component.scss',
  // The rules target `.navbar-weather[data-weather="christmas"]` (an element of the parent
  // template), so they must be global: no style scoping.
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'weather-scene', 'aria-hidden': 'true' },
})
export class ChristmasSceneComponent {
  /** Order of the items standing on the snow (each is public/svg/christmas/<name>.svg) */
  readonly items = ['snowman', 'gift-red', 'tree', 'gift-gold', 'snowman', 'candy-cane', 'gift-blue', 'tree', 'gift-purple', 'snowman', 'stocking'];
}
