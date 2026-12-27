// The floor plan, shared by the rules and the scenery. Game coordinates: pixels, x to the right, y down.
export const FL = [696, 543, 390, 237];
export const LAD = [{ x: 330, a: 0 }, { x: 960, a: 0 }, { x: 150, a: 1 }, { x: 660, a: 1 }, { x: 1130, a: 1 }, { x: 420, a: 2 }, { x: 880, a: 2 }];
export const HOLES = [{ x: 84, f: 0 }, { x: 1204, f: 2 }];
export const RANGE = f => f === 3 ? [150, 1130] : [62, 1218];
// Booby traps in the house: stand at `x`, pull, and whoever is between the two `zone` numbers regrets it.
export const CONS = [
  { id: 'cannon', f: 3, x: 215, zone: [330, 1130], cool: 17, delay: .15, on: .9, name: 'CANNON', how: 'holed' },
  { id: 'bath', f: 2, x: 790, zone: [915, 1105], cool: 12, delay: .5, on: .5, name: 'BATH TIME', how: 'zap' },
  { id: 'fire', f: 1, x: 455, zone: [180, 355], cool: 11, delay: .12, on: .8, name: 'GAS TAP', how: 'burnt' },
  { id: 'lamp', f: 1, x: 1045, zone: [735, 870], cool: 13, delay: .3, on: .1, name: 'CHANDELIER', how: 'lamped' },
  { id: 'grind', f: 0, x: 665, zone: [760, 885], cool: 12, delay: .08, on: .6, name: 'TRAPDOOR', how: 'minced' },
];
