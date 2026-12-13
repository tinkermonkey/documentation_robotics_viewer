/**
 * navMapKeyboard.spec.ts — which card an arrow key moves to on the Navigation map (#736), over hand-built boxes that
 * have the map's shape: a tree (a root over two children), each page's views fanned to its right, and a "Not in
 * tree" row underneath.
 */
import { describe, it, expect } from 'vitest';
import { nextInDirection, readingOrder, type CardBox } from '@/apps/embedded/data/navMap/navMapKeyboard';

const box = (id: string, left: number, top: number, w = 250, h = 112): CardBox => ({
  id,
  kind: w === 250 ? 'page' : 'view',
  left,
  top,
  right: left + w,
  bottom: top + h,
});

const boxes: CardBox[] = [
  box('root', 400, 0),
  box('a', 100, 200),
  box('a1', 350, 200, 190, 28),
  box('a2', 350, 240, 190, 28),
  box('a3', 350, 280, 190, 28),
  box('b', 700, 200),
  box('b1', 990, 200, 190, 28),
  box('orphan1', 100, 500, 190, 28),
  box('orphan2', 310, 500, 190, 28),
];

describe('nextInDirection', () => {
  it('moves right from a page to the first of its views, and left back to the page', () => {
    expect(nextInDirection(boxes, 'a', 'ArrowRight')).toBe('a1');
    expect(nextInDirection(boxes, 'a1', 'ArrowLeft')).toBe('a');
  });

  it('moves down a column of views, and up again', () => {
    expect(nextInDirection(boxes, 'a1', 'ArrowDown')).toBe('a2');
    expect(nextInDirection(boxes, 'a2', 'ArrowDown')).toBe('a3');
    expect(nextInDirection(boxes, 'a3', 'ArrowUp')).toBe('a2');
  });

  it('moves down from a root to a child page and up from it', () => {
    expect(nextInDirection(boxes, 'root', 'ArrowDown')).toBe('a');
    expect(nextInDirection(boxes, 'b', 'ArrowUp')).toBe('root');
  });

  it('reaches the views not in the tree by going down from the last row', () => {
    expect(nextInDirection(boxes, 'a', 'ArrowDown')).toBe('orphan1');
    expect(nextInDirection(boxes, 'orphan1', 'ArrowRight')).toBe('orphan2');
    expect(nextInDirection(boxes, 'orphan2', 'ArrowUp')).toBe('a3');
  });

  it('does nothing where nothing lies that way, or for a card it does not know', () => {
    expect(nextInDirection(boxes, 'root', 'ArrowUp')).toBeNull();
    expect(nextInDirection(boxes, 'b1', 'ArrowRight')).toBeNull();
    expect(nextInDirection(boxes, 'orphan2', 'ArrowDown')).toBeNull();
    expect(nextInDirection(boxes, 'nope', 'ArrowDown')).toBeNull();
  });

  it('is deterministic whatever order the boxes arrive in', () => {
    const shuffled = [...boxes].reverse();
    for (const from of boxes) {
      for (const key of ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'] as const) {
        expect(nextInDirection(shuffled, from.id, key)).toBe(nextInDirection(boxes, from.id, key));
      }
    }
  });

  it('can reach every card from the first by some arrow path', () => {
    const seen = new Set<string>([boxes[0].id]);
    const queue = [boxes[0].id];
    while (queue.length) {
      const id = queue.shift()!;
      for (const key of ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'] as const) {
        const next = nextInDirection(boxes, id, key);
        if (next && !seen.has(next)) {
          seen.add(next);
          queue.push(next);
        }
      }
    }
    expect([...seen].sort()).toEqual(boxes.map((b) => b.id).sort());
  });
});

describe('readingOrder', () => {
  it('goes top to bottom, then left to right, a row being cards within half a card height', () => {
    expect(readingOrder(boxes).map((b) => b.id)).toEqual(['root', 'a', 'a1', 'b', 'b1', 'a2', 'a3', 'orphan1', 'orphan2']);
  });
});
