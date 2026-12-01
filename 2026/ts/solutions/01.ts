import { getInput } from '@/tsutilities/helpers/InputGetter.js';
import { l } from '@/tsutilities/helpers/ShorthandFunctions.js';

const lines = await getInput(import.meta.url);

function getCounts(ids: string[]): Record<string,number> {
    const counts: Record<string,number> = {};

    for (const id of ids) {
        if (id in counts) counts[id] += 1;
        else counts[id] = 1;
    }

    return counts;
}

function sortCounts(counts: Record<string,number>, desc: boolean): { id: string, value: number }[] {
    const ord = desc ? -1 : 1
    return Object.entries(counts)
        .map(([id, val]) => ({ id: id, value: val }))
        .toSorted((a, b) => a.value < b.value ? (1 * ord) : (-1 * ord));
}

function getTopOccurringProduct(count: number, ids: string[], desc: boolean = false): number {
    const topOccurring = sortCounts(getCounts(ids), desc).slice(0, count)
    return topOccurring.reduce((product, current) => product * Number.parseInt(current.id), 1);
}

l(getTopOccurringProduct(3, lines));
l(getTopOccurringProduct(3, lines, true));
