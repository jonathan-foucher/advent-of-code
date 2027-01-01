import { readFile } from '../../utils/file-utils.js'

const IS_EXAMPLE = false
const FILE_NAME = IS_EXAMPLE ? 'input/example.txt' : 'input/input.txt'
const NB_STEPS = IS_EXAMPLE ? 100 : 1000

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

const applyGravity = (moon, otherMoon, axis) => {
  if (moon[axis] > otherMoon[axis]) {
    moon[`v${axis}`]--
    otherMoon[`v${axis}`]++
  } else if (moon[axis] < otherMoon[axis]) {
    moon[`v${axis}`]++
    otherMoon[`v${axis}`]--
  }
}

for (let _ = 0; _ < NB_STEPS; _++) {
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
}

let result = 0
for (const moon of moons) {
  const potential = Math.abs(moon.x) + Math.abs(moon.y) + Math.abs(moon.z)
  const kinetic = Math.abs(moon.vx) + Math.abs(moon.vy) + Math.abs(moon.vz)
  result += potential * kinetic
}

console.log(result)
