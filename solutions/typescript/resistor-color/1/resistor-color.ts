export const colorCode = (color: string): number => {
  let ind: number = 0;
  for (let i: number = 0; i <= COLORS.length; i++) {
    ind = COLORS.indexOf(color);
  }
  return ind;
}

export const COLORS = ['black', 'brown', 'red', 'orange', 'yellow', 'green', 'blue', 'violet', 'grey', 'white'];
