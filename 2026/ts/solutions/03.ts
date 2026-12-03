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
  return trees[y][x] === '#';
}

function countAllSquares(input: string[]): number {
  const trees = getTrees(input);
  let count = 0;

  // walk all unique combinations of four trees and check them for squareness
  for (let a = 0; a < trees.length - 3; a++) {
    l(`on tree ${a + 1} / ${trees.length}`);
    for (let b = a + 1; b < trees.length - 2; b++) {
      for (let c = b + 1; c < trees.length - 1; c++) {
        for (let d = c + 1; d < trees.length; d++) {
          if (isSquare(trees[a], trees[b], trees[c], trees[d])) count++;
        }
      }
    }
  }

  return count;
}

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

function isSquare(a: Coords, b: Coords, c: Coords, d: Coords): boolean {
  // get bounds
  const minx = Math.min(a.x, b.x, c.x, d.x);
  const maxx = Math.max(a.x, b.x, c.x, d.x);
  const miny = Math.min(a.y, b.y, c.y, d.y);
  const maxy = Math.max(a.y, b.y, c.y, d.y);

  // squareness check
  if (maxx - minx !== maxy - miny) return false;

  const trees = new Set<string>([
    coordsToString(a),
    coordsToString(b),
    coordsToString(c),
    coordsToString(d),
  ]);

  // find topmost leftmost
  let topleft: Coords = { x: Infinity, y: Infinity };
  for (const tree of [a, b, c, d]) {
    if (tree.x <= topleft.x && tree.y < topleft.y) topleft = tree;
  }
  // offset accounts for rotation
  const offset = topleft.x - minx;
  // predict where trees should be if they're in the correct orientation
  const predicted: Coords[] = [
    topleft,
    { x: maxx, y: miny + offset },
    { x: maxx - offset, y: maxy },
    { x: minx, y: maxy - offset },
  ];
  
  return predicted.every((t) => trees.has(coordsToString(t)));
}

function coordsToString(coords: Coords): string {
  return `${coords.x},${coords.y}`;
}

l(countSquares(lines));
l(countAllSquares(lines));
