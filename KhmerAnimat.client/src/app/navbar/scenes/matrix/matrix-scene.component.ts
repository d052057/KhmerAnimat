import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

const GLYPHS = 'ｦｧｨｩｪｫｬｭｮｯｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123456789:.=*+-<>';

interface MatrixColumn {
  /** position in % of the layer (25-75 is the visible bar) */
  left: number;
  size: number;
  dur: number;
  delay: number;
  /** the fading tail, one glyph per line */
  text: string;
  /** the bright glyph at the head of the column */
  head: string;
}

/** Small deterministic random generator: the columns are the same on every load. */
function mulberry32(seed: number): () => number {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildColumns(count: number): MatrixColumn[] {
  const rnd = mulberry32(7);
  const glyph = () => GLYPHS.charAt(Math.floor(rnd() * GLYPHS.length));
  return Array.from({ length: count }, (_, i) => {
    const length = 6 + Math.floor(rnd() * 6);
    return {
      left: 25 + (i + 0.5) * (50 / count),
      size: 9 + Math.floor(rnd() * 3),
      dur: 1.6 + rnd() * 2.2,
      delay: -rnd() * 4,
      text: Array.from({ length }, glyph).join('\n') + '\n',
      head: glyph(),
    };
  });
}

/** Animated decorations for the "matrix" navbar theme. Rendered inside `.weather-layer`. */
@Component({
  selector: 'app-matrix-scene',
  templateUrl: './matrix-scene.component.html',
  styleUrl: './matrix-scene.component.scss',
  // The rules target `.navbar-weather[data-weather="matrix"]` (an element of the parent
  // template), so they must be global: no style scoping.
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'weather-scene', 'aria-hidden': 'true' },
})
export class MatrixSceneComponent {
  /** Columns of falling code (change the number to make it denser or sparser) */
  readonly columns = buildColumns(32);
}
