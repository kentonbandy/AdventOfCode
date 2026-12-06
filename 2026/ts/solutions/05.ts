import { l } from '@/tsutilities/helpers/ShorthandFunctions.js';
import { arraySum } from '@/tsutilities/helpers/ArrayFunctions.js';

// entering these by hand was faster than writing a parser, deal with it
const funcs = [
  (n: number) => n * 8,
  (n: number) => Number.parseInt(n.toString() + '8'),
  (n: number) => Number.parseInt(n.toString(8)),
  (n: number) => Math.floor(n / 2),
  (n: number) => n * 9,
  (n: number) => replaceAll(n, '1', '9'),
  (n: number) => replaceAll(n, '0', '9'),
  backSpace,
  (n: number) => Number.parseInt(n.toString() + '2'),
];
const testFuncs = [
  (n: number) => Number.parseInt(n.toString() + '9'),
  (n: number) => n * 9,
  (n: number) => Math.floor(n / 2),
  (n: number) => replaceAll(n, '1', '9'),
  (n: number) => Number.parseInt(n.toString(8)),
  backSpace,
];

function replaceAll(n: number, match: string, replace: string): number {
  let outString = "";

  for (const c of n.toString()) {
    outString += c === match ? replace : c;
  }

  return Number.parseInt(outString);
}

function backSpace(n: number): number {
  const numString = n.toString();
  if (numString.length ===1) return 0;
  return Number.parseInt(numString.slice(0, numString.length -1));
}

function sumAll(funcs: ((n: number) => number)[], maxLevel: number | null = null, max: number = 9999): number {
  const outputs = new Set<number>();
  const stopAtDuplicate = maxLevel === null;

  for (let i = 0; i < funcs.length; i++) {
    pushButtonsRecursive(funcs, i, 0, outputs, 0, maxLevel, max, stopAtDuplicate);
  }

  return arraySum(Array.from(outputs));
}

function pushButtonsRecursive(funcs: ((n: number) => number)[], ind: number, screen: number, outputs: Set<number>, level: number, maxLevel: number | null, max: number, stopAtDuplicate: boolean) {
  const newScreen = funcs[ind](screen);
  const newLevel = level + 1;
  if (newScreen > max || (stopAtDuplicate && outputs.has(newScreen)) || (maxLevel !== null && newLevel > maxLevel)) {
    return;
  }
  outputs.add(newScreen);

  for (let i = 0; i < funcs.length; i++) {
    pushButtonsRecursive(funcs, i, newScreen, outputs, newLevel, maxLevel, max, stopAtDuplicate);
  }
}

l(sumAll(funcs, 3, Infinity));
l(sumAll(funcs, null));
