import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

/** Animated decorations for the "fall-summer-swipe" navbar theme. Rendered inside `.weather-layer`. */
@Component({
  selector: 'app-fall-summer-swipe-scene',
  templateUrl: './fall-summer-swipe-scene.component.html',
  styleUrl: './fall-summer-swipe-scene.component.scss',
  // The rules target `.navbar-weather[data-weather="fall-summer-swipe"]` (an element of the parent
  // template), so they must be global: no style scoping.
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'weather-scene', 'aria-hidden': 'true' },
})
export class FallSummerSwipeSceneComponent {
  readonly leaves = [1, 2, 3, 4, 5, 6];
}
