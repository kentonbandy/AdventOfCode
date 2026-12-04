import { getInput } from '@/tsutilities/helpers/InputGetter.js';
import { l } from '@/tsutilities/helpers/ShorthandFunctions.js';

const lines = await getInput(import.meta.url);
type Coords = { x: number, y: number };

function countSquares(forest: string[]): number {
  let count = 0;

  for (const [y, line] of forest.entries()) {
    for (let x = 0; x < line.length; x++) {
      if (!isTree(x, y, forest)) continue;
      // look down column for trees
      for (let y2 = y + 1; y2 < forest.length; y2++) {
        if (!isTree(x, y2, forest)) continue;
        const x2 = x + (y2 - y);
        if (isTree(x2, y, forest) && isTree(x2, y2, forest)) {
          count += 1;
        }
      }
    }
  }

  return count;
}

function isTree(x: number, y: number, trees: string[]): boolean {
  return x >= 0 && y >= 0 && x < trees[0].length && y < trees.length && trees[y][x] === '#';
}

function countRotatedSquares(input: string[]): number {
  const trees = getTrees(input);
  // set to track found squares so that they're only counted once
  // this will also serve as our counter
  const found = new Set<string>();

  // walk all unique combinations of two trees and see if the two complementary spaces are trees
  for (let a = 0; a < trees.length - 1; a++) {
    for (let b = a + 1; b < trees.length; b++) {
      const ta = trees[a];
      const tb = trees[b];
      // assume these are the 'top' two trees, predict the other two locations
      const xdiff = ta.x - tb.x;
      const ydiff = ta.y - tb.y;
      const c = { x: ta.x - ydiff, y: ta.y + xdiff };
      const d = { x: tb.x - ydiff, y: tb.y + xdiff };
      const hash = getSquareHash(ta, tb, c, d);
      if (!found.has(hash) && isTree(c.x, c.y, input) && isTree(d.x, d.y, input)) {
        found.add(hash);
      }
    }
  }

  return found.size;
}

/**Finds and returns an array of the coordinates of the tree locations in left-right top-down order */
function getTrees(input: string[]): Coords[] {
  const trees: Coords[] = [];

  for (const [y, row] of input.entries()) {
    for (let x = 0; x < row.length; x++) {
      if (input[y][x] !== '#') continue;
      trees.push({ x: x, y: y });
    }
  }

  return trees;
}

/**Generates a unique string hash using the coordinates of four points */
function getSquareHash(a: Coords, b: Coords, c: Coords, d: Coords): string {
  // sort by x value then y value
  const raw = [a, b, c, d];
  const sorted = raw.toSorted((a, b) => {
    if (a.x === b.x) return a.y < b.y ? 1 : -1;
    return a.x < b.x ? 1 : -1;
  });
  let hash = sorted
    .reduce((h: string[], current) => {
      h.push(`${current.x},${current.y}`);
      return h;
    }, [])
    .join("|");

  return hash;
}

l(countSquares(lines));
l(countRotatedSquares((lines)));
