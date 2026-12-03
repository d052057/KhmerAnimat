import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-kite-ocean',

  templateUrl: './kite-ocean.component.html',
  styleUrl: './kite-ocean.component.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'weather-scene' },
})
export class KiteOceanComponent {
  /** Surfers riding or paddling in the waves (left in % of the layer, bottom in px) */
  readonly surfers = [
    { file: 'surfer-ride', left: 54, bottom: 14, w: 20, dur: 9, delay: -2 },
    { file: 'surfer-paddle', left: 62, bottom: 13, w: 22, dur: 12, delay: -6 },
    { file: 'surfer-ride', left: 69, bottom: 14, w: 18, dur: 10, delay: -4 },
  ];
}
