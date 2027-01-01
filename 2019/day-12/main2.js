import { readFile } from '../../utils/file-utils.js'
import { getLeastCommonMultipleFromList } from '../../utils/math-utils.js'

const FILE_NAME = 'input/input.txt'

const REGEX = /^<x=(?<x>-?\d+), y=(?<y>-?\d+), z=(?<z>-?\d+)>$/

const moons = readFile(FILE_NAME).map((line) => {
  const { x, y, z } = REGEX.exec(line).groups
  return {
    x: Number.parseInt(x),
    y: Number.parseInt(y),
    z: Number.parseInt(z),
    vx: 0,
    vy: 0,
    vz: 0,
  }
})

const AXES = ['x', 'y', 'z']

const INITIAL_KEYS = {}
for (const axis of AXES) {
  INITIAL_KEYS[axis] = moons.map((moon) => `${moon[axis]},${moon[`v${axis}`]}`).join('-')
}

const applyGravity = (moon, otherMoon, axis) => {
  if (moon[axis] > otherMoon[axis]) {
    moon[`v${axis}`]--
    otherMoon[`v${axis}`]++
  } else if (moon[axis] < otherMoon[axis]) {
    moon[`v${axis}`]++
    otherMoon[`v${axis}`]--
  }
}

const cycles = {}
let step = 1
while (AXES.some((axis) => cycles[axis] === undefined)) {
  for (let i = 0; i < moons.length - 1; i++) {
    const moon = moons[i]
    for (let j = i + 1; j < moons.length; j++) {
      const otherMoon = moons[j]
      for (const axis of AXES) {
        applyGravity(moon, otherMoon, axis)
      }
    }
  }

  for (const moon of moons) {
    moon.x += moon.vx
    moon.y += moon.vy
    moon.z += moon.vz
  }

  for (const axis of AXES) {
    if (cycles[axis] !== undefined) {
      continue
    }

    const currentKey = moons.map((moon) => `${moon[axis]},${moon[`v${axis}`]}`).join('-')
    if (currentKey === INITIAL_KEYS[axis]) {
      cycles[axis] = step
    }
  }
  step++
}

const result = getLeastCommonMultipleFromList(Object.values(cycles))

console.log(result)
