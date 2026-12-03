import { ChangeDetectionStrategy, Component, ViewEncapsulation, input } from '@angular/core';

/** A small festival-goer. Colours are inputs; an optional surfboard is carried under the arm. */
@Component({
  selector: 'app-kite-person',
  templateUrl: './kite-person.component.html',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'weather-scene' },
})
export class KitePersonComponent {
  readonly size = input(15);
  readonly shirt = input('#e53935');
  readonly pants = input('#263238');
  readonly skin = input('#ffcc80');
  /** colour of the surfboard, or null for no board */
  readonly board = input<string | null>(null);
}
