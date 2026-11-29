export function decodedResistorValue(names: string[]) {
  const first = colorMap.get(names[0]) ?? 0;
  const second = colorMap.get(names[1]) ?? 0;
  const third = colorMap.get(names[2]) ?? 0;

  const dec = (first * 10 + second) * Math.pow(10, third);

  if (dec >= 1000000000) {
    return `${dec / 1000000000} gigaohms`;
  }

  if (dec >= 1000000) {
    return `${dec / 1000000} megaohms`;
  }

  if (dec >= 1_000) {
    return `${dec / 1000} kiloohms`;
  }

  return `${dec} ohms`;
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
