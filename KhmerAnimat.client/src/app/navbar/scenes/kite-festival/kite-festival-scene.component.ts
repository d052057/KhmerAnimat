import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { KiteBeachComponent } from './parts/kite-beach/kite-beach.component';
import { KiteOceanComponent } from './parts/kite-ocean/kite-ocean.component';
import { KiteSkyComponent } from './parts/kite-sky/kite-sky.component';
import { KiteStreetComponent } from './parts/kite-street/kite-street.component';

/**
 * Kite Festival theme. The scene is split into small parts:
 *   kite-sky     - hundreds of kites, clouds, dragon, gulls
 *   kite-ocean   - sea, waves, ship, surfers
 *   kite-street  - white tents, booths, tables, strolling people (left third)
 *   kite-beach   - inflatables, ramps, banner flags, kite flyers, runners, surfboard carriers
 * Shared pieces: kite-person (one small person) and kite-movers (people who walk or run).
 */
@Component({
  selector: 'app-kite-festival-scene',
  imports: [KiteSkyComponent, KiteOceanComponent, KiteStreetComponent, KiteBeachComponent],
  templateUrl: './kite-festival-scene.component.html',
  styleUrl: './kite-festival-scene.component.scss',
  // The rules target `.navbar-weather[data-weather="kite-festival"]` (an element of the parent
  // template), so they must be global: no style scoping.
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'weather-scene', 'aria-hidden': 'true' },
})
export class KiteFestivalSceneComponent {}
