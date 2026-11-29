export function isLeap(year: number) {
  let leap = false;
  const calculated = year % 4;
  if ((calculated === 0) && (year % 100 !== 0)) {
    leap = true;
  }
  if ((calculated === 0) && (year % 100 === 0) && (year % 400 !== 0)) {
  leap = false;
  }
  if ((calculated === 0) && (year % 100 === 0) && (year % 400 === 0)) {
  leap = true;
  }
  return leap;
}
