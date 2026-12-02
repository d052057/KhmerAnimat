import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

interface LogoDecoration {
  /** Artwork drawn behind the logo mark (a file in public/svg/). */
  src: string;
  /** Colour of the mark itself; default is the navbar text colour (white). */
  markColor?: string;
  /** Optional CSS filter for the whole logo, for example a glow. */
  filter?: string;
}

/** Seasonal artwork drawn behind the logo mark, replacing the default circle. */
const LOGO_DECORATIONS: Record<string, LogoDecoration> = {
  thanksgiving: { src: 'svg/thanksgiving/turkey.svg' },
  christmas: { src: 'svg/christmas/gift-box.svg' },
  // Full moon: the mark turns dark navy so it stays readable on the pale disc
  starry: {
    src: 'svg/starry/moon-full.svg',
    markColor: '#1b2a52',
    filter: 'drop-shadow(0 0 6px rgba(255, 236, 150, 0.85))',
  },
};

@Component({
  selector: 'app-navbar-logo',
  templateUrl: './navbar-logo.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavbarLogoComponent {
  /** Current theme id (for example `christmas`). */
  readonly theme = input.required<string>();

  /** Artwork for this theme, or null when the theme has none. */
  protected readonly decoration = computed(() => LOGO_DECORATIONS[this.theme()] ?? null);
}
