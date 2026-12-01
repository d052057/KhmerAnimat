import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/** Seasonal artwork drawn behind the logo mark, replacing the default circle. */
const LOGO_DECORATIONS: Record<string, string> = {
  thanksgiving: 'svg/thanksgiving/turkey.svg',
  christmas: 'svg/christmas/gift-box.svg',
};

@Component({
  selector: 'app-navbar-logo',
  templateUrl: './navbar-logo.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavbarLogoComponent {
  /** Current theme id (for example `christmas`). */
  readonly theme = input.required<string>();

  /** Path of the artwork for this theme, or null when the theme has none. */
  protected readonly decoration = computed(() => LOGO_DECORATIONS[this.theme()] ?? null);
}
