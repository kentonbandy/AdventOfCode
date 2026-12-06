import { getInput } from '@/tsutilities/helpers/InputGetter.js';
import { l } from '@/tsutilities/helpers/ShorthandFunctions.js';

const input = await getInput(import.meta.url);

function getFewestInstructions(barcodes: string[]) {
  return barcodes.reduce((count, barcode) => count + findMinInstruction(barcode), 0);
}

function findMinInstruction(barcode: string): number {
  // start with fist color and add 1 to instruction until it's valid
  for (let len = 1; len < barcode.length; len++) {
    let inst = barcode.slice(0, len);
    if (validateInstruction(inst, barcode)) return len;
  }

  return barcode.length;
}

function validateInstruction(inst: string, barcode: string) {
  const len = inst.length;
  const compare = barcode.slice(len);

  for (let ci = 0; ci < compare.length; ci++) {
      // find index of potentially shorter instruction
      const i = ci >= len ? ci % len : ci;
      const a = inst[i];
      const b = compare[ci];
      if (a === b) continue;
      if (b === '?') continue;
      if (a === '?') {
        inst = replaceCharAtIndex(b, i, inst);
        continue;
      }
      return false;
    }
    return true;
}

function replaceCharAtIndex(char: string, index: number, string: string) {
  if (char.length !== 1) throw new Error("char must be a string of length 1");
  if (index >= string.length || index < 0) throw new Error("index must be in range of string");
  return string.slice(0, index) + char + string.slice(index + 1);
}

l(getFewestInstructions(input));
l(findMinInstruction(input.join('')));
