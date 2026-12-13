/**
 * navMapKeyboard — which card an arrow key moves to on the Navigation map (#736).
 *
 * The map is a spatial layout (a tree with each page's views fanned to its right), so an arrow key moves to the
 * nearest card in that direction rather than along a list: Right from a page reaches its first view, Down reaches
 * the card below it, and the "Not in tree" block under the map is reached by Down from the last row. Pure: the
 * caller measures the cards (`getBoundingClientRect`) and focuses the one this returns.
 */

export interface CardBox {
  id: string;
  /** `page` for a page card; anything else (a sub-view, a view not in the tree) is a pill. */
  kind?: string;
  left: number;
  top: number;
  right: number;
  bottom: number;
}

export type ArrowKey = 'ArrowLeft' | 'ArrowRight' | 'ArrowUp' | 'ArrowDown';

/** How much a sideways miss costs against distance along the arrow: a card straight ahead beats one far off to the side. */
const CROSS_WEIGHT = 3;

const centre = (b: CardBox) => ({ x: (b.left + b.right) / 2, y: (b.top + b.bottom) / 2 });

/** Reading order: top edge first (a page and the first of its views share one), then left to right. */
export function readingOrder(boxes: readonly CardBox[]): CardBox[] {
  return [...boxes].sort((a, b) => a.top - b.top || a.left - b.left || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
}

/**
 * The card an arrow key moves to from `fromId`. Left and Right find the nearest card in that direction, a sideways miss
 * measured between top edges (a page and the first of its views share one, so Right from a page reaches the top of its
 * column of views). Up and Down stay among cards of the same kind while there are any that way (pages step through the
 * tree, a column of views steps down the column) and only then cross to the other kind, so a root's Down is a child page,
 * not a view that happens to hang under it. Null when nothing lies that way (the key does nothing) or `fromId` is unknown.
 */
export function nextInDirection(boxes: readonly CardBox[], fromId: string, key: ArrowKey): string | null {
  const from = boxes.find((b) => b.id === fromId);
  if (!from) return null;
  const horizontal = key === 'ArrowLeft' || key === 'ArrowRight';
  const c = centre(from);

  const scored: { id: string; kind: boolean; score: number }[] = [];
  for (const b of boxes) {
    if (b.id === fromId) continue;
    const p = centre(b);
    const dx = p.x - c.x;
    const dy = p.y - c.y;
    const along = key === 'ArrowRight' ? dx : key === 'ArrowLeft' ? -dx : key === 'ArrowDown' ? dy : -dy;
    if (along <= 1) continue;
    const across = horizontal ? Math.abs(b.top - from.top) : Math.abs(dx);
    scored.push({ id: b.id, kind: (b.kind === 'page') === (from.kind === 'page'), score: along + CROSS_WEIGHT * across });
  }
  const pool = !horizontal && scored.some((x) => x.kind) ? scored.filter((x) => x.kind) : scored;
  let best: { id: string; score: number } | null = null;
  for (const x of pool) if (!best || x.score < best.score || (x.score === best.score && x.id < best.id)) best = x;
  return best?.id ?? null;
}
