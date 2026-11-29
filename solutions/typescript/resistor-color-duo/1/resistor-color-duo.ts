export function decodedValue(names: string[]) {
  const first = colorMap.get(names[0]);
  const second = colorMap.get(names[1]);
if (first === undefined || second === undefined) {
  throw new Error('Invalid colour');
}
  return first * 10 + second!;
}

export const colorMap = new Map<string, number>([
  ['black', 0],
  ['brown', 1],
  ['red', 2],
  ['orange', 3],
  ['yellow', 4],
  ['green', 5],
  ['blue', 6],
  ['violet', 7],
  ['grey', 8],
  ['white', 9],
]);