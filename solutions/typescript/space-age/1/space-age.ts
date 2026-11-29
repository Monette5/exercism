export function age(planet: string, seconds: number): number{
  const year = 31557600;
  const earthAge = seconds / year;
  let planetFactor = years.get(planet) ?? 1.0;
  return Number((earthAge / planetFactor).toFixed(2));
}

const years = new Map([
  ['mercury', 0.2408467],
  ['venus', 0.61519726],
  ['earth', 1.0],
  ['mars', 1.8808158],
  ['jupiter', 11.862615],
  ['saturn', 29.447498],
  ['uranus', 84.016846],
  ['neptune', 164.79132]
])
