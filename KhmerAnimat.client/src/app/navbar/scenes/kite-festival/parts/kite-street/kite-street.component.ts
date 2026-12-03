import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { KiteMoversComponent } from '../kite-movers/kite-movers.component';
import { Mover, Prop } from '../../kite-festival.models';

@Component({
  selector: 'app-kite-street',
  imports: [KiteMoversComponent],
  templateUrl: './kite-street.component.html',
  styleUrl: './kite-street.component.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'weather-scene' },
})
export class KiteStreetComponent {
  /** White pop-up tents, striped booths, picnic tables and a tie-dye rack along the street */
  readonly props: Prop[] = [
    { file: 'tent-white', left: 26.3, w: 40, bottom: 4 },
    { file: 'booth-stripe', left: 29.8, w: 38, bottom: 4 },
    { file: 'tent-white', left: 33.2, w: 36, bottom: 4 },
    { file: 'tent-beige', left: 36.6, w: 44, bottom: 4 },
    { file: 'booth-stripe', left: 40.6, w: 36, bottom: 4 },
    { file: 'rack-tiedye', left: 31.4, w: 20, bottom: 2 },
    { file: 'picnic-table', left: 27.2, w: 26, bottom: 1 },
    { file: 'picnic-table', left: 38.6, w: 26, bottom: 0 },
  ];

  /** Tall poles with streaming ribbon kites and banner flags */
  readonly poles: Prop[] = [
    { file: 'pole-ribbon', left: 28.6, w: 15, bottom: 5 },
    { file: 'pole-ribbon', left: 35.4, w: 16, bottom: 5 },
    { file: 'banner-orange', left: 25.6, w: 12, bottom: 6 },
    { file: 'banner-green', left: 42.2, w: 12, bottom: 6 },
  ];

  /** People strolling up and down the street (one carries a surfboard) */
  readonly pedestrians: Mover[] = [
    { move: 'bounce', pace: 'walk', dur: 30, delay: -1, bottom: 4, left: 26, range: 7, size: 15, shirt: '#ffffff', pants: '#37474f', skin: '#8d5524' },
    { move: 'bounce', pace: 'walk', dur: 25, delay: -16, bottom: 2, left: 28, range: 11, size: 15, shirt: '#fdd835', pants: '#455a64', skin: '#c68642' },
    { move: 'bounce', pace: 'walk', dur: 21, delay: -8, bottom: 3, left: 30, range: 9, size: 12, shirt: '#fb8c00', pants: '#263238', skin: '#c68642' },
    { move: 'bounce', pace: 'walk', dur: 34, delay: -9, bottom: 0, left: 32, range: 11, size: 15, shirt: '#ff7043', pants: '#37474f', skin: '#ffcc80' },
    { move: 'bounce', pace: 'walk', dur: 34, delay: -6, bottom: 0, left: 34, range: 11, size: 15, shirt: '#8e24aa', pants: '#4e342e', skin: '#ffcc80', board: '#ff5252' },
    { move: 'bounce', pace: 'walk', dur: 26, delay: 0, bottom: 0, left: 36, range: 11, size: 15, shirt: '#7c4dff', pants: '#4e342e', skin: '#8d5524' },
    { move: 'bounce', pace: 'walk', dur: 27, delay: -9, bottom: 4, left: 38, range: 11, size: 12, shirt: '#fdd835', pants: '#5d4037', skin: '#8d5524' },
    { move: 'bounce', pace: 'walk', dur: 23, delay: -17, bottom: 4, left: 40, range: 12, size: 15, shirt: '#1e88e5', pants: '#37474f', skin: '#8d5524' },
  ];
}
