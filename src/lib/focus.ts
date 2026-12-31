// Head-safe framing for cropped photos.
// focus.json holds, per photo, the box around the people in it.
// Spread focus(name) onto an <Image>: it sets a sensible object-position for no-JS visitors and a
// data-focus attribute that components/PhotoFocus.astro uses to frame the photo at its real size,
// zooming out (with a soft blurred fill) when the people would not otherwise fit.
import boxes from '../data/focus.json';

const all = boxes as Record<string, number[]>;

export function focus(name: string | null | undefined): Record<string, string> {
  const b = name ? all[name] : undefined;
  if (!b) return {};
  const [x0, y0, x1, y1] = b;
  const cx = Math.round(((x0 + x1) / 2) * 100);
  const cy = Math.round(((y0 + y1) / 2) * 100);
  return { 'data-focus': b.join(' '), style: `object-position: ${cx}% ${cy}%` };
}
