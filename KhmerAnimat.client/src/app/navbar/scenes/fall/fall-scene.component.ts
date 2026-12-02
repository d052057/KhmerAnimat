import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

interface FallLeaf {
  left: number;
  size: number;
  color: string;
  dur: number;
  delay: number;
}

interface Tree {
  file: string;
  w: number;
}

/** Animated decorations for the "fall" navbar theme. Rendered inside `.weather-layer`. */
@Component({
  selector: 'app-fall-scene',
  templateUrl: './fall-scene.component.html',
  styleUrl: './fall-scene.component.scss',
  // The rules target `.navbar-weather[data-weather="fall"]` (an element of the parent
  // template), so they must be global: no style scoping.
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'weather-scene', 'aria-hidden': 'true' },
})
export class FallSceneComponent {
  readonly trees: Tree[] = [
    { file: 'tree-orange', w: 40 },
    { file: 'tree-red', w: 34 },
    { file: 'tree-yellow', w: 44 },
    { file: 'tree-orange', w: 36 },
    { file: 'tree-red', w: 42 },
    { file: 'tree-yellow', w: 34 },
    { file: 'tree-orange', w: 40 },
  ];

  readonly leaves: FallLeaf[] = [
    { left: 28, size: 14, color: '#ffeb3b', dur: 6.5, delay: -1 },
    { left: 34, size: 12, color: '#ff7043', dur: 7.5, delay: -4 },
    { left: 40, size: 16, color: '#ffca28', dur: 6, delay: -2.5 },
    { left: 46, size: 12, color: '#d84315', dur: 8, delay: -5.5 },
    { left: 52, size: 14, color: '#ffa726', dur: 7, delay: -0.5 },
    { left: 58, size: 13, color: '#e53935', dur: 6.8, delay: -3.2 },
    { left: 64, size: 15, color: '#fdd835', dur: 7.8, delay: -6 },
    { left: 70, size: 12, color: '#ff5722', dur: 6.3, delay: -1.8 },
  ];
}
