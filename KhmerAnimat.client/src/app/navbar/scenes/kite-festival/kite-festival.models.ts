/** A person who walks or runs along the street or beach, optionally pulling a kite or carrying a surfboard. */
export interface Mover {
  /** ltr / rtl = crosses the whole bar and starts over; bounce = walks out and back */
  move: 'ltr' | 'rtl' | 'bounce';
  pace: 'walk' | 'run';
  /** seconds for one crossing (or one trip there and back) */
  dur: number;
  delay: number;
  /** px above the bottom edge */
  bottom: number;
  /** start position in % of the layer (25 = left edge of the bar); default 25 */
  left?: number;
  /** bounce only: how far to walk before turning around, in vw */
  range?: number;
  /** kite on a short string above the person (a file in public/svg/kite-festival/, without .svg) */
  kite?: string;
  kiteW?: number;
  /** width of the person in px (15 = adult, 12 = child) */
  size: number;
  shirt: string;
  pants: string;
  skin: string;
  /** colour of a surfboard carried under the arm */
  board?: string;
}

/** A picture placed on the ground (tent, ramp, banner, ...). */
export interface Prop {
  /** file in public/svg/kite-festival/ without .svg */
  file: string;
  /** position in % of the layer (25-75 = the visible bar) */
  left: number;
  /** width in px */
  w: number;
  /** px above the bottom edge */
  bottom: number;
}
