import { getInput } from '@/tsutilities/helpers/InputGetter.js';
import { l } from '@/tsutilities/helpers/ShorthandFunctions.js';
import { getNeighbors, rotateGrid, mirrorGrid, getValueCoordinate } from '@/tsutilities/helpers/GridFunctions.js';

type Node = {
  id: string,
  connections: Set<string>,
};
type NodeMap = Record<string, Node>;
const input = (await getInput(import.meta.url))
  .map((line): Node => {
    const [id, conString] = line.split("-");
    const cons = conString.split(',');
    return { id: id, connections: new Set(cons) };
  })
  .reduce((nodeMap, node): NodeMap => {
    // union connections for this node
    if (node.id in nodeMap) nodeMap[node.id].connections = nodeMap[node.id].connections.union(node.connections);
    else nodeMap[node.id] = node;
    // add this node to other connections (two-way)
    for (const id of node.connections.values()) {
      if (id in nodeMap) nodeMap[id].connections.add(node.id);
      else nodeMap[id] = { id: id, connections: new Set([node.id]) };
    }
    return nodeMap;
  }, {});

function untangleGrid(nodeMap: NodeMap): string[][] {
  const localMap = structuredClone(nodeMap);
  const gridSize = Math.sqrt(Object.keys(localMap).length);
  const grid: string[][] = Array.from({ length: gridSize }, () => Array.from({ length: gridSize }));

  const corner = Object.values(localMap).find((n) => n.connections.size === 2);
  if (!corner) throw new Error("no corners found");

  // start at one corner and build out the grid
  for (let y = 0; y < gridSize; y++) {
    for (let x = 0; x < gridSize; x++) {
      if (x === 0 && y === 0) {
        grid[y][x] = corner.id; // set first corner
        delete localMap[corner.id];
        continue;
      }
      const isEdge = y === 0 || x === 0 || x === gridSize - 1 || y === gridSize - 1;
      const neighbors: string[] = Object.values(getNeighbors(grid, x, y, true))
        .map((n) => n?.value)
        .filter((n) => typeof n === "string");
      const collection = isEdge ? getEdges(localMap) : Object.values(localMap);
      const match = collection.find((n: Node) => !!n && neighbors.every((nb) => n.connections.has(nb)));
      if (!match) throw new Error("match not found. x:" + x + " y:" + y + " neighbors:" + neighbors);
      grid[y][x] = match.id;
      // avoid repeating a node by removing it from the map
      delete localMap[match.id];
    }
  }

  return orientGrid(grid);
}

function getEdges(nodeMap: NodeMap): Node[] {
  return Object.values(nodeMap).filter((n) => n.connections.size === 2 || n.connections.size === 3);
}

function orientGrid(grid: string[][]): string[][] {
  let localGrid = structuredClone(grid);

  for (let rotation = 0; rotation < 4; rotation++) {
    if (isValidOrientation(localGrid)) return localGrid;
    localGrid = mirrorGrid(localGrid);
    if (isValidOrientation(localGrid)) return localGrid;
    localGrid = rotateGrid(mirrorGrid(localGrid));
  }

  throw new Error("no valid orientation found");
}

function isValidOrientation(grid: string[][]) {
  const checks = [
    { id: '1', x: 47, y: 30 },
    { id: '2', x: 29, y: 59 },
    { id: '3', x: 56, y: 35 },
  ];

  const id1 = getValueCoordinate(grid, '1');
  if (!id1) throw new Error("ID 1 localtion not found");
  const diff = { x: checks[0].x - id1.x, y: checks[0].y - id1.y };

  for (const check of checks) {
    const checkx = check.x - diff.x;
    const checky = check.y - diff.y;
    // if any indices are out of bounds, assume the orientation is wrong
    if (checkx < 0 || checkx >= grid.length || checky < 0 || checky >= grid.length) return false;
    if (grid[checky][checkx] !== check.id) return false;
  }

  // being lazy and printing part 2 here because the check values are only in scope in this function
  const p2 = getValueCoordinate(grid, '2026');
  if (!p2) throw new Error("ID 2026 not found");
  l(`part 2: ${p2.x + diff.x},${p2.y + diff.y}`);
  return true;
}

/**
 * Returns the value in the middle node of the grid.
 * Assumes a square grid of odd numbered size.
 */
function findMiddleValue(grid: string[][]): string {
  const gridSize = grid.length;
  const middleIndex = Math.ceil(gridSize / 2) - 1;
  return grid[middleIndex][middleIndex];
}

l(findMiddleValue(untangleGrid(input)));
