import { ChangeDetectionStrategy, Component, ViewEncapsulation, input } from '@angular/core';
import { Mover } from '../../kite-festival.models';
import { KitePersonComponent } from '../kite-person/kite-person.component';

/** People walking or running along the ground, some pulling a kite behind them. */
@Component({
  selector: 'app-kite-movers',
  imports: [KitePersonComponent],
  templateUrl: './kite-movers.component.html',
  styleUrl: './kite-movers.component.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'weather-scene' },
})
export class KiteMoversComponent {
  readonly items = input.required<Mover[]>();
}
