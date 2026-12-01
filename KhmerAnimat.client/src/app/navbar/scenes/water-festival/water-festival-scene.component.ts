import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

interface Sized {
  w: number;
  h: number;
}

interface Canoe {
  /** CSS class of the canoe (see _water-festival styles: canoe-gold / canoe-red) */
  id: string;
  flag: Sized;
  hull: Sized & { file: string };
  naga: Sized;
  paddle: Sized & { file: string };
  paddlers: number[];
}

/** Animated decorations for the "water-festival" navbar theme. Rendered inside `.weather-layer`. */
@Component({
  selector: 'app-water-festival-scene',
  templateUrl: './water-festival-scene.component.html',
  styleUrl: './water-festival-scene.component.scss',
  // The rules target `.navbar-weather[data-weather="water-festival"]` (an element of the parent
  // template), so they must be global: no style scoping.
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'weather-scene', 'aria-hidden': 'true' },
})
export class WaterFestivalSceneComponent {
  /** One entry per canoe. Sizes are in px; files live in public/svg/water-festival/ */
  readonly canoes: Canoe[] = [
    {
      id: 'canoe-gold',
      flag: { w: 26, h: 18 },
      hull: { file: 'hull-gold', w: 165, h: 26 },
      naga: { w: 36, h: 33 },
      paddle: { file: 'paddle-gold', w: 9, h: 26 },
      paddlers: [1, 2, 3, 4, 5, 6],
    },
    {
      id: 'canoe-red',
      flag: { w: 24, h: 16 },
      hull: { file: 'hull-red', w: 145, h: 22 },
      naga: { w: 30, h: 27 },
      paddle: { file: 'paddle-red', w: 8, h: 23 },
      paddlers: [1, 2, 3, 4, 5],
    },
  ];
}
