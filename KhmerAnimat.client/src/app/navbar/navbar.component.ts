import { ChangeDetectionStrategy, Component, ViewEncapsulation, input, model, signal } from '@angular/core';
import { NAVBAR_THEMES } from './navbar-themes';
import { NavbarLogoComponent } from './navbar-logo/navbar-logo.component';
import { FallSummerSwipeSceneComponent } from './scenes/fall-summer-swipe/fall-summer-swipe-scene.component';
import { UnderwaterSceneComponent } from './scenes/underwater/underwater-scene.component';
import { WaterFestivalSceneComponent } from './scenes/water-festival/water-festival-scene.component';
import { ThanksgivingSceneComponent } from './scenes/thanksgiving/thanksgiving-scene.component';
import { SunnySceneComponent } from './scenes/sunny/sunny-scene.component';
import { SnowySceneComponent } from './scenes/snowy/snowy-scene.component';
import { ChristmasSceneComponent } from './scenes/christmas/christmas-scene.component';

@Component({
  selector: 'app-navbar',
  imports: [
    NavbarLogoComponent,
    FallSummerSwipeSceneComponent,
    UnderwaterSceneComponent,
    WaterFestivalSceneComponent,
    ThanksgivingSceneComponent,
    SunnySceneComponent,
    SnowySceneComponent,
    ChristmasSceneComponent,
  ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
  // The theme styles target `.navbar-weather[data-weather="…"]` and the scene components
  // render inside this template, so the styles are global (unscoped).
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavbarComponent {
  /** Global size multiplier for all navbar animations (0.4 = small, 1.0 = default, 1.6 = large). */
  readonly effectScale = model(1);

  /** Horizontal swipe direction for the Fall/Summer transition. */
  readonly swipeDirection = input<'ltr' | 'rtl'>('ltr');

  readonly themes = NAVBAR_THEMES;

  readonly currentTheme = signal('fall-summer-swipe');
}
