import { getInput } from '@/tsutilities/helpers/InputGetter.js';
import { l } from '@/tsutilities/helpers/ShorthandFunctions.js';

const lines = await getInput(import.meta.url);
type Coords = { x: number, y: number };

function findSquares(forest: string[]): number {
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

l(findSquares(lines));
