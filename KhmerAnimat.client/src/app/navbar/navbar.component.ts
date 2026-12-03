import { ChangeDetectionStrategy, Component, ViewEncapsulation, input, model, signal } from '@angular/core';
import { NAVBAR_THEMES } from './navbar-themes';
import { NavbarLogoComponent } from './navbar-logo/navbar-logo.component';
import { SunnySceneComponent } from './scenes/sunny/sunny-scene.component';
import { CloudySceneComponent } from './scenes/cloudy/cloudy-scene.component';
import { WindySceneComponent } from './scenes/windy/windy-scene.component';
import { RainySceneComponent } from './scenes/rainy/rainy-scene.component';
import { StormySceneComponent } from './scenes/stormy/stormy-scene.component';
import { SnowySceneComponent } from './scenes/snowy/snowy-scene.component';
import { EarthquakeSceneComponent } from './scenes/earthquake/earthquake-scene.component';
import { StarrySceneComponent } from './scenes/starry/starry-scene.component';
import { AuroraSceneComponent } from './scenes/aurora/aurora-scene.component';
import { FirefliesSceneComponent } from './scenes/fireflies/fireflies-scene.component';
import { UnderwaterSceneComponent } from './scenes/underwater/underwater-scene.component';
import { MatrixSceneComponent } from './scenes/matrix/matrix-scene.component';
import { SpringSceneComponent } from './scenes/spring/spring-scene.component';
import { SummerSceneComponent } from './scenes/summer/summer-scene.component';
import { FallSceneComponent } from './scenes/fall/fall-scene.component';
import { FallSummerSwipeSceneComponent } from './scenes/fall-summer-swipe/fall-summer-swipe-scene.component';
import { ChristmasSceneComponent } from './scenes/christmas/christmas-scene.component';
import { ThanksgivingSceneComponent } from './scenes/thanksgiving/thanksgiving-scene.component';
import { WaterFestivalSceneComponent } from './scenes/water-festival/water-festival-scene.component';
import { KiteFestivalSceneComponent } from './scenes/kite-festival/kite-festival-scene.component';
import { OlympicSceneComponent } from './scenes/olympic/olympic-scene.component';

@Component({
  selector: 'app-navbar',
  imports: [
    NavbarLogoComponent,
    SunnySceneComponent,
    CloudySceneComponent,
    WindySceneComponent,
    RainySceneComponent,
    StormySceneComponent,
    SnowySceneComponent,
    EarthquakeSceneComponent,
    StarrySceneComponent,
    AuroraSceneComponent,
    FirefliesSceneComponent,
    UnderwaterSceneComponent,
    MatrixSceneComponent,
    SpringSceneComponent,
    SummerSceneComponent,
    FallSceneComponent,
    FallSummerSwipeSceneComponent,
    ChristmasSceneComponent,
    ThanksgivingSceneComponent,
    WaterFestivalSceneComponent,
    KiteFestivalSceneComponent,
    OlympicSceneComponent,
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
