import { getInput } from '@/tsutilities/helpers/InputGetter.js';
import { l } from '@/tsutilities/helpers/ShorthandFunctions.js';

const input = (await getInput(import.meta.url))[0];
const indices: Record<string,number> = {
  r: 0,
  o: 1,
  y: 2,
  g: 3,
  b: 4,
  v: 5,
};

function navigate(program: string): number {
  let distance = 0;
  let current = 0;

  for (const color of program) {
    let next = indices[color];
    if (current === next) {
      distance += 6;
      continue;
    }
    if (current > next) next += 6;
    distance += next - current;
    current = next % 6;
  }

  return distance;
}

function rearrange(program: string): string {
  const counts: Record<string,number> = {};

  for (const color of program) {
    if (color in counts) counts[color] += 1;
    else counts[color] = 1;
  }

  let rearranged = "";
  let optimalOrder = "rvbgyo";
  for (const color of optimalOrder) {
    if (color in counts) rearranged += color.repeat(counts[color]);
  }

  return rearranged;
}

l(navigate(input));
l(navigate(rearrange(input)));
